(() => {
  "use strict";

  const POINTS = [
    "Name an incident lead and backup",
    "Keep an offline contact sheet",
    "Inventory critical accounts and devices",
    "Unique passwords in a password manager",
    "Phishing-resistant MFA on email",
    "Hardware key or passkey on admin accounts",
    "Carrier PIN or port-out lock",
    "Tested, isolated backups",
    "Automatic updates on every device",
    "Least-privilege access for staff and family",
    "Independent verification of payment changes",
    "Family or team safe word",
    "Separate guest and work networks where practical",
    "Encrypted laptops, phones, and USB drives",
    "Screen lock and webcam cover on shared devices",
    "Trusted DNS resolver",
    "VPN or travel router on untrusted Wi-Fi",
    "Weekly mailbox-rule and forwarding review",
    "Watch for sudden loss of mobile service",
    "Practise a short tabletop drill",
    "Vendor-outage fallback for payments and files",
    "Know how to report fraud to CAFC or IC3",
    "Review this 23-point list every week"
  ];

  const STATUSES = [
    ["not-started", "Not started"],
    ["in-progress", "In progress"],
    ["done", "Done"],
    ["na", "N/A"]
  ];
  const STATUS_LABEL = Object.fromEntries(STATUSES);
  const DAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  const PLAYBOOK_KEY = "breachstance-playbook-v1";
  const VERSIONS_KEY = "breachstance-playbook-versions-v1";
  const REMINDER_KEY = "breachstance-reminder-v1";
  const PLAYBOOK_URL = "https://breachstance.com/#playbook";
  const EVENT_TITLE = "BreachStance weekly 23-point review";
  const MAX_VERSIONS = 40;

  const $ = (id) => document.getElementById(id);
  const escape = (s) => String(s).replace(/[&<>"']/g, (c) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  }[c]));

  function emptyPoint() {
    return { status: "not-started", owner: "", notes: "", nextReview: "" };
  }

  function emptyPlaybook() {
    return {
      orgName: "",
      incidentLead: "",
      incidentBackup: "",
      points: POINTS.map(() => emptyPoint()),
      updatedAt: ""
    };
  }

  function clip(value, max) {
    return String(value == null ? "" : value).slice(0, max);
  }

  function normalizeStatus(value) {
    return STATUS_LABEL[value] ? value : "not-started";
  }

  function normalizeDate(value) {
    const text = clip(value, 10);
    return /^\d{4}-\d{2}-\d{2}$/.test(text) ? text : "";
  }

  function normalizePlaybook(raw) {
    const src = raw && typeof raw === "object" && !Array.isArray(raw) ? raw : {};
    const points = Array.isArray(src.points) ? src.points : [];
    return {
      orgName: clip(src.orgName, 80),
      incidentLead: clip(src.incidentLead, 80),
      incidentBackup: clip(src.incidentBackup, 80),
      points: POINTS.map((_, i) => {
        const row = points[i] && typeof points[i] === "object" ? points[i] : {};
        return {
          status: normalizeStatus(row.status),
          owner: clip(row.owner, 80),
          notes: clip(row.notes, 400),
          nextReview: normalizeDate(row.nextReview)
        };
      }),
      updatedAt: clip(src.updatedAt, 40)
    };
  }

  function readJson(key, fallback) {
    try {
      const parsed = JSON.parse(localStorage.getItem(key) || "null");
      return parsed == null ? fallback : parsed;
    } catch (e) {
      return fallback;
    }
  }

  function writeJson(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch (e) {
      return false;
    }
  }

  let playbook = normalizePlaybook(readJson(PLAYBOOK_KEY, emptyPlaybook()));
  let versions = normalizeVersions(readJson(VERSIONS_KEY, []));
  let reminder = normalizeReminder(readJson(REMINDER_KEY, { day: 1, time: "09:00" }));
  let saveTimer = 0;

  function normalizeVersions(raw) {
    if (!Array.isArray(raw)) return [];
    return raw.slice(0, MAX_VERSIONS).map((item, index) => {
      const row = item && typeof item === "object" ? item : {};
      return {
        id: clip(row.id, 80) || ("v" + index + "-" + Date.now()),
        savedAt: clip(row.savedAt, 40) || new Date().toISOString(),
        label: clip(row.label, 60),
        snapshot: normalizePlaybook(row.snapshot)
      };
    });
  }

  function normalizeReminder(raw) {
    const src = raw && typeof raw === "object" ? raw : {};
    const day = Number(src.day);
    const time = /^\d{2}:\d{2}$/.test(src.time) ? src.time : "09:00";
    return { day: day >= 0 && day <= 6 ? day : 1, time };
  }

  function persistPlaybook() {
    playbook.updatedAt = new Date().toISOString();
    if (!writeJson(PLAYBOOK_KEY, playbook)) {
      setStatus("playbookStatus", "Could not save on this device. Storage may be full.");
      return false;
    }
    return true;
  }

  function persistVersions() {
    return writeJson(VERSIONS_KEY, versions);
  }

  function persistReminder() {
    writeJson(REMINDER_KEY, reminder);
  }

  function setStatus(id, message) {
    const el = $(id);
    if (el) el.textContent = message || "";
  }

  function completion() {
    const done = playbook.points.filter((p) => p.status === "done").length;
    const na = playbook.points.filter((p) => p.status === "na").length;
    const started = playbook.points.filter((p) => p.status === "in-progress").length;
    const pct = Math.round((done / POINTS.length) * 100);
    return { done, na, started, pct };
  }

  function renderProgress() {
    const { done, na, started, pct } = completion();
    $("playbookPct").textContent = pct + "%";
    $("playbookPctDetail").textContent = done + " of 23 points marked Done · " + started + " in progress · " + na + " N/A";
    $("playbookBar").style.width = pct + "%";
    $("playbookBarWrap").setAttribute("aria-valuenow", String(pct));
  }

  function fillMeta() {
    $("playbookOrg").value = playbook.orgName;
    $("playbookLead").value = playbook.incidentLead;
    $("playbookBackup").value = playbook.incidentBackup;
  }

  function renderPoints() {
    $("playbookPoints").innerHTML = POINTS.map((title, i) => {
      const row = playbook.points[i];
      const n = i + 1;
      return (
        '<article class="playbook-point" data-status="' + escape(row.status) + '">' +
          '<div class="playbook-point-head">' +
            '<h3><span>' + n + ".</span> " + escape(title) + "</h3>" +
            '<span class="playbook-chip">' + escape(STATUS_LABEL[row.status]) + "</span>" +
          "</div>" +
          '<div class="playbook-fields">' +
            '<div><label for="point-status-' + i + '">Status</label>' +
              '<select id="point-status-' + i + '" data-point="' + i + '" data-field="status">' +
                STATUSES.map(([value, label]) => '<option value="' + value + '"' + (row.status === value ? " selected" : "") + ">" + label + "</option>").join("") +
              "</select></div>" +
            '<div><label for="point-owner-' + i + '">Owner</label>' +
              '<input id="point-owner-' + i + '" data-point="' + i + '" data-field="owner" maxlength="80" value="' + escape(row.owner) + '" placeholder="Who owns this point"></div>' +
            '<div><label for="point-review-' + i + '">Next review</label>' +
              '<input id="point-review-' + i + '" data-point="' + i + '" data-field="nextReview" type="date" value="' + escape(row.nextReview) + '"></div>' +
            '<div class="playbook-notes"><label for="point-notes-' + i + '">Notes</label>' +
              '<textarea id="point-notes-' + i + '" data-point="' + i + '" data-field="notes" maxlength="400" rows="2" placeholder="Working notes only. No passwords or incident evidence.">' + escape(row.notes) + "</textarea></div>" +
          "</div>" +
        "</article>"
      );
    }).join("");
  }

  function formatWhen(iso) {
    const date = new Date(iso);
    if (Number.isNaN(date.getTime())) return iso;
    return date.toLocaleString("en-CA", { dateStyle: "medium", timeStyle: "short" });
  }

  function renderVersions() {
    const list = $("playbookVersionList");
    if (!versions.length) {
      list.innerHTML = '<p class="disclaimer">No saved versions yet. Use Save version to keep a timestamped snapshot.</p>';
      return;
    }
    list.innerHTML = '<ol class="playbook-version-list">' + versions.map((item) => {
      const title = item.label || "Untitled snapshot";
      return (
        '<li class="playbook-version">' +
          "<div><strong>" + escape(title) + "</strong><small>" + escape(formatWhen(item.savedAt)) + "</small></div>" +
          '<div class="playbook-version-actions">' +
            '<button class="btn outline small" type="button" data-view="' + escape(item.id) + '">View</button>' +
            '<button class="btn outline small" type="button" data-restore="' + escape(item.id) + '">Restore</button>' +
            '<button class="btn outline small" type="button" data-compare="' + escape(item.id) + '">Compare</button>' +
            '<button class="btn outline small" type="button" data-delete="' + escape(item.id) + '">Delete</button>' +
          "</div>" +
        "</li>"
      );
    }).join("") + "</ol>";
  }

  function snapshotCopy() {
    return normalizePlaybook(JSON.parse(JSON.stringify(playbook)));
  }

  function findVersion(id) {
    return versions.find((item) => item.id === id);
  }

  function pointDiff(before, after) {
    const changes = [];
    POINTS.forEach((title, i) => {
      const a = before.points[i];
      const b = after.points[i];
      const fields = [];
      if (a.status !== b.status) fields.push("Status: " + STATUS_LABEL[a.status] + " → " + STATUS_LABEL[b.status]);
      if (a.owner !== b.owner) fields.push("Owner: " + (a.owner || "—") + " → " + (b.owner || "—"));
      if (a.notes !== b.notes) fields.push("Notes updated");
      if (a.nextReview !== b.nextReview) fields.push("Next review: " + (a.nextReview || "—") + " → " + (b.nextReview || "—"));
      if (fields.length) changes.push({ n: i + 1, title, fields });
    });
    const meta = [];
    if (before.orgName !== after.orgName) meta.push("Organisation: " + (before.orgName || "—") + " → " + (after.orgName || "—"));
    if (before.incidentLead !== after.incidentLead) meta.push("Incident lead: " + (before.incidentLead || "—") + " → " + (after.incidentLead || "—"));
    if (before.incidentBackup !== after.incidentBackup) meta.push("Backup: " + (before.incidentBackup || "—") + " → " + (after.incidentBackup || "—"));
    return { meta, changes };
  }

  function showPanel(html) {
    const panel = $("playbookVersionPanel");
    panel.hidden = false;
    panel.innerHTML = html;
    panel.querySelector("[data-close-panel]")?.addEventListener("click", closePanel);
    panel.focus();
  }

  function closePanel() {
    const panel = $("playbookVersionPanel");
    panel.hidden = true;
    panel.innerHTML = "";
  }

  function viewVersion(id) {
    const item = findVersion(id);
    if (!item) return;
    const snap = item.snapshot;
    showPanel(
      '<div class="playbook-panel" tabindex="-1">' +
        '<div class="playbook-panel-head"><h4>View version</h4><button class="btn outline small" type="button" data-close-panel>Close</button></div>' +
        "<p><strong>" + escape(item.label || "Untitled snapshot") + "</strong> · " + escape(formatWhen(item.savedAt)) + "</p>" +
        "<p>Organisation: " + escape(snap.orgName || "—") + "<br>Incident lead: " + escape(snap.incidentLead || "—") + "<br>Backup: " + escape(snap.incidentBackup || "—") + "</p>" +
        "<ol>" + snap.points.map((row, i) => "<li><strong>" + escape(POINTS[i]) + "</strong> — " + escape(STATUS_LABEL[row.status]) + (row.owner ? " · " + escape(row.owner) : "") + (row.nextReview ? " · review " + escape(row.nextReview) : "") + (row.notes ? "<br>" + escape(row.notes) : "") + "</li>").join("") + "</ol>" +
      "</div>"
    );
  }

  function compareVersion(id) {
    const item = findVersion(id);
    if (!item) return;
    const diff = pointDiff(item.snapshot, playbook);
    const body = (!diff.meta.length && !diff.changes.length)
      ? "<p>No differences between this version and the current playbook.</p>"
      : (diff.meta.length ? "<ul>" + diff.meta.map((line) => "<li>" + escape(line) + "</li>").join("") + "</ul>" : "") +
        (diff.changes.length ? "<ol>" + diff.changes.map((row) => "<li><strong>" + row.n + ". " + escape(row.title) + "</strong><ul>" + row.fields.map((f) => "<li>" + escape(f) + "</li>").join("") + "</ul></li>").join("") + "</ol>" : "");
    showPanel(
      '<div class="playbook-panel" tabindex="-1">' +
        '<div class="playbook-panel-head"><h4>Compare with current playbook</h4><button class="btn outline small" type="button" data-close-panel>Close</button></div>' +
        "<p>Showing changes from <strong>" + escape(item.label || "Untitled snapshot") + "</strong> (" + escape(formatWhen(item.savedAt)) + ") to the current playbook.</p>" +
        body +
      "</div>"
    );
  }

  function restoreVersion(id) {
    const item = findVersion(id);
    if (!item) return;
    if (!confirm("Restore this version? The current playbook on this device will be replaced.")) return;
    playbook = normalizePlaybook(item.snapshot);
    persistPlaybook();
    fillMeta();
    renderPoints();
    renderProgress();
    closePanel();
    setStatus("playbookStatus", "Restored " + (item.label || "untitled snapshot") + ".");
  }

  function deleteVersion(id) {
    const item = findVersion(id);
    if (!item) return;
    if (!confirm("Delete this saved version from this device?")) return;
    versions = versions.filter((row) => row.id !== id);
    persistVersions();
    renderVersions();
    closePanel();
    setStatus("playbookStatus", "Version deleted.");
  }

  function downloadBlob(filename, mime, text) {
    const blob = new Blob([text], { type: mime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    a.rel = "noopener";
    document.body.append(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  function exportPlaybook() {
    const payload = {
      app: "BreachStance",
      kind: "23-point-playbook",
      version: 1,
      exportedAt: new Date().toISOString(),
      playbook: snapshotCopy(),
      versions
    };
    downloadBlob("breachstance-23-point-playbook.json", "application/json", JSON.stringify(payload, null, 2));
    setStatus("playbookStatus", "Playbook exported as JSON.");
  }

  function importPlaybook(file) {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result || ""));
        const incoming = parsed && parsed.playbook ? parsed.playbook : parsed;
        if (!incoming || typeof incoming !== "object") throw new Error("invalid");
        if (!confirm("Import this playbook? The current playbook on this device will be replaced.")) return;
        playbook = normalizePlaybook(incoming);
        if (Array.isArray(parsed.versions)) versions = normalizeVersions(parsed.versions);
        persistPlaybook();
        persistVersions();
        fillMeta();
        renderPoints();
        renderProgress();
        renderVersions();
        closePanel();
        setStatus("playbookStatus", "Playbook imported.");
      } catch (e) {
        setStatus("playbookStatus", "That file is not a valid BreachStance playbook JSON export.");
      }
    };
    reader.onerror = () => setStatus("playbookStatus", "Could not read that file.");
    reader.readAsText(file);
  }

  function printPlaybook() {
    const { done, pct } = completion();
    const box = $("playbookPrint");
    box.hidden = false;
    box.innerHTML =
      "<h1>BreachStance | My 23-Point Playbook</h1>" +
      "<p>Prepared " + escape(new Date().toLocaleString("en-CA")) + ". Working record only. Do not store passwords or incident evidence.</p>" +
      "<p><strong>Organisation:</strong> " + escape(playbook.orgName || "—") + "<br>" +
      "<strong>Incident lead:</strong> " + escape(playbook.incidentLead || "—") + "<br>" +
      "<strong>Backup:</strong> " + escape(playbook.incidentBackup || "—") + "<br>" +
      "<strong>Completion:</strong> " + pct + "% (" + done + " of 23 Done)</p>" +
      "<ol>" + playbook.points.map((row, i) =>
        "<li><strong>" + escape(POINTS[i]) + "</strong><br>Status: " + escape(STATUS_LABEL[row.status]) +
        " · Owner: " + escape(row.owner || "—") +
        " · Next review: " + escape(row.nextReview || "—") +
        (row.notes ? "<br>Notes: " + escape(row.notes) : "") + "</li>"
      ).join("") + "</ol>" +
      "<p>Data stays on this device. breachstance.com/#playbook</p>";
    document.body.classList.add("print-org-playbook-mode");
    window.print();
    document.body.classList.remove("print-org-playbook-mode");
    box.hidden = true;
  }

  function pad(n) {
    return String(n).padStart(2, "0");
  }

  function stampUtc(date) {
    return date.getUTCFullYear() + pad(date.getUTCMonth() + 1) + pad(date.getUTCDate()) + "T" + pad(date.getUTCHours()) + pad(date.getUTCMinutes()) + pad(date.getUTCSeconds()) + "Z";
  }

  function stampLocal(date) {
    return date.getFullYear() + pad(date.getMonth() + 1) + pad(date.getDate()) + "T" + pad(date.getHours()) + pad(date.getMinutes()) + "00";
  }

  function nextOccurrence(day, time) {
    const [hh, mm] = time.split(":").map(Number);
    const next = new Date();
    next.setSeconds(0, 0);
    next.setHours(hh, mm, 0, 0);
    const delta = (day - next.getDay() + 7) % 7;
    if (delta === 0 && next.getTime() <= Date.now()) next.setDate(next.getDate() + 7);
    else next.setDate(next.getDate() + delta);
    return next;
  }

  function foldIcs(line) {
    if (line.length <= 75) return line;
    const parts = [line.slice(0, 75)];
    let rest = line.slice(75);
    while (rest.length) {
      parts.push(" " + rest.slice(0, 74));
      rest = rest.slice(74);
    }
    return parts.join("\r\n");
  }

  function escapeIcs(text) {
    return String(text).replace(/\\/g, "\\\\").replace(/\n/g, "\\n").replace(/,/g, "\\,").replace(/;/g, "\\;");
  }

  function buildIcs() {
    const start = nextOccurrence(reminder.day, reminder.time);
    const end = new Date(start.getTime() + 30 * 60 * 1000);
    const description = "Weekly 23-point review. Open " + PLAYBOOK_URL;
    const lines = [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "PRODID:-//BreachStance//Weekly 23-Point Review//EN",
      "CALSCALE:GREGORIAN",
      "METHOD:PUBLISH",
      "BEGIN:VEVENT",
      "UID:breachstance-weekly-23-point-review@breachstance.com",
      "DTSTAMP:" + stampUtc(new Date()),
      "DTSTART:" + stampLocal(start),
      "DTEND:" + stampLocal(end),
      "RRULE:FREQ=WEEKLY",
      "SUMMARY:" + escapeIcs(EVENT_TITLE),
      "DESCRIPTION:" + escapeIcs(description),
      "URL:" + PLAYBOOK_URL,
      "END:VEVENT",
      "END:VCALENDAR"
    ];
    return lines.map(foldIcs).join("\r\n") + "\r\n";
  }

  function googleUrl() {
    const start = nextOccurrence(reminder.day, reminder.time);
    const end = new Date(start.getTime() + 30 * 60 * 1000);
    const params = new URLSearchParams({
      action: "TEMPLATE",
      text: EVENT_TITLE,
      dates: stampLocal(start) + "/" + stampLocal(end),
      details: "Review your organisation 23-point playbook: " + PLAYBOOK_URL,
      recur: "RRULE:FREQ=WEEKLY"
    });
    return "https://calendar.google.com/calendar/render?" + params.toString();
  }

  function stampIsoLocal(date) {
    return date.getFullYear() + "-" + pad(date.getMonth() + 1) + "-" + pad(date.getDate()) + "T" + pad(date.getHours()) + ":" + pad(date.getMinutes()) + ":00";
  }

  function outlookUrl() {
    const start = nextOccurrence(reminder.day, reminder.time);
    const end = new Date(start.getTime() + 30 * 60 * 1000);
    const params = new URLSearchParams({
      path: "/calendar/action/compose",
      rru: "addevent",
      subject: EVENT_TITLE,
      startdt: stampIsoLocal(start),
      enddt: stampIsoLocal(end),
      body: "Repeats weekly. Review your organisation 23-point playbook: " + PLAYBOOK_URL
    });
    return "https://outlook.live.com/calendar/0/deeplink/compose?" + params.toString();
  }

  function renderReminder() {
    $("reminderDay").value = String(reminder.day);
    $("reminderTime").value = reminder.time;
    $("reminderPreview").textContent = "Weekly on " + DAYS[reminder.day] + " at " + reminder.time + ". Event title: " + EVENT_TITLE + ".";
    $("reminderGoogle").href = googleUrl();
    $("reminderOutlook").href = outlookUrl();
  }

  function scheduleSave() {
    clearTimeout(saveTimer);
    saveTimer = setTimeout(() => {
      if (persistPlaybook()) setStatus("playbookStatus", "Saved on this device.");
    }, 250);
  }

  function bind() {
    ["playbookOrg", "playbookLead", "playbookBackup"].forEach((id) => {
      $(id).addEventListener("input", () => {
        playbook.orgName = clip($("playbookOrg").value, 80);
        playbook.incidentLead = clip($("playbookLead").value, 80);
        playbook.incidentBackup = clip($("playbookBackup").value, 80);
        scheduleSave();
      });
    });

    $("playbookPoints").addEventListener("input", onPointChange);
    $("playbookPoints").addEventListener("change", onPointChange);

    $("playbookSaveVersion").addEventListener("click", () => {
      $("playbookVersionSave").hidden = false;
      $("playbookVersionLabel").focus();
    });
    $("playbookCancelVersion").addEventListener("click", () => {
      $("playbookVersionSave").hidden = true;
      $("playbookVersionLabel").value = "";
    });
    $("playbookConfirmVersion").addEventListener("click", () => {
      persistPlaybook();
      versions.unshift({
        id: "v-" + Date.now() + "-" + Math.random().toString(16).slice(2),
        savedAt: new Date().toISOString(),
        label: clip($("playbookVersionLabel").value.trim(), 60),
        snapshot: snapshotCopy()
      });
      versions = versions.slice(0, MAX_VERSIONS);
      persistVersions();
      renderVersions();
      $("playbookVersionSave").hidden = true;
      $("playbookVersionLabel").value = "";
      setStatus("playbookStatus", "Version saved.");
    });

    $("playbookExport").addEventListener("click", exportPlaybook);
    $("playbookImportBtn").addEventListener("click", () => $("playbookImport").click());
    $("playbookImport").addEventListener("change", (e) => {
      importPlaybook(e.target.files && e.target.files[0]);
      e.target.value = "";
    });
    $("playbookPrint").addEventListener("click", printPlaybook);

    $("playbookVersionList").addEventListener("click", (e) => {
      const btn = e.target.closest("button");
      if (!btn) return;
      if (btn.dataset.view) viewVersion(btn.dataset.view);
      if (btn.dataset.restore) restoreVersion(btn.dataset.restore);
      if (btn.dataset.compare) compareVersion(btn.dataset.compare);
      if (btn.dataset.delete) deleteVersion(btn.dataset.delete);
    });

    $("reminderDay").addEventListener("change", () => {
      reminder.day = Number($("reminderDay").value);
      persistReminder();
      renderReminder();
    });
    $("reminderTime").addEventListener("input", () => {
      reminder.time = /^\d{2}:\d{2}$/.test($("reminderTime").value) ? $("reminderTime").value : reminder.time;
      persistReminder();
      renderReminder();
    });
    $("reminderDownload").addEventListener("click", () => {
      downloadBlob("breachstance-weekly-23-point-review.ics", "text/calendar;charset=utf-8", buildIcs());
      setStatus("reminderStatus", "Calendar file downloaded. Open it to add the weekly review.");
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !$("playbookVersionPanel").hidden) closePanel();
    });
  }

  function onPointChange(e) {
    const field = e.target.dataset.field;
    const index = Number(e.target.dataset.point);
    if (!field || Number.isNaN(index) || !playbook.points[index]) return;
    if (field === "status") playbook.points[index].status = normalizeStatus(e.target.value);
    if (field === "owner") playbook.points[index].owner = clip(e.target.value, 80);
    if (field === "notes") playbook.points[index].notes = clip(e.target.value, 400);
    if (field === "nextReview") playbook.points[index].nextReview = normalizeDate(e.target.value);
    const card = e.target.closest(".playbook-point");
    if (card && field === "status") {
      card.dataset.status = playbook.points[index].status;
      const chip = card.querySelector(".playbook-chip");
      if (chip) chip.textContent = STATUS_LABEL[playbook.points[index].status];
    }
    renderProgress();
    scheduleSave();
  }

  if (!$("playbookPoints")) return;
  fillMeta();
  renderPoints();
  renderProgress();
  renderVersions();
  renderReminder();
  bind();
})();
