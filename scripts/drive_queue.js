const fs = require("fs");
const path = require("path");
const { spawnSync } = require("child_process");

const ROOT_DIR = path.resolve(__dirname, "..");
const CONFIG_PATH = path.join(__dirname, "drive_queue_config.json");
const SPEC_PATH = path.join(ROOT_DIR, "docs", "DRIVE-UPLOAD-QUEUE-SPEC.md");
const WEBTOON_DIR = path.join(ROOT_DIR, "output", "aoerverse", "Webtoon");
const MANIFEST_LOCAL_PATH = path.join(WEBTOON_DIR, "queue-manifest.json");

const QUEUE_ROOT_NAME = "AOERVERSE-UPLOAD-QUEUE";
const SUBFOLDERS = {
  pending: "01-PENDING",
  uploaded: "02-UPLOADED",
  failed: "03-FAILED",
};

function sleepMs(ms) {
  const end = Date.now() + ms;
  while (Date.now() < end) {
    // Busy-wait short intervals inside synchronous CLI helper
    Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, Math.min(250, end - Date.now()));
  }
}

function runGdrive(args, opts = {}) {
  const retries = opts.retries ?? 3;
  const retryDelays = [10000, 20000, 35000];
  let attempt = 0;

  while (true) {
    const res = spawnSync("gdrive", args, {
      encoding: "utf8",
      windowsHide: true,
      maxBuffer: 20 * 1024 * 1024,
    });

    const stdout = (res.stdout || "").trim();
    const stderr = (res.stderr || "").trim();
    const combined = `${stdout}\n${stderr}`;

    if (res.error) {
      throw new Error(`Failed to execute gdrive: ${res.error.message}`);
    }

    if (combined.includes("violates the current security policy")) {
      console.error(combined);
      process.exit(2);
    }

    if (res.status === 0) {
      sleepMs(1500);
      return { stdout, stderr, status: 0 };
    }

    if (combined.includes("RATE_LIMIT_EXCEEDED") && attempt < retries) {
      const waitMs = retryDelays[attempt] || 35000;
      attempt += 1;
      console.warn(
        `[gdrive] RATE_LIMIT_EXCEEDED on "${args.slice(0, 2).join(" ")}". Waiting ${waitMs / 1000}s (retry ${attempt}/${retries})...`
      );
      sleepMs(waitMs);
      continue;
    }

    throw new Error(`gdrive ${args.join(" ")} failed (exit ${res.status}):\n${combined}`);
  }
}

function parseJsonSafe(raw) {
  const txt = (raw || "").trim();
  if (!txt) return null;
  try {
    return JSON.parse(txt);
  } catch {
    const firstBracket = txt.search(/[\[{]/);
    if (firstBracket >= 0) {
      try {
        return JSON.parse(txt.slice(firstBracket));
      } catch {
        return null;
      }
    }
    return null;
  }
}

function extractId(rawStdout) {
  const parsed = parseJsonSafe(rawStdout);
  if (parsed && typeof parsed === "object") {
    if (Array.isArray(parsed) && parsed[0]?.id) return parsed[0].id;
    if (parsed.id) return parsed.id;
    if (parsed.file?.id) return parsed.file.id;
  }
  const idField = (rawStdout || "").match(/\bid\s*[:=]\s*["']?([A-Za-z0-9_-]{18,})/i);
  if (idField) return idField[1];
  const driveId = (rawStdout || "").match(/\b(1[A-Za-z0-9_-]{24,44})\b/);
  return driveId ? driveId[1] : null;
}

function listFolder(folderId) {
  const args = folderId
    ? ["readonly", "ls", folderId, "--max", "100", "--json"]
    : ["readonly", "ls", "--max", "100", "--json"];
  const { stdout } = runGdrive(args);
  const parsed = parseJsonSafe(stdout);
  if (Array.isArray(parsed)) return parsed;
  if (parsed && Array.isArray(parsed.files)) return parsed.files;
  return [];
}

function isFolderItem(item) {
  const mime = (item.mimeType || item.MimeType || "").toLowerCase();
  const type = (item.type || item.Type || "").toLowerCase();
  return mime === "application/vnd.google-apps.folder" || type === "dir" || type === "folder";
}

function itemName(item) {
  return item.name || item.Name || "";
}

function itemId(item) {
  return item.id || item.Id || item.ID || "";
}

function itemSize(item) {
  return item.size ?? item.Size ?? "";
}

function getDriveUrl(fileId) {
  const { stdout } = runGdrive(["readonly", "url", fileId]);
  const m = stdout.match(/https:\/\/\S+/);
  return m ? m[0] : `https://drive.google.com/drive/folders/${fileId}`;
}

function ensureFolder(name, parentId) {
  const items = listFolder(parentId || null);
  const existing = items.find((it) => itemName(it) === name && isFolderItem(it));
  if (existing) {
    return itemId(existing);
  }
  const args = ["mutate", "mkdir", name, "--json"];
  if (parentId) args.push("--parent", parentId);
  const { stdout } = runGdrive(args);
  const id = extractId(stdout);
  if (!id) {
    // Re-check folder listing if stdout didn't echo the ID directly
    const after = listFolder(parentId || null);
    const created = after.find((it) => itemName(it) === name && isFolderItem(it));
    if (created) return itemId(created);
    throw new Error(`Could not determine folder ID after creating "${name}". Output: ${stdout}`);
  }
  return id;
}

function uploadOrUpdateFile(localPath, parentId, existingItems) {
  const targetName = path.basename(localPath);
  const existing = existingItems
    ? existingItems.find((it) => itemName(it) === targetName && !isFolderItem(it))
    : null;

  if (existing) {
    const id = itemId(existing);
    runGdrive(["mutate", "update", id, localPath, "--json"]);
    return { id, action: "updated" };
  }

  const { stdout } = runGdrive(["mutate", "upload", localPath, "--parent", parentId, "--json"]);
  let id = extractId(stdout);
  if (!id) {
    const after = listFolder(parentId);
    const created = after.find((it) => itemName(it) === targetName && !isFolderItem(it));
    id = created ? itemId(created) : null;
  }
  return { id, action: "uploaded" };
}

function loadConfig() {
  if (!fs.existsSync(CONFIG_PATH)) {
    throw new Error(
      `Missing ${CONFIG_PATH}. Run "node scripts/drive_queue.js init" first.`
    );
  }
  return JSON.parse(fs.readFileSync(CONFIG_PATH, "utf8"));
}

function saveConfig(cfg) {
  fs.writeFileSync(CONFIG_PATH, JSON.stringify(cfg, null, 2) + "\n", "utf8");
}

function cmdInit() {
  console.log("Initializing AOERVERSE-UPLOAD-QUEUE in Google Drive...");
  const rootId = ensureFolder(QUEUE_ROOT_NAME, null);
  const pendingId = ensureFolder(SUBFOLDERS.pending, rootId);
  const uploadedId = ensureFolder(SUBFOLDERS.uploaded, rootId);
  const failedId = ensureFolder(SUBFOLDERS.failed, rootId);

  const rootItems = listFolder(rootId);
  let readmeId = null;

  if (fs.existsSync(SPEC_PATH)) {
    // Upload spec doc under README-QUEUE-SPEC.md
    const existingSpec = rootItems.find(
      (it) => itemName(it) === "README-QUEUE-SPEC.md" && !isFolderItem(it)
    );
    if (existingSpec) {
      readmeId = itemId(existingSpec);
      runGdrive(["mutate", "update", readmeId, SPEC_PATH, "--json"]);
      console.log(`Updated README-QUEUE-SPEC.md (${readmeId})`);
    } else {
      const tmpCopy = path.join(ROOT_DIR, "output", "aoerverse", "README-QUEUE-SPEC.md");
      fs.copyFileSync(SPEC_PATH, tmpCopy);
      try {
        const res = uploadOrUpdateFile(tmpCopy, rootId, rootItems);
        readmeId = res.id;
        console.log(`Uploaded README-QUEUE-SPEC.md (${readmeId})`);
      } finally {
        if (fs.existsSync(tmpCopy)) fs.unlinkSync(tmpCopy);
      }
    }
  }

  let existingCfg = {};
  if (fs.existsSync(CONFIG_PATH)) {
    try {
      existingCfg = JSON.parse(fs.readFileSync(CONFIG_PATH, "utf8"));
    } catch {
      existingCfg = {};
    }
  }

  const existingManifest = rootItems.find(
    (it) => itemName(it) === "queue-manifest.json" && !isFolderItem(it)
  );

  const cfg = {
    rootId,
    pendingId,
    uploadedId,
    failedId,
    readmeId: readmeId || existingCfg.readmeId || null,
    manifestId: existingManifest ? itemId(existingManifest) : existingCfg.manifestId || null,
    account: "aoerverse@gmail.com",
    updated_at: new Date().toISOString(),
  };
  saveConfig(cfg);

  const rootUrl = getDriveUrl(rootId);
  const pendingUrl = getDriveUrl(pendingId);
  console.log("Queue initialized!");
  console.log(`Config saved: ${CONFIG_PATH}`);
  console.log(`Root URL    : ${rootUrl}`);
  console.log(`Pending URL : ${pendingUrl}`);
}

function updateManifest(cfg, rootItemsCache) {
  const pendingItems = listFolder(cfg.pendingId);
  const uploadedItems = listFolder(cfg.uploadedId);
  const failedItems = listFolder(cfg.failedId);

  const manifest = {
    schema_version: "1.0",
    account: cfg.account,
    queue_root_id: cfg.rootId,
    folders: {
      pending: cfg.pendingId,
      uploaded: cfg.uploadedId,
      failed: cfg.failedId,
    },
    updated_at: new Date().toISOString(),
    counts: {
      pending_files: pendingItems.length,
      uploaded_files: uploadedItems.length,
      failed_files: failedItems.length,
    },
    pending: pendingItems.map((it) => ({
      id: itemId(it),
      name: itemName(it),
      size: itemSize(it),
    })),
    uploaded: uploadedItems.map((it) => ({
      id: itemId(it),
      name: itemName(it),
      size: itemSize(it),
    })),
    failed: failedItems.map((it) => ({
      id: itemId(it),
      name: itemName(it),
      size: itemSize(it),
    })),
  };

  fs.writeFileSync(MANIFEST_LOCAL_PATH, JSON.stringify(manifest, null, 2) + "\n", "utf8");
  const rootItems = rootItemsCache || listFolder(cfg.rootId);
  const res = uploadOrUpdateFile(MANIFEST_LOCAL_PATH, cfg.rootId, rootItems);
  if (res.id && cfg.manifestId !== res.id) {
    cfg.manifestId = res.id;
    saveConfig(cfg);
  }
  console.log(`Manifest ${res.action} (${res.id})`);
}

function pushSingle(mp4InputPath, opts = {}) {
  const cfg = loadConfig();
  const mp4Path = path.resolve(mp4InputPath);
  if (!fs.existsSync(mp4Path)) {
    throw new Error(`MP4 not found: ${mp4Path}`);
  }
  const baseNoExt = mp4Path.replace(/\.mp4$/i, "");
  const jsonPath = `${baseNoExt}.json`;
  if (!fs.existsSync(jsonPath)) {
    throw new Error(
      `Metadata sidecar JSON missing: ${jsonPath}. Run "node scripts/generate_webtoon_metadata.js" first.`
    );
  }
  const meta = JSON.parse(fs.readFileSync(jsonPath, "utf8"));
  if (!meta.video_file || !meta.full_post_text) {
    throw new Error(
      `Invalid metadata JSON (${jsonPath}): missing required "video_file" or "full_post_text" fields for Make.com.`
    );
  }

  const mp4Name = path.basename(mp4Path);
  const jsonName = path.basename(jsonPath);

  const pendingItems = listFolder(cfg.pendingId);
  const uploadedItems = listFolder(cfg.uploadedId);

  const alreadyInUploaded =
    uploadedItems.some((it) => itemName(it) === mp4Name) &&
    uploadedItems.some((it) => itemName(it) === jsonName);

  if (alreadyInUploaded && !opts.force) {
    console.log(`SKIP (already in 02-UPLOADED): ${mp4Name}`);
    return false;
  }

  const alreadyInPending =
    pendingItems.some((it) => itemName(it) === mp4Name) &&
    pendingItems.some((it) => itemName(it) === jsonName);

  if (alreadyInPending && !opts.force) {
    console.log(`SKIP (already in 01-PENDING): ${mp4Name}`);
    return false;
  }

  console.log(`Uploading JSON metadata: ${jsonName} -> 01-PENDING/`);
  const jsonRes = uploadOrUpdateFile(jsonPath, cfg.pendingId, pendingItems);
  console.log(`  JSON ${jsonRes.action}: ${jsonRes.id}`);

  console.log(`Uploading MP4 video: ${mp4Name} -> 01-PENDING/`);
  const mp4Res = uploadOrUpdateFile(mp4Path, cfg.pendingId, pendingItems);
  console.log(`  MP4 ${mp4Res.action}: ${mp4Res.id}`);

  if (!opts.skipManifest) {
    updateManifest(cfg);
  }
  return true;
}

function cmdPushAll(args) {
  const force = args.includes("--force");
  const excludeIdx = args.indexOf("--exclude");
  const excludePattern = excludeIdx >= 0 ? args[excludeIdx + 1] : null;

  if (!fs.existsSync(WEBTOON_DIR)) {
    throw new Error(`Webtoon folder not found: ${WEBTOON_DIR}`);
  }

  const mp4Files = fs
    .readdirSync(WEBTOON_DIR)
    .filter((f) => f.toLowerCase().endsWith(".mp4"))
    .filter((f) => !excludePattern || !f.includes(excludePattern))
    .sort();

  console.log(`Found ${mp4Files.length} MP4 files in ${WEBTOON_DIR}`);
  const cfg = loadConfig();
  let uploadedCount = 0;

  for (const file of mp4Files) {
    const didUpload = pushSingle(path.join(WEBTOON_DIR, file), {
      force,
      skipManifest: true,
    });
    if (didUpload) {
      uploadedCount += 1;
      sleepMs(2000);
    }
  }

  if (uploadedCount > 0 || !cfg.manifestId) {
    updateManifest(cfg);
  }
  console.log(`push-all complete. Uploaded/updated ${uploadedCount} video pairs.`);
}

function cmdStatus() {
  const cfg = loadConfig();
  const sections = [
    { label: "01-PENDING", id: cfg.pendingId },
    { label: "02-UPLOADED", id: cfg.uploadedId },
    { label: "03-FAILED", id: cfg.failedId },
  ];

  console.log(`Account: ${cfg.account}`);
  console.log(`Queue Root ID: ${cfg.rootId}`);
  for (const sec of sections) {
    const items = listFolder(sec.id);
    console.log(`\n=== ${sec.label} (${items.length} files) ===`);
    if (items.length === 0) {
      console.log("  (empty)");
    } else {
      for (const it of items) {
        const sz = itemSize(it);
        console.log(`  - ${itemName(it)}${sz ? ` [${sz}]` : ""} (id: ${itemId(it)})`);
      }
    }
  }
}

function main() {
  const args = process.argv.slice(2);
  const cmd = args[0];

  if (!cmd || cmd === "--help" || cmd === "-h") {
    console.log(`Usage:
  node scripts/drive_queue.js init
  node scripts/drive_queue.js push <path/to/video.mp4> [--force]
  node scripts/drive_queue.js push-all [--force] [--exclude <substring>]
  node scripts/drive_queue.js status`);
    process.exit(0);
  }

  if (cmd === "init") {
    cmdInit();
  } else if (cmd === "push") {
    const target = args[1];
    if (!target) {
      console.error("Missing <mp4Path>.");
      process.exit(1);
    }
    pushSingle(target, { force: args.includes("--force") });
  } else if (cmd === "push-all") {
    cmdPushAll(args.slice(1));
  } else if (cmd === "manifest") {
    const cfg = loadConfig();
    updateManifest(cfg);
  } else if (cmd === "status") {
    cmdStatus();
  } else {
    console.error(`Unknown command: ${cmd}`);
    process.exit(1);
  }
}

main();
