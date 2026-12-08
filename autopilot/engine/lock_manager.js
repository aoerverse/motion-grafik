const fs = require("fs");
const path = require("path");
const os = require("os");
const crypto = require("crypto");

/**
 * Checks whether a local OS PID is currently alive.
 * Note: Cross-host locking is NOT guaranteed on network filesystems;
 * locks owned by a different hostname are treated as active/blocked unless manually cleared.
 */
function isPidAlive(pid) {
  if (!Number.isInteger(pid) || pid <= 0) return false;
  try {
    process.kill(pid, 0);
    return true;
  } catch (err) {
    if (err.code === "EPERM") return true; // Process exists but owned by different user
    return false; // ESRCH -> no such process
  }
}

function readLockFile(lockPath) {
  try {
    const raw = fs.readFileSync(lockPath, "utf8");
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

/**
 * Acquires an exclusive local filesystem lock via atomic O_CREAT|O_EXCL ('wx').
 * - Never deletes a stale/expired lock if its owner PID is still alive on this host.
 * - Cleans up stale locks left by crashed (dead-PID) processes before retrying once.
 */
function acquireLock(lockPath, { leaseMs = 60000, operation = "lock", ownerPid = process.pid } = {}) {
  fs.mkdirSync(path.dirname(lockPath), { recursive: true });
  const nowMs = Date.now();
  const payload = {
    lock_id: crypto.randomBytes(8).toString("hex"),
    owner_pid: ownerPid,
    hostname: os.hostname(),
    operation,
    acquired_at: new Date(nowMs).toISOString(),
    expires_at: new Date(nowMs + leaseMs).toISOString(),
    lease_ms: leaseMs,
  };

  const tryCreate = () => {
    const fd = fs.openSync(lockPath, "wx");
    try {
      fs.writeFileSync(fd, JSON.stringify(payload, null, 2) + "\n", "utf8");
    } finally {
      fs.closeSync(fd);
    }
    return { lockPath, lockId: payload.lock_id, payload };
  };

  try {
    return tryCreate();
  } catch (err) {
    if (err.code !== "EEXIST") throw err;

    const existing = readLockFile(lockPath);
    if (!existing) {
      // Check file age: if freshly created (< 1000ms), another writer is racing -> block
      const stat = fs.existsSync(lockPath) ? fs.statSync(lockPath) : null;
      if (!stat || Date.now() - stat.mtimeMs < 1000) {
        const busy = new Error(`Lock busy (initializing): ${lockPath}`);
        busy.code = "LOCK_BUSY";
        throw busy;
      }
      // Malformed leftover file -> safe to remove and retry once
      try {
        fs.unlinkSync(lockPath);
      } catch {
        // Ignore if another process unlinked first
      }
      try {
        return tryCreate();
      } catch (retryErr) {
        if (retryErr.code === "EEXIST") {
          const busy = new Error(`Lock busy after stale cleanup: ${lockPath}`);
          busy.code = "LOCK_BUSY";
          throw busy;
        }
        throw retryErr;
      }
    }

    const sameHost = existing.hostname === os.hostname();
    const ownerAlive = sameHost ? isPidAlive(existing.owner_pid) : true;
    const isExpired = existing.expires_at ? Date.now() > Date.parse(existing.expires_at) : false;

    // CRITICAL SAFETY RULE: NEVER remove lock if owner is still active, even if expired!
    if (ownerAlive) {
      const busy = new Error(
        `Lock busy on '${lockPath}': owned by active ${sameHost ? `PID ${existing.owner_pid}` : `host ${existing.hostname}`} (${existing.operation})`
      );
      busy.code = "LOCK_BUSY";
      busy.existingLock = existing;
      throw busy;
    }

    // Owner PID is confirmed dead on this host -> stale crash lock
    if (!sameHost) {
      const busy = new Error(`Lock owned by remote host ${existing.hostname}; cross-host auto-steal disabled`);
      busy.code = "LOCK_BUSY";
      throw busy;
    }

    // Safe to reclaim crashed dead-PID stale lock (re-check lock_id before unlink, then atomic wx)
    const recheck = readLockFile(lockPath);
    if (recheck && recheck.lock_id === existing.lock_id && !isPidAlive(recheck.owner_pid)) {
      try {
        fs.unlinkSync(lockPath);
      } catch {
        // Ignore if reclaimed concurrently
      }
    }

    try {
      const reclaimed = tryCreate();
      reclaimed.reclaimedStaleLock = {
        previous_lock_id: existing.lock_id,
        previous_pid: existing.owner_pid,
        was_expired: isExpired,
      };
      return reclaimed;
    } catch (retryErr) {
      if (retryErr.code === "EEXIST") {
        const busy = new Error(`Lock busy: contended during stale lock recovery on '${lockPath}'`);
        busy.code = "LOCK_BUSY";
        throw busy;
      }
      throw retryErr;
    }
  }
}

function releaseLock(handle) {
  if (!handle || !handle.lockPath) return false;
  if (!fs.existsSync(handle.lockPath)) return false;
  const current = readLockFile(handle.lockPath);
  if (current && current.lock_id !== handle.lockId) {
    // Do NOT unlink someone else's lock
    return false;
  }
  try {
    fs.unlinkSync(handle.lockPath);
    return true;
  } catch {
    return false;
  }
}

module.exports = {
  isPidAlive,
  acquireLock,
  releaseLock,
};
