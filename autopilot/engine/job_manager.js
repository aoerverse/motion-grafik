const fs = require("fs");
const path = require("path");
const crypto = require("crypto");
const { assertValidSchema, loadSchema } = require("./schema_validator");
const { acquireLock, releaseLock } = require("./lock_manager");

const CHECKPOINT_ORDER = [
  "CP0_QUEUED",
  "CP1_TOPIC_CHECKED",
  "CP2_RESEARCH_VERIFIED",
  "CP3_SCRIPT_ASSIGNED",
  "CP4_STORYBOARD_READY",
  "CP5_VO_GENERATED",
  "CP6_COMPILED",
  "CP7_RENDERED",
  "CP8_QC_PASSED",
  "CP9_PUBLISHED",
  "CP10_ANALYTICS_SYNCED",
];

const VALID_ACCOUNT_IDS = new Set(["aoerverse", "folklore", "aoertech"]);

const VALID_JOB_STATUSES = [
  "running",
  "completed",
  "paused_needs_evaluation",
  "paused_needs_human_approval",
  "needs_human_reconciliation",
  "failed_recoverable",
  "blocked_hard",
];

const VALID_PUBLISH_STATES = [
  "IDLE",
  "PENDING_INIT",
  "INIT_REQUEST_SENT_UNKNOWN",
  "NEEDS_HUMAN_RECONCILIATION",
  "INIT_CREATED",
  "UPLOADED_UNCONFIRMED",
  "CONFIRMED_INBOX",
  "CONFIRMED_PUBLISHED",
  "FAILED_TERMINAL",
];

const BLOCKING_STATUSES = new Set([
  "paused_needs_evaluation",
  "paused_needs_human_approval",
  "needs_human_reconciliation",
  "blocked_hard",
]);

const AMBIGUOUS_PUBLISH_STATES = new Set([
  "INIT_REQUEST_SENT_UNKNOWN",
  "NEEDS_HUMAN_RECONCILIATION",
  "UPLOADED_UNCONFIRMED",
]);

function assertSafeIdentifier(value, fieldName, maxLen = 128) {
  if (typeof value !== "string" || value.length === 0 || value.length > maxLen) {
    const err = new Error(`Invalid ${fieldName}: must be a non-empty string up to ${maxLen} chars`);
    err.code = "INVALID_IDENTIFIER";
    throw err;
  }
  if (
    value.includes("..") ||
    value.includes("/") ||
    value.includes("\\") ||
    value.includes("\0") ||
    value.includes(":")
  ) {
    const err = new Error(`Unsafe path characters in ${fieldName}: '${value}'`);
    err.code = "PATH_TRAVERSAL_BLOCKED";
    throw err;
  }
  if (!/^[A-Za-z0-9][A-Za-z0-9._-]*$/.test(value)) {
    const err = new Error(
      `Invalid characters in ${fieldName}: '${value}' (allowed: A-Z, a-z, 0-9, '.', '_', '-')`
    );
    err.code = "INVALID_IDENTIFIER";
    throw err;
  }
  return value;
}

function atomicWriteJson(targetPath, obj) {
  fs.mkdirSync(path.dirname(targetPath), { recursive: true });
  const rand = crypto.randomBytes(4).toString("hex");
  const tmpPath = `${targetPath}.${process.pid}.${Date.now()}.${rand}.tmp`;
  try {
    fs.writeFileSync(tmpPath, JSON.stringify(obj, null, 2) + "\n", "utf8");
    fs.renameSync(tmpPath, targetPath);
  } catch (err) {
    try {
      if (fs.existsSync(tmpPath)) fs.unlinkSync(tmpPath);
    } catch {
      // Ignore cleanup failure
    }
    throw err;
  }
}

function scrubSecrets(text) {
  if (typeof text !== "string") return text;
  let out = text;
  for (const [k, v] of Object.entries(process.env)) {
    if (v && v.length >= 12 && /(KEY|TOKEN|SECRET|PASS)/i.test(k)) {
      out = out.split(v).join(`[REDACTED:${k}]`);
    }
  }
  out = out.replace(/AQ\.[A-Za-z0-9_-]{20,}/g, "[REDACTED:API_KEY]");
  out = out.replace(/AIza[A-Za-z0-9_-]{20,}/g, "[REDACTED:GOOGLE_KEY]");
  return out;
}

class JobRecoveryManager {
  constructor(options = {}) {
    this.jobsRootDir = path.resolve(options.jobsRootDir || "autopilot/jobs");
    this.checkpointSchema = loadSchema(
      options.checkpointSchemaPath || path.resolve("autopilot/schemas/checkpoint.schema.json")
    );
    this.defaultLockLeaseMs = options.lockLeaseMs || 60000;
  }

  resolveSafeJobPath(jobId, ...subPaths) {
    assertSafeIdentifier(jobId, "jobId", 128);
    const rootResolved = path.resolve(this.jobsRootDir);
    const target = path.resolve(rootResolved, jobId, ...subPaths);
    const rel = path.relative(rootResolved, target);
    if (!rel || rel === "." || rel.startsWith("..") || path.isAbsolute(rel)) {
      const err = new Error(`Resolved path escapes jobsRootDir for jobId '${jobId}'`);
      err.code = "PATH_TRAVERSAL_BLOCKED";
      throw err;
    }
    return target;
  }

  getJobDir(jobId) {
    return this.resolveSafeJobPath(jobId);
  }

  getStatePath(jobId) {
    return this.resolveSafeJobPath(jobId, "state.json");
  }

  getLogPath(jobId) {
    return this.resolveSafeJobPath(jobId, "job.log");
  }

  getLockPath(jobId) {
    return this.resolveSafeJobPath(jobId, "job.lock");
  }

  appendLog(jobId, level, message, extra = null) {
    const logPath = this.getLogPath(jobId);
    fs.mkdirSync(path.dirname(logPath), { recursive: true });
    const entry = {
      ts: new Date().toISOString(),
      level,
      message: scrubSecrets(message),
      ...(extra ? { extra: JSON.parse(scrubSecrets(JSON.stringify(extra))) } : {}),
    };
    fs.appendFileSync(logPath, JSON.stringify(entry) + "\n", "utf8");
  }

  validateStateConsistency(state) {
    assertSafeIdentifier(state.job_id, "jobId", 128);
    assertValidSchema(state, this.checkpointSchema, `JobState(${state.job_id})`);

    const cpStates = Object.values(state.checkpoints || {}).map((c) => c && c.status);
    if (state.status === "completed") {
      if (state.current_checkpoint !== "CP10_ANALYTICS_SYNCED") {
        throw new Error(
          `Invalid state: job marked completed at ${state.current_checkpoint}, expected CP10_ANALYTICS_SYNCED`
        );
      }
      if (cpStates.some((s) => s === "in_progress" || s === "failed" || s === "uncertain" || s === "stale")) {
        throw new Error(
          "Invalid state: completed job cannot have in_progress, failed, uncertain, or stale checkpoints"
        );
      }
      if (AMBIGUOUS_PUBLISH_STATES.has(state.publish_state.state)) {
        throw new Error(
          `Invalid state: completed job cannot have ambiguous publish_state ${state.publish_state.state}`
        );
      }
    }

    if (
      (state.publish_state.state === "INIT_REQUEST_SENT_UNKNOWN" ||
        state.publish_state.state === "NEEDS_HUMAN_RECONCILIATION") &&
      state.status === "running"
    ) {
      throw new Error(
        `Invalid state: ambiguous publish_state (${state.publish_state.state}) cannot remain in running status`
      );
    }
  }

  saveState(state) {
    state.updated_at = new Date().toISOString();
    this.validateStateConsistency(state);
    atomicWriteJson(this.getStatePath(state.job_id), state);
    return state;
  }

  loadJob(jobId) {
    const p = this.getStatePath(jobId);
    if (!fs.existsSync(p)) {
      const err = new Error(`Job not found: ${jobId}`);
      err.code = "JOB_NOT_FOUND";
      throw err;
    }
    const state = JSON.parse(fs.readFileSync(p, "utf8"));
    this.validateStateConsistency(state);
    return state;
  }

  createJob({ accountId, episodeId, jobId = null, maxRetries = 3 }) {
    if (!VALID_ACCOUNT_IDS.has(accountId)) {
      const err = new Error(`Invalid accountId '${accountId}'`);
      err.code = "INVALID_IDENTIFIER";
      throw err;
    }
    assertSafeIdentifier(episodeId, "episodeId", 64);

    const stamp = new Date().toISOString().replace(/[:.]/g, "-");
    const rand = crypto.randomBytes(3).toString("hex");
    const finalJobId = jobId !== null ? jobId : `job-${accountId}-${episodeId}-${stamp}-${rand}`.toLowerCase();
    assertSafeIdentifier(finalJobId, "jobId", 128);

    const statePath = this.getStatePath(finalJobId);
    if (fs.existsSync(statePath)) {
      throw new Error(`Job already exists: ${finalJobId}`);
    }

    const now = new Date().toISOString();
    const initialCheckpoints = {};
    for (const cp of CHECKPOINT_ORDER) {
      initialCheckpoints[cp] = {
        status: cp === "CP0_QUEUED" ? "completed" : "pending",
        started_at: cp === "CP0_QUEUED" ? now : null,
        completed_at: cp === "CP0_QUEUED" ? now : null,
        input_hash: null,
        output_ref: null,
        error: null,
      };
    }

    const state = {
      schema_version: "1.0.0",
      job_id: finalJobId,
      account_id: accountId,
      episode_id: episodeId,
      created_at: now,
      updated_at: now,
      current_checkpoint: "CP0_QUEUED",
      status: "running",
      retry_count: 0,
      max_retries: maxRetries,
      last_error: null,
      checkpoints: initialCheckpoints,
      status_history: [
        {
          ts: now,
          checkpoint: "CP0_QUEUED",
          from_status: null,
          to_status: "running",
          reason: "Job created and queued",
        },
      ],
      tts_cache_entries: [],
      publish_state: {
        state: "IDLE",
        publish_idempotency_key: null,
        publish_id: null,
        user_publish_consent: null,
        last_reconcile_at: null,
        error_message: null,
      },
    };

    this.saveState(state);
    this.appendLog(finalJobId, "INFO", `Created job ${finalJobId} for ${accountId}/${episodeId}`);
    return state;
  }

  recordStatusTransition(state, checkpoint, toStatus, reason) {
    if (!VALID_JOB_STATUSES.includes(toStatus)) {
      throw new Error(`Invalid job status: ${toStatus}`);
    }
    const fromStatus = state.status;
    state.status = toStatus;
    state.status_history = state.status_history || [];
    state.status_history.push({
      ts: new Date().toISOString(),
      checkpoint,
      from_status: fromStatus,
      to_status: toStatus,
      reason: scrubSecrets(reason),
    });
  }

  assertUpstreamReady(state, cpName) {
    const idx = CHECKPOINT_ORDER.indexOf(cpName);
    for (let i = 0; i < idx; i++) {
      const upName = CHECKPOINT_ORDER[i];
      const up = state.checkpoints[upName];
      if (!up || up.status !== "completed") {
        const err = new Error(
          `Cannot execute '${cpName}': upstream checkpoint '${upName}' has status '${up ? up.status : "missing"}' (expected completed)`
        );
        err.code = up && up.status === "stale" ? "UPSTREAM_CHECKPOINT_STALE" : "UPSTREAM_NOT_READY";
        throw err;
      }
    }
  }

  startCheckpoint(jobId, cpName, inputHash = null) {
    if (!CHECKPOINT_ORDER.includes(cpName)) {
      throw new Error(`Unknown checkpoint: ${cpName}`);
    }
    const state = this.loadJob(jobId);
    const prev = state.checkpoints[cpName];
    if (prev && prev.status === "completed") {
      const err = new Error(`Refusing to re-run already completed checkpoint '${cpName}'`);
      err.code = "CHECKPOINT_ALREADY_COMPLETED";
      throw err;
    }
    if (prev && prev.status === "uncertain") {
      const err = new Error(`Refusing to start uncertain checkpoint '${cpName}' without human reconciliation`);
      err.code = "CHECKPOINT_UNCERTAIN";
      throw err;
    }
    if (prev && prev.status === "stale") {
      const err = new Error(`Refusing to start stale checkpoint '${cpName}' before explicit stale evaluation`);
      err.code = "CHECKPOINT_STALE";
      throw err;
    }

    this.assertUpstreamReady(state, cpName);

    const now = new Date().toISOString();
    state.current_checkpoint = cpName;
    state.checkpoints[cpName] = {
      ...(prev || {}),
      status: "in_progress",
      started_at: now,
      completed_at: null,
      input_hash: inputHash,
      output_ref: prev ? prev.output_ref : null,
      error: null,
    };
    if (state.status !== "running") {
      this.recordStatusTransition(state, cpName, "running", `Starting checkpoint ${cpName}`);
    }
    this.saveState(state);
    this.appendLog(jobId, "INFO", `Started ${cpName}`, { input_hash: inputHash });
    return state;
  }

  completeCheckpoint(jobId, cpName, { outputRef = null, inputHash = null } = {}) {
    if (!CHECKPOINT_ORDER.includes(cpName)) {
      throw new Error(`Unknown checkpoint: ${cpName}`);
    }
    const state = this.loadJob(jobId);
    const prev = state.checkpoints[cpName];
    if (!prev || prev.status !== "in_progress") {
      throw new Error(`Cannot complete ${cpName}: checkpoint was not in_progress (got ${prev?.status})`);
    }
    const now = new Date().toISOString();
    state.current_checkpoint = cpName;
    state.checkpoints[cpName] = {
      ...prev,
      status: "completed",
      completed_at: now,
      input_hash: inputHash !== null ? inputHash : prev.input_hash,
      output_ref: outputRef,
      error: null,
    };
    state.last_error = null;

    if (cpName === "CP10_ANALYTICS_SYNCED") {
      this.recordStatusTransition(state, cpName, "completed", "All checkpoints CP0-CP10 completed");
    } else {
      state.status_history.push({
        ts: now,
        checkpoint: cpName,
        from_status: state.status,
        to_status: state.status,
        reason: `Completed ${cpName}`,
      });
    }
    this.saveState(state);
    this.appendLog(jobId, "INFO", `Completed ${cpName}`, { output_ref: outputRef });
    return state;
  }

  failCheckpoint(jobId, cpName, errorMessage, { recoverable = true } = {}) {
    const state = this.loadJob(jobId);
    const prev = state.checkpoints[cpName] || { started_at: new Date().toISOString() };
    const safeMsg = scrubSecrets(String(errorMessage || "Unknown error"));
    state.retry_count += 1;
    state.last_error = {
      ts: new Date().toISOString(),
      checkpoint: cpName,
      message: safeMsg,
    };
    state.checkpoints[cpName] = {
      ...prev,
      status: "failed",
      completed_at: null,
      error: safeMsg,
    };
    const nextStatus =
      recoverable && state.retry_count < state.max_retries ? "failed_recoverable" : "blocked_hard";
    this.recordStatusTransition(state, cpName, nextStatus, `Failed ${cpName}: ${safeMsg}`);
    this.saveState(state);
    this.appendLog(jobId, "ERROR", `Failed ${cpName}: ${safeMsg}`, {
      retry_count: state.retry_count,
      next_status: nextStatus,
    });
    return state;
  }

  markCheckpointUncertain(jobId, cpName, reason, { publishStateValue = null } = {}) {
    const state = this.loadJob(jobId);
    const prev = state.checkpoints[cpName] || { started_at: new Date().toISOString() };
    const safeReason = scrubSecrets(String(reason || "Uncertain external side effect"));
    state.checkpoints[cpName] = {
      ...prev,
      status: "uncertain",
      completed_at: null,
      error: safeReason,
    };
    if (publishStateValue) {
      if (!VALID_PUBLISH_STATES.includes(publishStateValue)) {
        throw new Error(`Invalid publish state: ${publishStateValue}`);
      }
      state.publish_state.state = publishStateValue;
      state.publish_state.error_message = safeReason;
    }
    this.recordStatusTransition(state, cpName, "needs_human_reconciliation", safeReason);
    this.saveState(state);
    this.appendLog(jobId, "WARN", `Uncertain state at ${cpName}: ${safeReason}`);
    return state;
  }

  markCheckpointStaleAndCascade(jobId, cpName, reason, { oldInputHash = null, newInputHash = null } = {}) {
    const state = this.loadJob(jobId);
    const idx = CHECKPOINT_ORDER.indexOf(cpName);
    if (idx === -1) throw new Error(`Unknown checkpoint: ${cpName}`);

    const staleList = [];
    const safeReason = scrubSecrets(reason);
    const entry = state.checkpoints[cpName];
    state.checkpoints[cpName] = {
      ...entry,
      status: "stale",
      stale_reason: safeReason,
      previous_input_hash: oldInputHash,
      new_input_hash: newInputHash,
    };
    staleList.push(cpName);

    // Cascade staleness to completed/in_progress downstream dependencies WITHOUT deleting old outputs
    for (let j = idx + 1; j < CHECKPOINT_ORDER.length; j++) {
      const downName = CHECKPOINT_ORDER[j];
      const down = state.checkpoints[downName];
      if (down && (down.status === "completed" || down.status === "in_progress")) {
        state.checkpoints[downName] = {
          ...down,
          status: "stale",
          stale_reason: `Upstream checkpoint ${cpName} invalidated (${safeReason})`,
        };
        staleList.push(downName);
      }
    }

    this.recordStatusTransition(
      state,
      cpName,
      "paused_needs_evaluation",
      `Input hash changed at ${cpName}; marked stale: [${staleList.join(", ")}]`
    );
    this.saveState(state);
    this.appendLog(jobId, "WARN", `Stale cascade from ${cpName}`, {
      stale_checkpoints: staleList,
      previous_input_hash: oldInputHash,
      new_input_hash: newInputHash,
    });
    return { state, staleCheckpoints: staleList };
  }

  evaluateStaleCheckpoint(jobId, fromCheckpoint, { action, evaluatedBy, notes = "", updatedInputHash = null }) {
    const state = this.loadJob(jobId);
    const idx = CHECKPOINT_ORDER.indexOf(fromCheckpoint);
    if (idx === -1) throw new Error(`Unknown checkpoint: ${fromCheckpoint}`);
    const target = state.checkpoints[fromCheckpoint];
    if (!target || target.status !== "stale") {
      throw new Error(`Checkpoint '${fromCheckpoint}' is not stale`);
    }

    if (action === "keep_valid") {
      for (let j = idx; j < CHECKPOINT_ORDER.length; j++) {
        const name = CHECKPOINT_ORDER[j];
        const cp = state.checkpoints[name];
        if (cp && cp.status === "stale") {
          cp.status = "completed";
          if (j === idx && updatedInputHash !== null) {
            cp.input_hash = updatedInputHash;
          }
          delete cp.stale_reason;
          delete cp.previous_input_hash;
          delete cp.new_input_hash;
        }
      }
      this.recordStatusTransition(
        state,
        fromCheckpoint,
        "running",
        `Stale evaluated by ${evaluatedBy}: keep_valid (${notes})`
      );
    } else if (action === "rerun_from_here") {
      for (let j = idx; j < CHECKPOINT_ORDER.length; j++) {
        const name = CHECKPOINT_ORDER[j];
        const cp = state.checkpoints[name];
        if (cp && cp.status !== "pending") {
          const prevRuns = Array.isArray(cp.previous_runs) ? cp.previous_runs : [];
          if (cp.output_ref !== null || cp.completed_at !== null) {
            prevRuns.push({
              archived_at: new Date().toISOString(),
              previous_status: cp.status,
              input_hash: cp.input_hash,
              output_ref: cp.output_ref,
              completed_at: cp.completed_at,
            });
          }
          state.checkpoints[name] = {
            status: "pending",
            started_at: null,
            completed_at: null,
            input_hash: j === idx && updatedInputHash !== null ? updatedInputHash : cp.input_hash,
            output_ref: cp.output_ref, // preserved reference without deleting file
            error: null,
            previous_runs: prevRuns,
          };
        }
      }
      state.current_checkpoint = idx > 0 ? CHECKPOINT_ORDER[idx - 1] : "CP0_QUEUED";
      this.recordStatusTransition(
        state,
        fromCheckpoint,
        "failed_recoverable",
        `Stale evaluated by ${evaluatedBy}: rerun_from_here (${notes})`
      );
    } else {
      throw new Error(`Unsupported stale evaluation action: ${action}`);
    }

    this.saveState(state);
    this.appendLog(jobId, "INFO", `Evaluated stale checkpoint ${fromCheckpoint} -> ${action} by ${evaluatedBy}`);
    return state;
  }

  setPublishState(jobId, patch) {
    const state = this.loadJob(jobId);
    const next = { ...state.publish_state, ...patch };
    if (!VALID_PUBLISH_STATES.includes(next.state)) {
      throw new Error(`Invalid publish_state: ${next.state}`);
    }
    state.publish_state = next;
    if (next.state === "INIT_REQUEST_SENT_UNKNOWN" || next.state === "NEEDS_HUMAN_RECONCILIATION") {
      this.recordStatusTransition(
        state,
        state.current_checkpoint,
        "needs_human_reconciliation",
        `Publish entered ${next.state}`
      );
    }
    this.saveState(state);
    this.appendLog(jobId, "INFO", `Publish state -> ${next.state}`, {
      publish_id: next.publish_id,
      idempotency_key: next.publish_idempotency_key,
    });
    return state;
  }

  reconcileUncertainCheckpoint(jobId, cpName, { resolution, resolvedBy, notes = null }) {
    const state = this.loadJob(jobId);
    const cp = state.checkpoints[cpName];
    if (!cp || cp.status !== "uncertain") {
      throw new Error(`Checkpoint ${cpName} is not in uncertain state`);
    }
    if (resolution === "confirmed_done") {
      cp.status = "completed";
      cp.completed_at = new Date().toISOString();
      cp.error = null;
      if (cpName === "CP9_PUBLISHED") {
        state.publish_state.state = "CONFIRMED_INBOX";
        state.publish_state.last_reconcile_at = new Date().toISOString();
        state.publish_state.error_message = null;
      }
      this.recordStatusTransition(
        state,
        cpName,
        "running",
        `Reconciled by ${resolvedBy}: confirmed_done (${notes || ""})`
      );
    } else if (resolution === "confirmed_safe_to_retry") {
      cp.status = "failed";
      cp.error = `Cleared for retry by ${resolvedBy}: ${notes || ""}`;
      if (cpName === "CP9_PUBLISHED") {
        state.publish_state.state = "FAILED_TERMINAL";
        state.publish_state.last_reconcile_at = new Date().toISOString();
      }
      this.recordStatusTransition(
        state,
        cpName,
        "failed_recoverable",
        `Reconciled by ${resolvedBy}: safe_to_retry`
      );
    } else {
      throw new Error(`Unknown reconciliation resolution: ${resolution}`);
    }
    this.saveState(state);
    this.appendLog(jobId, "INFO", `Reconciled ${cpName} -> ${resolution} by ${resolvedBy}`);
    return state;
  }

  recoverInterruptedJob(jobId) {
    const state = this.loadJob(jobId);
    let recovered = false;
    for (const cp of CHECKPOINT_ORDER) {
      if (state.checkpoints[cp] && state.checkpoints[cp].status === "in_progress") {
        state.checkpoints[cp].status = "failed";
        state.checkpoints[cp].error = "Process interrupted while checkpoint was in_progress";
        recovered = true;
        if (
          cp === "CP9_PUBLISHED" &&
          (state.publish_state.state === "INIT_REQUEST_SENT_UNKNOWN" ||
            state.publish_state.state === "PENDING_INIT")
        ) {
          state.checkpoints[cp].status = "uncertain";
          this.recordStatusTransition(
            state,
            cp,
            "needs_human_reconciliation",
            "Recovered from crash during ambiguous publish init"
          );
          this.saveState(state);
          return state;
        }
        this.recordStatusTransition(
          state,
          cp,
          "failed_recoverable",
          `Recovered interrupted in_progress checkpoint ${cp}`
        );
      }
    }
    if (recovered) {
      this.saveState(state);
      this.appendLog(jobId, "WARN", "Recovered interrupted job state after unexpected stop");
    }
    return state;
  }

  canAutoResume(state) {
    if (BLOCKING_STATUSES.has(state.status)) {
      return { allowed: false, reason: `Job is in blocking status: ${state.status}` };
    }
    if (AMBIGUOUS_PUBLISH_STATES.has(state.publish_state.state)) {
      return { allowed: false, reason: `Ambiguous publish_state: ${state.publish_state.state}` };
    }
    for (const cp of CHECKPOINT_ORDER) {
      const entry = state.checkpoints[cp];
      if (!entry) continue;
      if (entry.status === "uncertain") {
        return { allowed: false, reason: `Uncertain checkpoint requires reconciliation: ${cp}` };
      }
      if (entry.status === "stale") {
        return { allowed: false, reason: `Stale checkpoint requires explicit evaluation: ${cp}` };
      }
    }
    if (state.status === "failed_recoverable" && state.retry_count >= state.max_retries) {
      return { allowed: false, reason: `Max retries (${state.max_retries}) reached` };
    }
    return { allowed: true, reason: null };
  }

  getPendingCheckpoints(state) {
    return CHECKPOINT_ORDER.filter((cp) => {
      const entry = state.checkpoints[cp];
      return !entry || entry.status !== "completed";
    });
  }

  async resumeJob(jobId, handlers = {}, options = {}) {
    // Validate safe path BEFORE attempting lock creation
    const lockPath = this.getLockPath(jobId);
    const lockHandle = acquireLock(lockPath, {
      leaseMs: options.lockLeaseMs || this.defaultLockLeaseMs,
      operation: `resumeJob:${jobId}`,
    });

    try {
      let state = this.recoverInterruptedJob(jobId);
      const guard = this.canAutoResume(state);
      if (!guard.allowed) {
        this.appendLog(jobId, "WARN", `Auto-resume blocked: ${guard.reason}`);
        return { resumed: false, blocked: true, reason: guard.reason, executed: [], skipped: [], state };
      }

      const stopAfter = options.stopAfterCheckpoint || null;
      const executed = [];
      const skipped = [];

      for (const cp of CHECKPOINT_ORDER) {
        const entry = state.checkpoints[cp];
        const expectedInputHash =
          options.inputHashes && options.inputHashes[cp] !== undefined ? options.inputHashes[cp] : null;

        if (entry && entry.status === "completed") {
          // Detect silent inputHash drift instead of ignoring or silently re-running!
          if (expectedInputHash !== null && entry.input_hash !== expectedInputHash) {
            const { state: staleState, staleCheckpoints } = this.markCheckpointStaleAndCascade(
              jobId,
              cp,
              `Input hash mismatch (${entry.input_hash} -> ${expectedInputHash})`,
              { oldInputHash: entry.input_hash, newInputHash: expectedInputHash }
            );
            return {
              resumed: false,
              blocked: true,
              reason: `Input hash changed at completed checkpoint ${cp}; marked stale and paused for evaluation`,
              staleCheckpoints,
              executed,
              skipped,
              state: staleState,
            };
          }
          skipped.push(cp);
          if (stopAfter === cp) break;
          continue;
        }

        if (!handlers[cp]) {
          break;
        }

        state = this.startCheckpoint(jobId, cp, expectedInputHash);
        try {
          const result = await handlers[cp](state, this);
          if (result && result.uncertain) {
            state = this.markCheckpointUncertain(jobId, cp, result.reason || "Uncertain execution outcome", {
              publishStateValue: result.publishStateValue || null,
            });
            return {
              resumed: true,
              blocked: true,
              reason: result.reason,
              executed,
              skipped,
              state,
            };
          }
          state = this.completeCheckpoint(jobId, cp, {
            outputRef: result && result.outputRef ? result.outputRef : null,
            inputHash: expectedInputHash,
          });
          executed.push(cp);
        } catch (err) {
          const recoverable = err.recoverable !== false;
          state = this.failCheckpoint(jobId, cp, err.message, { recoverable });
          return {
            resumed: true,
            blocked: false,
            failedAt: cp,
            error: scrubSecrets(err.message),
            executed,
            skipped,
            state,
          };
        }

        if (stopAfter === cp) break;
      }

      return {
        resumed: true,
        blocked: false,
        executed,
        skipped,
        state: this.loadJob(jobId),
      };
    } finally {
      releaseLock(lockHandle);
    }
  }
}

module.exports = {
  CHECKPOINT_ORDER,
  VALID_ACCOUNT_IDS,
  VALID_JOB_STATUSES,
  VALID_PUBLISH_STATES,
  JobRecoveryManager,
  assertSafeIdentifier,
  scrubSecrets,
  atomicWriteJson,
};
