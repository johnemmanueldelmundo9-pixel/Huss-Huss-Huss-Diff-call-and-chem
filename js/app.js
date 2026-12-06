(function () {
  window.FSH = window.FSH || {};

  // =========================================================================
  // STORAGE KEYS & STATE
  // =========================================================================
  var LS_SPRINTS = "fsh_sprints_v1";
  var LS_SCHEDULE = "fsh_schedule_v1";
  var LS_ERRORS = "fsh_errorlog_v1";
  var LS_SLEEP = "fsh_sleep_v1";

  var appState = {
    globalCover: false,
    examLocked: false,
    examReturnFn: null,
    sprintsDone: parseInt(localStorage.getItem(LS_SPRINTS) || "0", 10) || 0,
    scheduleData: loadJSON(LS_SCHEDULE, {}),
    errorLog: loadJSON(LS_ERRORS, []),
    sleepConfig: loadJSON(LS_SLEEP, { enabled: true, cutoff: "23:15", snoozeUntil: 0, dismissedDay: "" }),
    flagTargetQ: null,
    selectedTags: [],
    teachBlockId: null
  };

  function loadJSON(key, fallback) {
    try {
      var raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (e) {
      return fallback;
    }
  }

  function saveJSON(key, val) {
    try { localStorage.setItem(key, JSON.stringify(val)); } catch (e) {}
  }

  // =========================================================================
  // SAFE KATEX RENDERER + TOAST
  // =========================================================================
  function renderMath(el) {
    if (!el || typeof window.renderMathInElement !== "function") return;
    try {
      window.renderMathInElement(el, {
        delimiters: [
          { left: "$$", right: "$$", display: true },
          { left: "$", right: "$", display: false }
        ],
        throwOnError: false,
        strict: false
      });
    } catch (e) {
      // Graceful no-op fallback if malformed string
    }
  }

  var toastTimer = null;
  function toast(msg) {
    var el = document.getElementById("toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.remove("hidden");
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.classList.add("hidden"); }, 2600);
  }

  // =========================================================================
  // 35/5 FOCUS / DIFFUSE SPRINT TIMER + WEB AUDIO CHIME
  // =========================================================================
  var FOCUS_SEC = 35 * 60;
  var DIFFUSE_SEC = 5 * 60;
  var timer = {
    mode: "focus", // focus | diffuse
    running: false,
    remaining: FOCUS_SEC,
    handle: null
  };

  function playChime(isBreak) {
    try {
      var AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      var ctx = new AudioCtx();
      var freqs = isBreak ? [523.25, 659.25, 783.99] : [659.25, 880.0];
      freqs.forEach(function (f, i) {
        var osc = ctx.createOscillator();
        var gain = ctx.createGain();
        osc.type = "sine";
        osc.frequency.value = f;
        gain.gain.setValueAtTime(0.08, ctx.currentTime + i * 0.16);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + i * 0.16 + 0.45);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(ctx.currentTime + i * 0.16);
        osc.stop(ctx.currentTime + i * 0.16 + 0.48);
      });
    } catch (e) {}
  }

  function fmtMMSS(sec) {
    var m = Math.floor(sec / 60);
    var s = sec % 60;
    return String(m).padStart(2, "0") + ":" + String(s).padStart(2, "0");
  }

  function syncTimerUI() {
    var widget = document.getElementById("timer-widget");
    var badge = document.getElementById("timer-mode-badge");
    var disp = document.getElementById("timer-display");
    var bar = document.getElementById("timer-progress-bar");
    var startBtn = document.getElementById("btn-start-sprint");
    var switchBtn = document.getElementById("btn-switch-mode");
    var modalClock = document.getElementById("diffuse-modal-clock");
    var countEl = document.getElementById("sprint-count-num");

    var total = timer.mode === "focus" ? FOCUS_SEC : DIFFUSE_SEC;
    var pct = ((total - timer.remaining) / total) * 100;

    widget.setAttribute("data-mode", timer.mode);
    widget.classList.toggle("running", timer.running);
    badge.textContent = timer.mode === "focus" ? "FOCUS 35m" : "DIFFUSE 5m";
    disp.textContent = fmtMMSS(timer.remaining);
    bar.style.width = Math.max(0, Math.min(100, pct)).toFixed(1) + "%";
    if (modalClock) modalClock.textContent = fmtMMSS(timer.remaining);
    if (countEl) countEl.textContent = appState.sprintsDone;

    if (timer.running) {
      startBtn.textContent = "Pause";
    } else if (timer.mode === "focus") {
      startBtn.textContent = timer.remaining < FOCUS_SEC ? "Resume Sprint" : "Start 1 Sprint";
    } else {
      startBtn.textContent = "Start 5m Break";
    }
    switchBtn.textContent = timer.mode === "focus" ? "5m Break" : "35m Focus";
  }

  function startTimer() {
    if (timer.running) return;
    timer.running = true;
    timer.handle = setInterval(function () {
      if (timer.remaining > 0) {
        timer.remaining--;
        syncTimerUI();
      } else {
        clearInterval(timer.handle);
        timer.handle = null;
        timer.running = false;
        if (timer.mode === "focus") {
          appState.sprintsDone++;
          localStorage.setItem(LS_SPRINTS, String(appState.sprintsDone));
          playChime(true);
          timer.mode = "diffuse";
          timer.remaining = DIFFUSE_SEC;
          prepareDiffuseTeachPrompt();
          document.getElementById("diffuse-modal").classList.remove("hidden");
          startTimer();
          toast("35-min sprint complete! Do your 1-Min Teach It, then take 5m Diffuse Mode.");
        } else {
          playChime(false);
          timer.mode = "focus";
          timer.remaining = FOCUS_SEC;
          document.getElementById("diffuse-modal").classList.add("hidden");
          syncTimerUI();
          toast("Diffuse break finished! Ready for your next 1 Sprint.");
        }
      }
    }, 1000);
    syncTimerUI();
  }

  function pauseTimer() {
    timer.running = false;
    if (timer.handle) { clearInterval(timer.handle); timer.handle = null; }
    syncTimerUI();
  }

  function initTimerControls() {
    document.getElementById("btn-start-sprint").addEventListener("click", function () {
      if (timer.running) pauseTimer();
      else startTimer();
    });
    document.getElementById("btn-reset-timer").addEventListener("click", function () {
      pauseTimer();
      timer.remaining = timer.mode === "focus" ? FOCUS_SEC : DIFFUSE_SEC;
      syncTimerUI();
    });
    document.getElementById("btn-switch-mode").addEventListener("click", function () {
      pauseTimer();
      timer.mode = timer.mode === "focus" ? "diffuse" : "focus";
      timer.remaining = timer.mode === "focus" ? FOCUS_SEC : DIFFUSE_SEC;
      if (timer.mode === "diffuse") {
        prepareDiffuseTeachPrompt();
        document.getElementById("diffuse-modal").classList.remove("hidden");
      }
      syncTimerUI();
    });
    document.getElementById("btn-diffuse-dismiss").addEventListener("click", function () {
      document.getElementById("diffuse-modal").classList.add("hidden");
    });
    document.getElementById("btn-diffuse-skip").addEventListener("click", function () {
      document.getElementById("diffuse-modal").classList.add("hidden");
      pauseTimer();
      timer.mode = "focus";
      timer.remaining = FOCUS_SEC;
      startTimer();
    });
    syncTimerUI();
  }

  // =========================================================================
  // COVER & RECALL MANAGER
  // =========================================================================
  function initCoverAndRecall() {
    var btn = document.getElementById("btn-global-cover");
    var lbl = document.getElementById("global-cover-state");

    btn.addEventListener("click", function () {
      appState.globalCover = !appState.globalCover;
      btn.setAttribute("aria-pressed", String(appState.globalCover));
      lbl.textContent = appState.globalCover ? "ON" : "OFF";
      document.body.classList.toggle("cover-active", appState.globalCover);
      if (appState.globalCover) {
        document.querySelectorAll(".recall-cell.revealed").forEach(function (c) { c.classList.remove("revealed"); });
        toast("Cover & Recall ON — click any blurred formula to check yourself!");
      }
    });

    // Delegate click & Enter/Space on any .recall-cell
    document.addEventListener("click", function (e) {
      var cell = e.target.closest(".recall-cell");
      if (!cell) return;
      if (!document.body.classList.contains("cover-active") && !cell.closest(".cover-active")) return;
      cell.classList.toggle("revealed");
    });

    document.addEventListener("keydown", function (e) {
      if (e.key !== "Enter" && e.key !== " ") return;
      var cell = e.target.closest && e.target.closest(".recall-cell");
      if (!cell) return;
      if (!document.body.classList.contains("cover-active") && !cell.closest(".cover-active")) return;
      e.preventDefault();
      cell.classList.toggle("revealed");
    });
  }

  // =========================================================================
  // RENDER CHEAT SHEETS (DiffCal & Chem)
  // =========================================================================
  function renderSheetsList(container, sections) {
    container.innerHTML = sections.map(function (sec) {
      var cardsHtml = sec.cards.map(function (c, cIdx) {
        var cardId = sec.id + "-c" + cIdx;
        var rowsHtml = c.rows.map(function (r) {
          return "<tr>" + r.map(function (cell) { return "<td>" + cell + "</td>"; }).join("") + "</tr>";
        }).join("");

        var inner =
          '<div class="card" id="' + cardId + '">' +
          '  <div class="card-header">' +
          '    <h3 class="card-title">' + c.title + '</h3>' +
          '    <div style="display:flex;gap:6px;">' +
          '      <button class="btn btn-xs btn-outline" data-card-cover="' + cardId + '">Cover &amp; Recall Card</button>' +
          '      <button class="btn btn-xs btn-ghost" data-card-recover="' + cardId + '">Re-Cover</button>' +
          '    </div>' +
          '  </div>' +
          '  <div class="table-wrap"><table class="study-table"><thead><tr>' +
          c.headers.map(function (h) { return "<th>" + h + "</th>"; }).join("") +
          '  </tr></thead><tbody>' + rowsHtml + '</tbody></table></div>' +
          (c.trap ? '<div class="trap-box">' + c.trap + '</div>' : '') +
          '</div>';

        if (sec.collapsible) {
          return '<details class="compact-details"><summary><span>' + c.title + '</span><span class="badge badge-muted">Quick Scan</span></summary><div class="compact-details-body" style="padding-top:12px;">' + inner + '</div></details>';
        }
        return inner;
      }).join("");

      var fgGridHtml = "";
      if (sec.includeFunctionalGroupsGrid && window.FSH.FUNCTIONAL_GROUPS) {
        fgGridHtml =
          '<div class="card" id="fg-grid-card">' +
          '  <div class="card-header">' +
          '    <div><h3 class="card-title">Complete Functional Groups Visual Grid (All 11 Groups)</h3><p class="card-sub">Toggle Cover &amp; Recall to test recognizing each group strictly from its SVG structure!</p></div>' +
          '    <div style="display:flex;gap:6px;">' +
          '      <button class="btn btn-xs btn-outline" data-card-cover="fg-grid-card">Cover &amp; Recall Grid</button>' +
          '      <button class="btn btn-xs btn-ghost" data-card-recover="fg-grid-card">Re-Cover</button>' +
          '    </div>' +
          '  </div>' +
          '  <div class="grid-auto">' +
          window.FSH.FUNCTIONAL_GROUPS.map(function (fg) {
            return (
              '<div class="fg-card">' +
              '  <div class="fg-svg">' + fg.svg + '</div>' +
              '  <div class="recall-cell" tabindex="0"><div class="recall-inner">' +
              '    <div style="display:flex;justify-content:space-between;align-items:center;"><strong>' + fg.name + '</strong><span class="badge badge-muted">' + fg.formula + '</span></div>' +
              '    <div style="font-size:12px;color:var(--cyan);margin-top:3px;">Suffix: ' + fg.suffix + '</div>' +
              '    <div style="font-size:12px;color:var(--text-2);margin-top:2px;">' + fg.polarity + '</div>' +
              '    <div style="font-size:12px;color:var(--text-1);margin-top:2px;">Ex: ' + fg.example + '</div>' +
              '  </div></div>' +
              '</div>'
            );
          }).join("") +
          '  </div>' +
          '</div>';
      }

      return (
        '<div class="tier-section">' +
        '  <div class="tier-banner ' + sec.tier + '">' +
        '    <div><span class="badge badge-muted">' + sec.badge + '</span><h2 style="margin-top:4px;">' + sec.title + '</h2><p>' + sec.subtitle + '</p></div>' +
        '  </div>' +
        cardsHtml + fgGridHtml +
        '</div>'
      );
    }).join("");

    // Per-card Cover & Recall buttons
    container.querySelectorAll("[data-card-cover]").forEach(function (b) {
      b.addEventListener("click", function () {
        var card = document.getElementById(b.getAttribute("data-card-cover"));
        if (!card) return;
        var active = card.classList.toggle("cover-active");
        b.textContent = active ? "Cover ON ✓" : "Cover & Recall Card";
        if (active) card.querySelectorAll(".recall-cell").forEach(function (c) { c.classList.remove("revealed"); });
      });
    });

    container.querySelectorAll("[data-card-recover]").forEach(function (b) {
      b.addEventListener("click", function () {
        var card = document.getElementById(b.getAttribute("data-card-recover"));
        if (!card) return;
        card.classList.add("cover-active");
        card.querySelectorAll(".recall-cell").forEach(function (c) { c.classList.remove("revealed"); });
      });
    });

    renderMath(container);
  }

  // =========================================================================
  // LIVE ERROR LOG + FLAG MODAL
  // =========================================================================
  function updateErrorCountPill() {
    var activeCount = appState.errorLog.filter(function (e) { return !e.resolved; }).length;
    var pill = document.getElementById("nav-error-count");
    if (pill) {
      pill.textContent = activeCount;
      pill.classList.toggle("has-errors", activeCount > 0);
    }
  }

  function openFlagModal(q) {
    appState.flagTargetQ = q;
    appState.selectedTags = q.defaultTrap ? [q.defaultTrap] : [];
    var modal = document.getElementById("flag-modal");
    var preview = document.getElementById("flag-question-preview");
    var tagGrid = document.getElementById("flag-tag-grid");
    var customInput = document.getElementById("flag-custom-tag");
    var noteInput = document.getElementById("flag-note");

    preview.innerHTML = '<span class="badge ' + (q.course === "diffcal" ? 'badge-cyan' : 'badge-emerald') + '">' + q.module + '</span><div style="margin-top:6px;">' + q.prompt + '</div>';
    customInput.value = "";
    noteInput.value = "";

    function renderTags() {
      tagGrid.innerHTML = window.FSH.TRAP_TAGS.map(function (t) {
        var sel = appState.selectedTags.indexOf(t) !== -1;
        return '<button type="button" class="tag-toggle' + (sel ? ' selected' : '') + '" data-tag="' + t.replace(/"/g, "&quot;") + '">' + t + '</button>';
      }).join("");
      tagGrid.querySelectorAll(".tag-toggle").forEach(function (btn) {
        btn.addEventListener("click", function () {
          var tag = btn.getAttribute("data-tag");
          var idx = appState.selectedTags.indexOf(tag);
          if (idx === -1) appState.selectedTags.push(tag);
          else appState.selectedTags.splice(idx, 1);
          renderTags();
        });
      });
    }

    renderTags();
    modal.classList.remove("hidden");
    renderMath(preview);
  }

  function initFlagModal() {
    var modal = document.getElementById("flag-modal");
    function close() { modal.classList.add("hidden"); appState.flagTargetQ = null; }
    document.getElementById("btn-flag-close").addEventListener("click", close);
    document.getElementById("btn-flag-cancel").addEventListener("click", close);
    document.getElementById("btn-flag-save").addEventListener("click", function () {
      var q = appState.flagTargetQ;
      if (!q) return;
      var custom = document.getElementById("flag-custom-tag").value.trim();
      var note = document.getElementById("flag-note").value.trim();
      var tags = appState.selectedTags.slice();
      if (custom && tags.indexOf(custom) === -1) tags.push(custom);
      if (!tags.length) tags.push("General Review");

      var existing = appState.errorLog.find(function (e) { return e.questionId === q.id; });
      if (existing) {
        existing.misses = (existing.misses || 1) + 1;
        existing.resolved = false;
        tags.forEach(function (t) { if (existing.tags.indexOf(t) === -1) existing.tags.push(t); });
        if (note) existing.note = note;
        existing.updatedAt = new Date().toISOString();
      } else {
        appState.errorLog.unshift({
          id: "err-" + Date.now(),
          questionId: q.id,
          course: q.course,
          module: q.module,
          tags: tags,
          note: note,
          misses: 1,
          resolved: false,
          updatedAt: new Date().toISOString()
        });
      }

      saveJSON(LS_ERRORS, appState.errorLog);
      updateErrorCountPill();
      renderErrorLogView();
      close();
      toast("Saved to Live Error Log (" + tags[0] + ")");
    });
  }

  var errorFilter = "active"; // active | resolved | all | diffcal | chem
  var errorRedrillActive = false;

  function renderErrorLogView() {
    var root = document.getElementById("errorlog-root");
    if (!root) return;
    updateErrorCountPill();

    if (errorRedrillActive) {
      var activeEntries = appState.errorLog.filter(function (e) { return !e.resolved; });
      window.FSH.mountErrorRedrill(
        root,
        activeEntries,
        function (entryId) {
          var item = appState.errorLog.find(function (e) { return e.id === entryId; });
          if (item) { item.resolved = true; saveJSON(LS_ERRORS, appState.errorLog); updateErrorCountPill(); }
        },
        function () { errorRedrillActive = false; renderErrorLogView(); }
      );
      return;
    }

    var activeCount = appState.errorLog.filter(function (e) { return !e.resolved; }).length;
    var resolvedCount = appState.errorLog.length - activeCount;

    // Trap analytics
    var tagCounts = {};
    appState.errorLog.forEach(function (e) {
      if (e.resolved) return;
      e.tags.forEach(function (t) { tagCounts[t] = (tagCounts[t] || 0) + (e.misses || 1); });
    });
    var sortedTags = Object.entries(tagCounts).sort(function (a, b) { return b[1] - a[1]; }).slice(0, 6);
    var maxTag = sortedTags.length ? sortedTags[0][1] : 1;

    var analyticsHtml = sortedTags.length
      ? sortedTags.map(function (pair) {
          var w = Math.round((pair[1] / maxTag) * 100);
          return '<div class="bar-row"><span>' + pair[0] + '</span><div class="bar-track"><div class="bar-fill" style="width:' + w + '%;"></div></div><strong>' + pair[1] + 'x</strong></div>';
        }).join("")
      : '<p class="card-sub">No active mistakes logged yet! Whenever you get trapped in a drill or mock exam, tag it here to build your Wednesday Weak-Spot Surgery deck.</p>';

    var filtered = appState.errorLog.filter(function (e) {
      if (errorFilter === "active") return !e.resolved;
      if (errorFilter === "resolved") return e.resolved;
      if (errorFilter === "diffcal") return e.course === "diffcal";
      if (errorFilter === "chem") return e.course === "chem";
      return true;
    });

    var listHtml = filtered.length
      ? filtered.map(function (e) {
          var q = window.FSH.getQuestionById(e.questionId);
          var promptHtml = q ? q.prompt : "<em>Question ID: " + e.questionId + "</em>";
          return (
            '<div class="error-item' + (e.resolved ? ' resolved' : '') + '">' +
            '  <div class="card-header" style="margin-bottom:8px;">' +
            '    <div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center;">' +
            '      <span class="badge ' + (e.course === "diffcal" ? 'badge-cyan' : 'badge-emerald') + '">' + e.module + '</span>' +
            '      <span class="badge badge-muted">Missed ' + (e.misses || 1) + '×</span>' +
            e.tags.map(function (t) { return '<span class="badge badge-red">' + t + '</span>'; }).join("") +
            '    </div>' +
            '    <div style="display:flex;gap:6px;">' +
            '      <button class="btn btn-xs ' + (e.resolved ? 'btn-outline' : 'btn-emerald') + '" data-toggle-res="' + e.id + '">' + (e.resolved ? 'Re-Open' : '✓ Mark Resolved') + '</button>' +
            '      <button class="btn btn-xs btn-ghost" data-del-err="' + e.id + '">Remove</button>' +
            '    </div>' +
            '  </div>' +
            '  <div style="font-size:14px;">' + promptHtml + '</div>' +
            (e.note ? '<div style="margin-top:8px;font-size:13px;color:var(--amber);"><strong>Post-Mortem Note:</strong> ' + e.note + '</div>' : '') +
            '</div>'
          );
        }).join("")
      : '<div class="card" style="text-align:center;color:var(--text-2);padding:26px;">Zero items in this Error Log view.</div>';

    root.innerHTML =
      '<div class="card">' +
      '  <div class="card-header">' +
      '    <div><span class="badge badge-red">PERSISTENT LOCALSTORAGE · WEAK-SPOT SURGERY</span><h2 class="card-title" style="margin-top:5px;">Live Error Log &amp; Trap Analytics</h2><p class="card-sub">Active mistakes: <strong>' + activeCount + '</strong> &nbsp;·&nbsp; Resolved: <strong style="color:var(--emerald);">' + resolvedCount + '</strong></p></div>' +
      '    <div style="display:flex;gap:8px;flex-wrap:wrap;">' +
      '      <button class="btn btn-danger" id="btn-redrill-errors"' + (activeCount === 0 ? ' disabled' : '') + '>Re-Drill Error Log (' + activeCount + ')</button>' +
      '      <button class="btn btn-outline btn-sm" id="btn-export-err">Export JSON</button>' +
      '    </div>' +
      '  </div>' +
      '  <h3 style="font-size:13.5px;margin:10px 0 8px;color:var(--text-2);text-transform:uppercase;letter-spacing:0.05em;">Top Recurring Exam Traps</h3>' +
      analyticsHtml +
      '</div>' +
      '<div class="filter-bar">' +
      '  <button class="filter-pill' + (errorFilter === "active" ? ' active' : '') + '" data-ef="active">Active (' + activeCount + ')</button>' +
      '  <button class="filter-pill' + (errorFilter === "resolved" ? ' active' : '') + '" data-ef="resolved">Resolved (' + resolvedCount + ')</button>' +
      '  <button class="filter-pill' + (errorFilter === "diffcal" ? ' active' : '') + '" data-ef="diffcal">DiffCal</button>' +
      '  <button class="filter-pill' + (errorFilter === "chem" ? ' active' : '') + '" data-ef="chem">Chem</button>' +
      '  <button class="filter-pill' + (errorFilter === "all" ? ' active' : '') + '" data-ef="all">All (' + appState.errorLog.length + ')</button>' +
      '</div>' +
      listHtml;

    var redrillBtn = root.querySelector("#btn-redrill-errors");
    if (redrillBtn) redrillBtn.addEventListener("click", function () { errorRedrillActive = true; renderErrorLogView(); });

    root.querySelector("#btn-export-err").addEventListener("click", function () {
      var blob = new Blob([JSON.stringify(appState.errorLog, null, 2)], { type: "application/json" });
      var url = URL.createObjectURL(blob);
      var a = document.createElement("a");
      a.href = url; a.download = "finals-sprint-error-log.json"; a.click();
      URL.revokeObjectURL(url);
    });

    root.querySelectorAll("[data-ef]").forEach(function (b) {
      b.addEventListener("click", function () { errorFilter = b.getAttribute("data-ef"); renderErrorLogView(); });
    });

    root.querySelectorAll("[data-toggle-res]").forEach(function (b) {
      b.addEventListener("click", function () {
        var id = b.getAttribute("data-toggle-res");
        var item = appState.errorLog.find(function (e) { return e.id === id; });
        if (item) { item.resolved = !item.resolved; saveJSON(LS_ERRORS, appState.errorLog); renderErrorLogView(); }
      });
    });

    root.querySelectorAll("[data-del-err]").forEach(function (b) {
      b.addEventListener("click", function () {
        var id = b.getAttribute("data-del-err");
        appState.errorLog = appState.errorLog.filter(function (e) { return e.id !== id; });
        saveJSON(LS_ERRORS, appState.errorLog);
        renderErrorLogView();
      });
    });

    renderMath(root);
  }

  // =========================================================================
  // BUILT-IN SCHEDULE TRACKER (SUN → WED WINDOWS)
  // =========================================================================
  function getBlockState(blockId) {
    return appState.scheduleData[blockId] || { status: "pending", checkedTasks: [], note: "" };
  }

  function updateScheduleHeaderPill() {
    var avail = window.FSH.SCHEDULE_BLOCKS.filter(function (b) { return b.available; });
    var doneCount = avail.filter(function (b) { return getBlockState(b.id).status === "done"; }).length;
    var navPill = document.getElementById("nav-sched-progress");
    if (navPill) navPill.textContent = doneCount + "/" + avail.length;

    var current = avail.find(function (b) { return getBlockState(b.id).status === "in_progress"; })
      || avail.find(function (b) { return getBlockState(b.id).status !== "done"; })
      || avail[avail.length - 1];

    var topSub = document.getElementById("current-block-pill");
    if (topSub && current) {
      topSub.textContent = doneCount === avail.length
        ? "All 7 sprint blocks complete — Ready for Thursday Finals!"
        : "Next: " + current.day + " (" + current.window + ")";
    }
  }

  function renderScheduleView() {
    var root = document.getElementById("schedule-root");
    if (!root) return;
    updateScheduleHeaderPill();

    var avail = window.FSH.SCHEDULE_BLOCKS.filter(function (b) { return b.available; });
    var doneCount = avail.filter(function (b) { return getBlockState(b.id).status === "done"; }).length;
    var pct = Math.round((doneCount / avail.length) * 100);

    var blocksHtml = window.FSH.SCHEDULE_BLOCKS.map(function (b) {
      var st = getBlockState(b.id);
      if (!b.available) {
        return (
          '<div class="sched-card unavailable">' +
          '  <div><div class="sched-day">' + b.day + '</div><div class="sched-time" style="color:var(--text-2);">' + b.window + '</div></div>' +
          '  <div><span class="badge badge-muted">UNAVAILABLE WINDOW</span><div style="font-weight:700;margin-top:4px;color:var(--text-2);">' + b.title + '</div><div style="font-size:12.5px;color:var(--text-2);">' + b.tasks[0] + '</div></div>' +
          '  <div><span class="badge badge-muted">Blocked</span></div>' +
          '</div>'
        );
      }

      var statusBadge = st.status === "done"
        ? '<span class="badge badge-emerald">DONE ✓</span>'
        : st.status === "in_progress"
          ? '<span class="badge badge-cyan">IN PROGRESS</span>'
          : '<span class="badge badge-muted">NOT STARTED</span>';

      var taskList = b.tasks.map(function (t, idx) {
        var checked = (st.checkedTasks || []).indexOf(idx) !== -1;
        return '<label class="rubric-item" style="margin:4px 0;"><input type="checkbox" data-sched-task="' + b.id + '" data-tidx="' + idx + '"' + (checked ? ' checked' : '') + ' /> <span style="' + (checked ? 'text-decoration:line-through;color:var(--text-2);' : '') + '">' + t + '</span></label>';
      }).join("");

      var links = b.quickLinks.map(function (lk) {
        return '<button class="btn btn-xs btn-outline" data-jump-tab="' + lk.tab + '" data-jump-sub="' + (lk.sub || "") + '">' + lk.label + ' &rarr;</button>';
      }).join("");

      return (
        '<div class="sched-card ' + st.status + '">' +
        '  <div>' +
        '    <div class="sched-day">' + b.day + '</div>' +
        '    <div class="sched-time">' + b.window + '</div>' +
        '    <div style="font-size:12px;color:var(--text-2);margin-top:2px;">' + b.duration + '</div>' +
        '  </div>' +
        '  <div>' +
        '    <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin-bottom:6px;">' + statusBadge + '<strong>' + b.title + '</strong>' + (st.taught ? '<span class="badge badge-cyan">1-Min Taught ✓</span>' : '') + '</div>' +
        taskList +
        (b.teachPrompt ? '<div class="teach-inline-card"><strong style="color:var(--cyan);">1-Min Teach It (End of Block):</strong> ' + b.teachPrompt + '</div>' : '') +
        '    <div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:8px;">' + links + '</div>' +
        '    <input class="sched-note" data-sched-note="' + b.id + '" placeholder="Quick block note or plain-English takeaway (saved automatically)..." value="' + (st.note || "").replace(/"/g, "&quot;") + '" />' +
        '  </div>' +
        '  <div style="display:flex;flex-direction:column;gap:6px;">' +
        '    <button class="btn btn-sm ' + (st.status === "in_progress" ? 'btn-primary' : 'btn-outline') + '" data-set-status="' + b.id + '" data-val="in_progress">Start Block</button>' +
        '    <button class="btn btn-sm btn-outline" data-open-teach="' + b.id + '">1-Min Teach It</button>' +
        '    <button class="btn btn-sm ' + (st.status === "done" ? 'btn-emerald' : 'btn-outline') + '" data-set-status="' + b.id + '" data-val="' + (st.status === "done" ? "pending" : "done") + '">' + (st.status === "done" ? '✓ Completed' : 'Finish Block') + '</button>' +
        '  </div>' +
        '</div>'
      );
    }).join("");

    root.innerHTML =
      '<div class="card">' +
      '  <div class="card-header">' +
      '    <div><span class="badge badge-amber">SUNDAY &rarr; WEDNESDAY FINALS RUNWAY</span><h2 class="card-title" style="margin-top:5px;">Thursday Finals Sprint Schedule Tracker</h2><p class="card-sub">Pre-loaded with your exact available study windows &amp; unavailable blocks. Saved automatically in localStorage.</p></div>' +
      '    <div style="text-align:right;"><strong style="font-size:20px;color:var(--emerald);">' + pct + '%</strong><div style="font-size:12px;color:var(--text-2);">' + doneCount + ' of ' + avail.length + ' windows done</div></div>' +
      '  </div>' +
      '  <div class="bar-track" style="height:10px;"><div class="bar-fill" style="width:' + pct + '%;background:linear-gradient(90deg, var(--cyan), var(--emerald));"></div></div>' +
      '</div>' +
      blocksHtml;

    root.querySelectorAll("[data-set-status]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var id = btn.getAttribute("data-set-status");
        var val = btn.getAttribute("data-val");
        var cur = getBlockState(id);
        if (val === "done" && !cur.taught) {
          openTeachModal(id);
          return;
        }
        cur.status = val;
        appState.scheduleData[id] = cur;
        saveJSON(LS_SCHEDULE, appState.scheduleData);
        renderScheduleView();
      });
    });

    root.querySelectorAll("[data-open-teach]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        openTeachModal(btn.getAttribute("data-open-teach"));
      });
    });

    root.querySelectorAll("[data-sched-task]").forEach(function (chk) {
      chk.addEventListener("change", function () {
        var id = chk.getAttribute("data-sched-task");
        var tidx = parseInt(chk.getAttribute("data-tidx"), 10);
        var cur = getBlockState(id);
        var list = cur.checkedTasks || [];
        var pos = list.indexOf(tidx);
        if (chk.checked && pos === -1) list.push(tidx);
        else if (!chk.checked && pos !== -1) list.splice(pos, 1);
        cur.checkedTasks = list;
        if (list.length > 0 && cur.status === "pending") cur.status = "in_progress";
        appState.scheduleData[id] = cur;
        saveJSON(LS_SCHEDULE, appState.scheduleData);
        renderScheduleView();
      });
    });

    root.querySelectorAll("[data-sched-note]").forEach(function (inp) {
      inp.addEventListener("input", function () {
        var id = inp.getAttribute("data-sched-note");
        var cur = getBlockState(id);
        cur.note = inp.value;
        appState.scheduleData[id] = cur;
        saveJSON(LS_SCHEDULE, appState.scheduleData);
      });
    });

    root.querySelectorAll("[data-jump-tab]").forEach(function (b) {
      b.addEventListener("click", function () {
        navigate(b.getAttribute("data-jump-tab"), b.getAttribute("data-jump-sub") || null);
      });
    });
  }

  // =========================================================================
  // NAVIGATION & CLOSED-NOTES EXAM LOCK
  // =========================================================================
  function navigate(tab, sub) {
    // Enforce closed-notes lock if trying to view sheets or visualizers during active mock
    if (appState.examLocked && (sub === "calc-sheets" || sub === "calc-viz" || sub === "chem-sheets" || sub === "chem-viz")) {
      toast("Closed-Notes Mock Exam is active! Submit the exam to unlock cheat sheets.");
      return;
    }

    document.querySelectorAll(".nav-tab").forEach(function (t) {
      t.classList.toggle("active", t.getAttribute("data-tab") === tab);
    });
    document.querySelectorAll(".tab-panel").forEach(function (p) {
      p.classList.toggle("active", p.getAttribute("data-tab") === tab);
    });

    if (sub) {
      var subnav = document.querySelector('[data-subnav="' + tab + '"]');
      if (subnav) {
        subnav.querySelectorAll(".subtab").forEach(function (st) {
          st.classList.toggle("active", st.getAttribute("data-sub") === sub);
        });
      }
      var panel = document.getElementById("panel-" + tab);
      if (panel) {
        panel.querySelectorAll(".subpanel").forEach(function (sp) {
          sp.classList.toggle("active", sp.id === "sub-" + sub);
        });
      }
    }

    if (tab === "errorlog") renderErrorLogView();
    if (tab === "schedule") renderScheduleView();
  }

  function setExamLock(locked, title, returnFn, clockText) {
    appState.examLocked = locked;
    appState.examReturnFn = returnFn || null;
    var banner = document.getElementById("exam-lock-banner");
    var tEl = document.getElementById("exam-lock-title");
    var cEl = document.getElementById("exam-lock-clock");
    if (locked) {
      tEl.textContent = "Closed-Notes Active: " + title;
      cEl.textContent = clockText || "";
      banner.classList.remove("hidden");
    } else {
      banner.classList.add("hidden");
    }
  }

  function updateExamLockClock(txt) {
    var cEl = document.getElementById("exam-lock-clock");
    if (cEl) cEl.textContent = txt;
  }

  function initNavigation() {
    document.querySelectorAll(".nav-tab").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var tab = btn.getAttribute("data-tab");
        if (appState.examLocked && (tab === "diffcal" || tab === "chem")) {
          // Allow entering the tab only on its mock subtab if locked
          navigate(tab, tab === "diffcal" ? "calc-mock" : "chem-mock");
          return;
        }
        navigate(tab, null);
      });
    });

    document.querySelectorAll(".subnav-tabs").forEach(function (group) {
      var tab = group.getAttribute("data-subnav");
      group.querySelectorAll(".subtab").forEach(function (st) {
        st.addEventListener("click", function () {
          navigate(tab, st.getAttribute("data-sub"));
        });
      });
    });

    document.getElementById("btn-return-exam").addEventListener("click", function () {
      if (appState.examReturnFn) appState.examReturnFn();
    });
  }

  // =========================================================================
  // 1-MINUTE TEACH IT (FEYNMAN CHUNKING CHECK)
  // =========================================================================
  var teachTimer = { remaining: 60, handle: null };
  var diffTeachTimer = { remaining: 60, handle: null };

  function getActiveScheduleBlock() {
    var avail = window.FSH.SCHEDULE_BLOCKS.filter(function (b) { return b.available; });
    return avail.find(function (b) { return getBlockState(b.id).status === "in_progress"; })
      || avail.find(function (b) { return getBlockState(b.id).status !== "done"; })
      || avail[0];
  }

  function prepareDiffuseTeachPrompt() {
    var blk = getActiveScheduleBlock();
    var pEl = document.getElementById("diffuse-teach-prompt");
    var cEl = document.getElementById("diffuse-teach-clock");
    var chk = document.getElementById("chk-diffuse-taught");
    var btn = document.getElementById("btn-diffuse-teach-timer");
    if (diffTeachTimer.handle) { clearInterval(diffTeachTimer.handle); diffTeachTimer.handle = null; }
    diffTeachTimer.remaining = 60;
    if (cEl) cEl.textContent = "01:00";
    if (chk) chk.checked = false;
    if (btn) btn.textContent = "Start 60s Voice Check";
    if (pEl && blk && blk.teachPrompt) {
      pEl.textContent = blk.teachPrompt;
    }
  }

  function openTeachModal(blockId) {
    var blk = window.FSH.SCHEDULE_BLOCKS.find(function (b) { return b.id === blockId; });
    if (!blk) return;
    appState.teachBlockId = blockId;
    var cur = getBlockState(blockId);

    if (teachTimer.handle) { clearInterval(teachTimer.handle); teachTimer.handle = null; }
    teachTimer.remaining = 60;

    document.getElementById("teach-modal-block-label").textContent = blk.day + " (" + blk.window + ") — " + blk.title;
    document.getElementById("teach-modal-prompt").textContent = blk.teachPrompt || "Explain the core rule from this sprint out loud in plain words without peeking!";
    document.getElementById("teach-modal-clock").textContent = "01:00";
    document.getElementById("btn-teach-start").textContent = "Start 60s Countdown";
    document.getElementById("teach-modal-summary").value = cur.note || "";
    document.getElementById("chk-teach-verified").checked = !!cur.taught;
    document.getElementById("teach-modal").classList.remove("hidden");
  }

  function initTeachItControls() {
    // 1. Inside Diffuse Break Modal
    var diffBtn = document.getElementById("btn-diffuse-teach-timer");
    var diffClk = document.getElementById("diffuse-teach-clock");
    if (diffBtn) {
      diffBtn.addEventListener("click", function () {
        if (diffTeachTimer.handle) {
          clearInterval(diffTeachTimer.handle);
          diffTeachTimer.handle = null;
          diffBtn.textContent = "Resume 60s";
          return;
        }
        if (diffTeachTimer.remaining <= 0) diffTeachTimer.remaining = 60;
        diffBtn.textContent = "Pause 60s";
        diffTeachTimer.handle = setInterval(function () {
          if (diffTeachTimer.remaining > 0) {
            diffTeachTimer.remaining--;
            if (diffClk) diffClk.textContent = fmtMMSS(diffTeachTimer.remaining);
          } else {
            clearInterval(diffTeachTimer.handle);
            diffTeachTimer.handle = null;
            diffBtn.textContent = "Done! (Reset)";
            playChime(false);
            toast("60s Teach-It complete! Now step away for Diffuse Mode.");
          }
        }, 1000);
      });
    }

    // 2. Standalone Schedule Block Teach-It Modal
    var modal = document.getElementById("teach-modal");
    var startBtn = document.getElementById("btn-teach-start");
    var clk = document.getElementById("teach-modal-clock");

    function closeTeach() {
      if (teachTimer.handle) { clearInterval(teachTimer.handle); teachTimer.handle = null; }
      modal.classList.add("hidden");
      appState.teachBlockId = null;
    }

    document.getElementById("btn-teach-close").addEventListener("click", closeTeach);
    document.getElementById("btn-teach-cancel").addEventListener("click", closeTeach);
    document.getElementById("btn-teach-reset").addEventListener("click", function () {
      if (teachTimer.handle) { clearInterval(teachTimer.handle); teachTimer.handle = null; }
      teachTimer.remaining = 60;
      clk.textContent = "01:00";
      startBtn.textContent = "Start 60s Countdown";
    });

    startBtn.addEventListener("click", function () {
      if (teachTimer.handle) {
        clearInterval(teachTimer.handle);
        teachTimer.handle = null;
        startBtn.textContent = "Resume 60s";
        return;
      }
      if (teachTimer.remaining <= 0) teachTimer.remaining = 60;
      startBtn.textContent = "Pause 60s";
      teachTimer.handle = setInterval(function () {
        if (teachTimer.remaining > 0) {
          teachTimer.remaining--;
          clk.textContent = fmtMMSS(teachTimer.remaining);
        } else {
          clearInterval(teachTimer.handle);
          teachTimer.handle = null;
          startBtn.textContent = "Time's Up ✓";
          playChime(false);
          toast("60-second Teach-It finished! Lock in the block if you explained it cleanly.");
        }
      }, 1000);
    });

    document.getElementById("btn-teach-complete").addEventListener("click", function () {
      var id = appState.teachBlockId;
      if (!id) return;
      var cur = getBlockState(id);
      var noteVal = document.getElementById("teach-modal-summary").value.trim();
      if (noteVal) cur.note = noteVal;
      cur.taught = true;
      cur.status = "done";
      appState.scheduleData[id] = cur;
      saveJSON(LS_SCHEDULE, appState.scheduleData);
      closeTeach();
      renderScheduleView();
      toast("Chunk verified via 1-Min Teach It & sprint block marked Done!");
    });
  }

  // =========================================================================
  // GENTLE NIGHT WIND-DOWN / SLEEP REMINDER
  // =========================================================================
  function formatTime12h(hhmm) {
    var parts = (hhmm || "23:15").split(":");
    var h = parseInt(parts[0], 10);
    var m = parseInt(parts[1], 10) || 0;
    var ampm = h >= 12 ? "PM" : "AM";
    var h12 = h % 12 === 0 ? 12 : h % 12;
    return h12 + ":" + String(m).padStart(2, "0") + " " + ampm;
  }

  function todayKey() {
    var d = new Date();
    return d.getFullYear() + "-" + (d.getMonth() + 1) + "-" + d.getDate();
  }

  function isWindDownTime(cutoffStr) {
    var now = new Date();
    var nowMin = now.getHours() * 60 + now.getMinutes();
    var parts = (cutoffStr || "23:15").split(":");
    var cutMin = (parseInt(parts[0], 10) || 23) * 60 + (parseInt(parts[1], 10) || 15);
    var warnStart = cutMin - 15; // gentle warning 15 min before cut-off
    // Active from 15 min before cut-off until 4:00 AM
    return nowMin >= warnStart || nowMin < 240;
  }

  function checkNightWindDown(forcePreview) {
    var cfg = appState.sleepConfig;
    var pill = document.getElementById("sleep-cutoff-pill");
    var topBtn = document.getElementById("btn-sleep-guard");
    var banner = document.getElementById("night-banner");
    var titleEl = document.getElementById("night-banner-title");
    if (pill) pill.textContent = cfg.enabled ? formatTime12h(cfg.cutoff) : "Sleep OFF";

    if (forcePreview) {
      titleEl.textContent = "Night Wind-Down (" + formatTime12h(cfg.cutoff) + " Cut-Off) — Lock In Sleep Over Late Cramming";
      banner.classList.remove("hidden");
      if (topBtn) topBtn.classList.add("winddown-active");
      return;
    }

    if (!cfg.enabled || cfg.dismissedDay === todayKey() || Date.now() < (cfg.snoozeUntil || 0)) {
      banner.classList.add("hidden");
      if (topBtn) topBtn.classList.remove("winddown-active");
      return;
    }

    var active = isWindDownTime(cfg.cutoff);
    if (topBtn) topBtn.classList.toggle("winddown-active", active);
    if (active) {
      titleEl.textContent = "Night Wind-Down (" + formatTime12h(cfg.cutoff) + " Cut-Off) — Protect Sleep to Lock In Today's Chunks";
      banner.classList.remove("hidden");
    } else {
      banner.classList.add("hidden");
    }
  }

  function initSleepGuard() {
    var modal = document.getElementById("sleep-modal");
    var timeInp = document.getElementById("sleep-cutoff-input");
    var enChk = document.getElementById("sleep-enabled-chk");

    document.getElementById("btn-sleep-guard").addEventListener("click", function () {
      timeInp.value = appState.sleepConfig.cutoff || "23:15";
      enChk.checked = appState.sleepConfig.enabled !== false;
      modal.classList.remove("hidden");
    });

    document.getElementById("btn-sleep-close").addEventListener("click", function () { modal.classList.add("hidden"); });

    modal.querySelectorAll("[data-sleep-preset]").forEach(function (b) {
      b.addEventListener("click", function () { timeInp.value = b.getAttribute("data-sleep-preset"); });
    });

    document.getElementById("btn-sleep-save").addEventListener("click", function () {
      appState.sleepConfig.cutoff = timeInp.value || "23:15";
      appState.sleepConfig.enabled = enChk.checked;
      appState.sleepConfig.dismissedDay = "";
      appState.sleepConfig.snoozeUntil = 0;
      saveJSON(LS_SLEEP, appState.sleepConfig);
      modal.classList.add("hidden");
      checkNightWindDown(false);
      toast("Night Sleep Guard saved (" + formatTime12h(appState.sleepConfig.cutoff) + ").");
    });

    document.getElementById("btn-sleep-preview").addEventListener("click", function () {
      appState.sleepConfig.cutoff = timeInp.value || "23:15";
      modal.classList.add("hidden");
      checkNightWindDown(true);
    });

    document.getElementById("btn-night-winddown").addEventListener("click", function () {
      pauseTimer();
      timer.mode = "diffuse";
      timer.remaining = DIFFUSE_SEC;
      prepareDiffuseTeachPrompt();
      startTimer();
      document.getElementById("night-banner").classList.add("hidden");
      document.getElementById("diffuse-modal").classList.remove("hidden");
      toast("5-min Night Wind-Down started — finish 1-Min Teach It, then get full sleep!");
    });

    document.getElementById("btn-night-snooze").addEventListener("click", function () {
      appState.sleepConfig.snoozeUntil = Date.now() + 15 * 60 * 1000;
      saveJSON(LS_SLEEP, appState.sleepConfig);
      document.getElementById("night-banner").classList.add("hidden");
      toast("Night Wind-Down snoozed for 15 minutes.");
    });

    document.getElementById("btn-night-dismiss").addEventListener("click", function () {
      appState.sleepConfig.dismissedDay = todayKey();
      saveJSON(LS_SLEEP, appState.sleepConfig);
      document.getElementById("night-banner").classList.add("hidden");
    });

    checkNightWindDown(false);
    setInterval(function () { checkNightWindDown(false); }, 30000);
  }

  // =========================================================================
  // BOOTSTRAP
  // =========================================================================
  function boot() {
    window.FSH.renderMath = renderMath;
    window.FSH.toast = toast;
    window.FSH.openFlagModal = openFlagModal;
    window.FSH.navigate = navigate;
    window.FSH.setExamLock = setExamLock;
    window.FSH.updateExamLockClock = updateExamLockClock;

    initTimerControls();
    initCoverAndRecall();
    initNavigation();
    initFlagModal();
    initTeachItControls();
    initSleepGuard();

    // Render Tab 1: DiffCal
    renderSheetsList(document.getElementById("sub-calc-sheets"), window.FSH.CALC_SHEETS);
    window.FSH.renderCalcVisualizers(document.getElementById("sub-calc-viz"));
    window.FSH.mountDrillView(document.getElementById("sub-calc-drills"), {
      course: "diffcal",
      questions: window.FSH.CALC_QUESTIONS,
      modules: [
        { key: "all", label: "All DiffCal" },
        { key: "low", label: "Low-Yield Check" },
        { key: "algebraic", label: "Algebraic Core" },
        { key: "transcendentals", label: "Transcendentals" },
        { key: "lhopital", label: "L'Hôpital" }
      ]
    });
    window.FSH.mountMockView(document.getElementById("sub-calc-mock"), "diffcal");

    // Render Tab 2: Chem
    renderSheetsList(document.getElementById("sub-chem-sheets"), window.FSH.CHEM_SHEETS);
    window.FSH.renderChemVisualizers(document.getElementById("sub-chem-viz"));
    window.FSH.mountDrillView(document.getElementById("sub-chem-drills"), {
      course: "chem",
      questions: window.FSH.CHEM_QUESTIONS,
      modules: [
        { key: "all", label: "All Chem" },
        { key: "mod10", label: "Mod 10: Acids & Bases" },
        { key: "mod11", label: "Mod 11: Solid State" },
        { key: "unit4", label: "Unit 4: Nuclear" },
        { key: "mod13", label: "Mod 13: Organic" }
      ]
    });
    window.FSH.mountMockView(document.getElementById("sub-chem-mock"), "chem");

    // Render Tab 3, 4, 5
    window.FSH.renderInterleavedView(document.getElementById("interleaved-root"));
    renderErrorLogView();
    renderScheduleView();

    // Final KaTeX sweep once CDN deferred scripts finish loading
    renderMath(document.body);
    window.addEventListener("load", function () { renderMath(document.body); });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
