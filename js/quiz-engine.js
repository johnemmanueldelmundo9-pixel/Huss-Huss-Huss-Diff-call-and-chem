(function () {
  window.FSH = window.FSH || {};

  function getAllQuestions() {
    return (window.FSH.CALC_QUESTIONS || []).concat(window.FSH.CHEM_QUESTIONS || []);
  }

  function getQuestionById(id) {
    return getAllQuestions().find(function (q) { return q.id === id; });
  }

  function shuffle(arr) {
    var copy = arr.slice();
    for (var i = copy.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = copy[i]; copy[i] = copy[j]; copy[j] = t;
    }
    return copy;
  }

  function typeLabel(t) {
    if (t === "cold-solve") return "Cold-Solve Calculation";
    if (t === "trap-mcq") return "Trap-Detector MCQ";
    if (t === "rule-spotter") return "Formula / Rule Spotter";
    if (t === "step-reveal") return "Step-by-Step Reveal";
    return t;
  }

  function renderSolutionHTML(q, revealedStages) {
    var isCalc = q.course === "diffcal";
    var s = q.solution;
    var stages = [
      {
        cls: "",
        label: isCalc ? "Stage 1 · Algebraic Pre-Cleanup" : "Step 1 · Setup & Unit / Stoichiometry Pre-Check",
        body: s.cleanup
      },
      {
        cls: "stage-map",
        label: isCalc ? "Stage 2 · Explicit Notation Mapping (u, v, u', v')" : "Step 2 · Knowns & Trap Mapping",
        body: '<div class="mapping-grid">' + s.mapping.map(function (m) { return '<span class="map-chip">' + m + '</span>'; }).join("") + '</div>'
      },
      {
        cls: "stage-diff",
        label: isCalc ? "Stage 3 · Differentiation (Red = Inner Derivative)" : "Step 3 · Calculation & Conversion",
        body: s.diff
      },
      {
        cls: "stage-final",
        label: isCalc ? "Stage 4 · GCF Simplification & Final Answer" : "Step 4 · Final Verified Answer",
        body: s.final
      }
    ];

    var count = typeof revealedStages === "number" ? revealedStages : stages.length;
    var html = '<div class="solution-panel">';
    for (var i = 0; i < Math.min(count, stages.length); i++) {
      html += '<div class="solution-stage"><span class="stage-label ' + stages[i].cls + '">' + stages[i].label + '</span><div>' + stages[i].body + '</div></div>';
    }
    html += '</div>';
    return html;
  }

  // =========================================================================
  // 1. MODULE DRILL VIEW (DiffCal or Chem)
  // =========================================================================
  function mountDrillView(container, config) {
    var allQ = config.questions.slice();
    var state = {
      modFilter: "all",
      typeFilter: "all",
      pool: allQ.slice(),
      index: 0,
      mcqPicked: null,
      revealed: false,
      stepCount: 0,
      selfResult: null
    };

    function applyFilters(shouldShuffle) {
      var list = allQ.filter(function (q) {
        var okMod = state.modFilter === "all" || q.moduleKey === state.modFilter;
        var okType = state.typeFilter === "all" || q.type === state.typeFilter;
        return okMod && okType;
      });
      state.pool = shouldShuffle ? shuffle(list) : list;
      state.index = 0;
      resetCardState();
      render();
    }

    function resetCardState() {
      state.mcqPicked = null;
      state.revealed = false;
      state.stepCount = 0;
      state.selfResult = null;
    }

    function render() {
      var isChem = config.course === "chem";
      var pillCls = isChem ? "filter-pill chem" : "filter-pill";

      var modButtons = config.modules.map(function (m) {
        return '<button class="' + pillCls + (state.modFilter === m.key ? ' active' : '') + '" data-mod="' + m.key + '">' + m.label + '</button>';
      }).join("");

      var types = [
        { k: "all", l: "All Types" },
        { k: "cold-solve", l: "Cold-Solve" },
        { k: "rule-spotter", l: "Rule Spotter" },
        { k: "trap-mcq", l: "Trap MCQ" },
        { k: "step-reveal", l: "Step-by-Step" }
      ];
      var typeButtons = types.map(function (t) {
        return '<button class="' + pillCls + (state.typeFilter === t.k ? ' active' : '') + '" data-type="' + t.k + '">' + t.l + '</button>';
      }).join("");

      var q = state.pool[state.index];
      var bodyHtml = "";
      if (!q) {
        bodyHtml = '<div class="card" style="text-align:center;padding:34px;">No questions match this filter combination. Click <strong>All</strong> above to reset.</div>';
      } else {
        bodyHtml = buildQuestionCard(q, state, { blindTopic: false });
      }

      container.innerHTML =
        '<div class="filter-bar">' +
        '  <span class="field-label" style="margin:0 4px 0 0;">Topic:</span>' + modButtons +
        '  <span style="width:1px;height:20px;background:var(--border);margin:0 4px;"></span>' +
        '  <span class="field-label" style="margin:0 4px 0 0;">Mode:</span>' + typeButtons +
        '  <button class="btn btn-xs btn-outline" id="drill-shuffle" style="margin-left:auto;">Shuffle Deck</button>' +
        '</div>' +
        bodyHtml;

      // Wire filters
      container.querySelectorAll("[data-mod]").forEach(function (b) {
        b.addEventListener("click", function () { state.modFilter = b.getAttribute("data-mod"); applyFilters(false); });
      });
      container.querySelectorAll("[data-type]").forEach(function (b) {
        b.addEventListener("click", function () { state.typeFilter = b.getAttribute("data-type"); applyFilters(false); });
      });
      var shufBtn = container.querySelector("#drill-shuffle");
      if (shufBtn) shufBtn.addEventListener("click", function () { applyFilters(true); window.FSH.toast("Deck shuffled!"); });

      if (q) {
        wireQuestionCard(container, q, state, render, {
          onPrev: function () { if (state.index > 0) { state.index--; resetCardState(); render(); } },
          onNext: function () { if (state.index < state.pool.length - 1) { state.index++; resetCardState(); render(); } }
        });
      }

      if (window.FSH.renderMath) window.FSH.renderMath(container);
    }

    render();
  }

  function buildQuestionCard(q, state, opts) {
    var isMCQ = Array.isArray(q.options);
    var showTopic = !opts.blindTopic || state.revealed || state.mcqPicked !== null;
    var courseBadge = q.course === "diffcal" ? '<span class="badge badge-cyan">DiffCal</span>' : '<span class="badge badge-emerald">Chem</span>';
    var topicBadge = showTopic
      ? courseBadge + ' <span class="badge badge-muted">' + q.module + '</span> <span class="badge badge-violet">' + typeLabel(q.type) + '</span>'
      : '<span class="badge badge-amber">BLIND TOPIC — PICK THE METHOD YOURSELF</span> <span class="badge badge-violet">' + typeLabel(q.type) + '</span>';

    var interactiveHtml = "";
    if (isMCQ) {
      var letters = ["A", "B", "C", "D"];
      interactiveHtml = '<div class="mcq-list">' + q.options.map(function (opt, i) {
        var cls = "mcq-option";
        if (state.mcqPicked !== null) {
          if (i === q.answerIndex) cls += " correct";
          else if (i === state.mcqPicked) cls += " wrong";
        }
        return '<button class="' + cls + '" data-opt="' + i + '" ' + (state.mcqPicked !== null ? 'disabled' : '') + '><span class="mcq-letter">' + letters[i] + '</span><span>' + opt + '</span></button>';
      }).join("") + '</div>';
    } else {
      interactiveHtml = '<textarea class="scratchpad" rows="3" placeholder="Cold-solve scratchpad (write your setup, u/v map, unit conversion, or final answer before revealing)..."></textarea>';
      if (q.type === "step-reveal") {
        interactiveHtml +=
          '<div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:8px;">' +
          '  <button class="btn btn-primary btn-sm" id="q-next-step"' + (state.stepCount >= 4 ? ' disabled' : '') + '>Reveal Step ' + Math.min(state.stepCount + 1, 4) + ' / 4</button>' +
          '  <button class="btn btn-outline btn-sm" id="q-reveal-all">Reveal Full Solution</button>' +
          '</div>';
      } else if (!state.revealed) {
        interactiveHtml += '<button class="btn btn-primary" id="q-reveal-all">Reveal Official Solution &amp; Self-Check Rubric</button>';
      }
    }

    var solutionHtml = "";
    if (isMCQ && state.mcqPicked !== null) {
      var gotRight = state.mcqPicked === q.answerIndex;
      solutionHtml += '<div class="' + (gotRight ? 'info-box' : 'trap-box') + '" style="margin-bottom:12px;">' +
        (gotRight ? '<strong>Nailed it!</strong> Verify the full method below.' : '<strong>Got Trapped!</strong> Tag what fooled you in the Live Error Log so you re-drill it before Thursday.') +
        '</div>' + renderSolutionHTML(q, 4);
    } else if (!isMCQ && (state.revealed || state.stepCount > 0)) {
      var stagesToShow = state.revealed ? 4 : state.stepCount;
      solutionHtml += renderSolutionHTML(q, stagesToShow);
      if (stagesToShow >= 4 && q.rubric) {
        solutionHtml +=
          '<div class="rubric-box">' +
          '  <strong style="font-size:13px;color:var(--cyan);">SELF-CHECK RUBRIC (Be brutal — no illusion of competence):</strong>' +
          q.rubric.map(function (r) {
            return '<label class="rubric-item"><input type="checkbox" /> <span>' + r + '</span></label>';
          }).join("") +
          '  <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:12px;">' +
          '    <button class="btn btn-emerald btn-sm" id="q-mark-right">' + (state.selfResult === "right" ? '✓ Marked Nailed It' : '✓ Nailed It Cold') + '</button>' +
          '    <button class="btn btn-danger btn-sm" id="q-mark-wrong">' + (state.selfResult === "wrong" ? '✕ Marked Missed (Flagged)' : '✕ Missed / Got Trapped → Log Error') + '</button>' +
          '  </div>' +
          '</div>';
      }
    }

    var extraNote = "";
    if (opts.errorEntry && (state.revealed || state.mcqPicked !== null)) {
      extraNote = '<div class="trap-box" style="margin-top:12px;"><strong>Your Previous Trap Tags:</strong> ' +
        opts.errorEntry.tags.map(function (t) { return '<span class="badge badge-red" style="margin-right:4px;">' + t + '</span>'; }).join("") +
        (opts.errorEntry.note ? '<br><em>Note: ' + opts.errorEntry.note + '</em>' : '') +
        '</div>';
    }

    return (
      '<div class="quiz-card">' +
      '  <div class="quiz-meta">' +
      '    <div style="display:flex;gap:6px;align-items:center;flex-wrap:wrap;">' + topicBadge + '</div>' +
      '    <div style="display:flex;gap:8px;align-items:center;">' +
      '      <span class="badge badge-muted">Problem ' + (state.index + 1) + ' / ' + state.pool.length + '</span>' +
      '      <button class="btn btn-xs btn-amber" id="q-flag-btn">⚑ Flag Mistake</button>' +
      (opts.errorEntry ? '<button class="btn btn-xs btn-emerald" id="q-resolve-err">✓ Mark Error Resolved</button>' : '') +
      '    </div>' +
      '  </div>' +
      '  <div class="quiz-prompt">' + q.prompt + '</div>' +
      interactiveHtml +
      solutionHtml +
      extraNote +
      '  <div class="quiz-actions">' +
      '    <button class="btn btn-outline btn-sm" id="q-prev"' + (state.index === 0 ? ' disabled' : '') + '>&larr; Previous</button>' +
      (opts.centerAction || '') +
      '    <button class="btn btn-primary btn-sm" id="q-next">' + (state.index < state.pool.length - 1 ? 'Next Problem &rarr;' : (opts.finishLabel || 'End of Deck')) + '</button>' +
      '  </div>' +
      '</div>'
    );
  }

  function wireQuestionCard(container, q, state, renderFn, callbacks) {
    container.querySelectorAll("[data-opt]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var idx = parseInt(btn.getAttribute("data-opt"), 10);
        state.mcqPicked = idx;
        state.revealed = true;
        var ok = idx === q.answerIndex;
        if (callbacks.onOutcome) callbacks.onOutcome(ok);
        renderFn();
        if (!ok && window.FSH.openFlagModal) {
          // Offer smooth error tagging
          window.FSH.toast("Missed! Click '⚑ Flag Mistake' to tag the trap in your Error Log.");
        }
      });
    });

    var stepBtn = container.querySelector("#q-next-step");
    if (stepBtn) {
      stepBtn.addEventListener("click", function () {
        state.stepCount = Math.min(4, state.stepCount + 1);
        if (state.stepCount >= 4) state.revealed = true;
        renderFn();
      });
    }

    var revBtn = container.querySelector("#q-reveal-all");
    if (revBtn) {
      revBtn.addEventListener("click", function () {
        state.revealed = true;
        state.stepCount = 4;
        renderFn();
      });
    }

    var rightBtn = container.querySelector("#q-mark-right");
    if (rightBtn) {
      rightBtn.addEventListener("click", function () {
        state.selfResult = "right";
        if (callbacks.onOutcome) callbacks.onOutcome(true);
        window.FSH.toast("Logged as Nailed It!");
        renderFn();
      });
    }

    var wrongBtn = container.querySelector("#q-mark-wrong");
    if (wrongBtn) {
      wrongBtn.addEventListener("click", function () {
        state.selfResult = "wrong";
        if (callbacks.onOutcome) callbacks.onOutcome(false);
        renderFn();
        if (window.FSH.openFlagModal) window.FSH.openFlagModal(q);
      });
    }

    var flagBtn = container.querySelector("#q-flag-btn");
    if (flagBtn) {
      flagBtn.addEventListener("click", function () {
        if (window.FSH.openFlagModal) window.FSH.openFlagModal(q);
      });
    }

    var resolveBtn = container.querySelector("#q-resolve-err");
    if (resolveBtn && callbacks.onResolveError) {
      resolveBtn.addEventListener("click", callbacks.onResolveError);
    }

    var prevBtn = container.querySelector("#q-prev");
    if (prevBtn && callbacks.onPrev) prevBtn.addEventListener("click", callbacks.onPrev);

    var nextBtn = container.querySelector("#q-next");
    if (nextBtn && callbacks.onNext) nextBtn.addEventListener("click", callbacks.onNext);
  }

  // =========================================================================
  // 2. INTERLEAVED BLIND-TOPIC MIX ENGINE
  // =========================================================================
  function renderInterleavedView(container) {
    var session = {
      active: false,
      scope: "both",
      count: 10,
      pool: [],
      index: 0,
      mcqPicked: null,
      revealed: false,
      stepCount: 0,
      selfResult: null,
      results: {} // q.id -> boolean
    };

    function startSession() {
      var all = session.scope === "diffcal"
        ? window.FSH.CALC_QUESTIONS
        : session.scope === "chem"
          ? window.FSH.CHEM_QUESTIONS
          : getAllQuestions();
      var mixed = shuffle(all);
      session.pool = session.count === 999 ? mixed : mixed.slice(0, Math.min(session.count, mixed.length));
      session.index = 0;
      session.active = true;
      session.results = {};
      resetOne();
      render();
    }

    function resetOne() {
      session.mcqPicked = null;
      session.revealed = false;
      session.stepCount = 0;
      session.selfResult = null;
    }

    function render() {
      if (!session.active) {
        container.innerHTML =
          '<div class="card">' +
          '  <span class="badge badge-violet">LEARNING HOW TO LEARN · INTERLEAVING</span>' +
          '  <h2 class="card-title" style="margin-top:6px;">Blind-Topic Interleaved Mix Engine</h2>' +
          '  <p class="card-sub">Real finals never tell you which chapter a question came from. Topic labels stay <strong>HIDDEN</strong> until after you commit to an answer or reveal the solution.</p>' +
          '  <div class="grid-2" style="margin-top:16px;">' +
          '    <div>' +
          '      <label class="field-label">Course Pool</label>' +
          '      <select id="mix-scope" class="select" style="width:100%;">' +
          '        <option value="both"' + (session.scope === "both" ? " selected" : "") + '>Both Courses (DiffCal + Chem — Ultimate Exam Prep)</option>' +
          '        <option value="diffcal"' + (session.scope === "diffcal" ? " selected" : "") + '>Differential Calculus Only (All Tiers Mixed)</option>' +
          '        <option value="chem"' + (session.scope === "chem" ? " selected" : "") + '>Chemistry for Engineers Only (All 4 Modules Mixed)</option>' +
          '      </select>' +
          '    </div>' +
          '    <div>' +
          '      <label class="field-label">Session Length</label>' +
          '      <select id="mix-count" class="select" style="width:100%;">' +
          '        <option value="6"' + (session.count === 6 ? " selected" : "") + '>Quick Sprint (6 Questions)</option>' +
          '        <option value="10"' + (session.count === 10 ? " selected" : "") + '>Standard Sprint (10 Questions)</option>' +
          '        <option value="16"' + (session.count === 16 ? " selected" : "") + '>Deep Mix (16 Questions)</option>' +
          '        <option value="999"' + (session.count === 999 ? " selected" : "") + '>Full Master Bank (All Questions)</option>' +
          '      </select>' +
          '    </div>' +
          '  </div>' +
          '  <div style="margin-top:18px;display:flex;gap:10px;align-items:center;flex-wrap:wrap;">' +
          '    <button class="btn btn-primary" id="btn-start-mix">Launch Blind Interleaved Session</button>' +
          '    <span style="font-size:13px;color:var(--text-2);">Tip: Hit <strong>Start 1 Sprint</strong> in the top bar first for 35 min pure focus.</span>' +
          '  </div>' +
          '</div>';

        container.querySelector("#mix-scope").addEventListener("change", function (e) { session.scope = e.target.value; });
        container.querySelector("#mix-count").addEventListener("change", function (e) { session.count = parseInt(e.target.value, 10); });
        container.querySelector("#btn-start-mix").addEventListener("click", startSession);
        return;
      }

      if (session.index >= session.pool.length) {
        var total = session.pool.length;
        var right = Object.values(session.results).filter(Boolean).length;
        var missed = Object.values(session.results).filter(function (v) { return v === false; }).length;
        container.innerHTML =
          '<div class="card" style="text-align:center;padding:28px;">' +
          '  <span class="badge badge-emerald">INTERLEAVED SESSION COMPLETE</span>' +
          '  <h2 style="margin:10px 0 6px;">Blind-Topic Mix Summary</h2>' +
          '  <div class="stat-grid" style="max-width:460px;margin:16px auto;">' +
          '    <div class="stat-box"><div class="stat-label">Questions</div><div class="stat-val">' + total + '</div></div>' +
          '    <div class="stat-box"><div class="stat-label">Nailed Cold</div><div class="stat-val" style="color:var(--emerald);">' + right + '</div></div>' +
          '    <div class="stat-box"><div class="stat-label">Missed / Trapped</div><div class="stat-val" style="color:var(--red);">' + missed + '</div></div>' +
          '  </div>' +
          '  <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap;margin-top:16px;">' +
          '    <button class="btn btn-primary" id="mix-again">Run Fresh Blind Mix</button>' +
          '    <button class="btn btn-outline" id="mix-config">Change Settings</button>' +
          '  </div>' +
          '</div>';
        container.querySelector("#mix-again").addEventListener("click", startSession);
        container.querySelector("#mix-config").addEventListener("click", function () { session.active = false; render(); });
        return;
      }

      var q = session.pool[session.index];
      var rightSoFar = Object.values(session.results).filter(Boolean).length;
      container.innerHTML =
        '<div class="filter-bar">' +
        '  <span class="badge badge-violet">BLIND INTERLEAVED MODE</span>' +
        '  <span style="font-size:13px;color:var(--text-2);">Progress: <strong>' + (session.index + 1) + ' / ' + session.pool.length + '</strong> &nbsp;·&nbsp; Nailed so far: <strong style="color:var(--emerald);">' + rightSoFar + '</strong></span>' +
        '  <button class="btn btn-xs btn-ghost" id="mix-exit" style="margin-left:auto;">Exit Session</button>' +
        '</div>' +
        buildQuestionCard(q, session, {
          blindTopic: true,
          finishLabel: "Finish &amp; View Summary"
        });

      container.querySelector("#mix-exit").addEventListener("click", function () { session.active = false; render(); });
      wireQuestionCard(container, q, session, render, {
        onOutcome: function (ok) { session.results[q.id] = ok; },
        onPrev: function () { if (session.index > 0) { session.index--; resetOne(); render(); } },
        onNext: function () { session.index++; resetOne(); render(); }
      });

      if (window.FSH.renderMath) window.FSH.renderMath(container);
    }

    render();
  }

  // =========================================================================
  // 3. CLOSED-NOTES MOCK EXAM SIMULATOR (8-Q DiffCal & Comprehensive Chem)
  // =========================================================================
  function mountMockView(container, course) {
    var isCalc = course === "diffcal";
    var sets = isCalc ? window.FSH.CALC_MOCK_SETS : window.FSH.CHEM_MOCK_SETS;

    var exam = {
      phase: "lobby", // lobby | running | grading
      title: "",
      questions: [],
      index: 0,
      answers: {},    // q.id -> { text, optIndex }
      grades: {},     // q.id -> score (0..10)
      rubricTicks: {}, // q.id -> [bool...]
      secondsLeft: 0,
      timerHandle: null
    };

    function stopClock() {
      if (exam.timerHandle) { clearInterval(exam.timerHandle); exam.timerHandle = null; }
    }

    function fmtClock(sec) {
      var m = Math.floor(sec / 60);
      var s = sec % 60;
      return String(m).padStart(2, "0") + ":" + String(s).padStart(2, "0");
    }

    function startMock(title, qIds, durationMin) {
      stopClock();
      exam.phase = "running";
      exam.title = title;
      exam.questions = qIds.map(getQuestionById).filter(Boolean);
      exam.index = 0;
      exam.answers = {};
      exam.grades = {};
      exam.rubricTicks = {};
      exam.secondsLeft = durationMin * 60;

      if (window.FSH.setExamLock) {
        window.FSH.setExamLock(true, title, function () {
          window.FSH.navigate(course, isCalc ? "calc-mock" : "chem-mock");
        }, fmtClock(exam.secondsLeft));
      }

      exam.timerHandle = setInterval(function () {
        if (exam.secondsLeft > 0) {
          exam.secondsLeft--;
          var clk = document.getElementById("mock-live-clock");
          if (clk) clk.textContent = fmtClock(exam.secondsLeft);
          if (window.FSH.updateExamLockClock) window.FSH.updateExamLockClock(fmtClock(exam.secondsLeft));
        } else {
          submitExam();
        }
      }, 1000);

      render();
    }

    function buildRandomCalcIds() {
      var low = shuffle(window.FSH.CALC_QUESTIONS.filter(function (q) { return q.moduleKey === "low"; }));
      var alg = shuffle(window.FSH.CALC_QUESTIONS.filter(function (q) { return q.moduleKey === "algebraic"; }));
      var tr = shuffle(window.FSH.CALC_QUESTIONS.filter(function (q) { return q.moduleKey === "transcendentals"; }));
      var lh = shuffle(window.FSH.CALC_QUESTIONS.filter(function (q) { return q.moduleKey === "lhopital"; }));
      return [low[0], alg[0], alg[1], alg[2], tr[0], tr[1], tr[2], lh[0]].filter(Boolean).map(function (q) { return q.id; });
    }

    function buildRandomChemIds() {
      var out = [];
      ["mod10", "mod11", "unit4", "mod13"].forEach(function (mk) {
        var chunk = shuffle(window.FSH.CHEM_QUESTIONS.filter(function (q) { return q.moduleKey === mk; })).slice(0, 3);
        chunk.forEach(function (q) { out.push(q.id); });
      });
      return out;
    }

    function submitExam() {
      stopClock();
      exam.phase = "grading";
      if (window.FSH.setExamLock) window.FSH.setExamLock(false);
      // Pre-grade MCQs strictly; cold-solve starts at 0 until rubric boxes ticked
      exam.questions.forEach(function (q) {
        var ans = exam.answers[q.id] || {};
        if (Array.isArray(q.options)) {
          exam.grades[q.id] = ans.optIndex === q.answerIndex ? 10 : 0;
        } else {
          var len = (q.rubric || []).length || 4;
          exam.rubricTicks[q.id] = new Array(len).fill(false);
          exam.grades[q.id] = 0;
        }
      });
      render();
    }

    function render() {
      if (exam.phase === "lobby") {
        var setCards = sets.map(function (s, idx) {
          return (
            '<div class="card" style="background:var(--bg-2);margin-bottom:12px;">' +
            '  <div class="card-header" style="margin-bottom:6px;">' +
            '    <div><span class="badge ' + (isCalc ? 'badge-cyan' : 'badge-emerald') + '">' + s.questionIds.length + ' QUESTIONS · ' + s.durationMin + ' MIN</span><h3 class="card-title" style="margin-top:5px;">' + s.title + '</h3></div>' +
            '    <button class="btn btn-primary btn-sm" data-launch-set="' + idx + '">Start Closed-Notes Exam</button>' +
            '  </div>' +
            '  <p class="card-sub">Cheat sheets &amp; visualizers automatically lock while timer runs. Strict 10-pt/question rubric activates on submission.</p>' +
            '</div>'
          );
        }).join("");

        container.innerHTML =
          '<div class="card">' +
          '  <span class="badge badge-red">CLOSED-NOTES SIMULATOR · STRICT GRADING</span>' +
          '  <h2 class="card-title" style="margin-top:6px;">' + (isCalc ? 'DiffCal 8-Question Cover-to-Cover Exam Simulator' : 'Chemistry for Engineers Comprehensive Mock Simulator') + '</h2>' +
          '  <p class="card-sub" style="margin-bottom:16px;">' +
          (isCalc
            ? 'Weighted exactly for an 8-question engineering final: 1 Low-Yield, 3 High-Yield Algebraic Core, and 4 Highest-Yield Transcendentals &amp; L\'Hôpital.'
            : 'Balanced across all 4 syllabus modules: Module 10 (Acids &amp; Bases), Module 11 (Solid State), Unit 4 (Nuclear), and Module 13 (Organic).') +
          '  </p>' +
          setCards +
          '  <div style="display:flex;gap:10px;align-items:center;flex-wrap:wrap;margin-top:12px;">' +
          '    <button class="btn btn-outline" id="btn-rand-mock">Generate Fresh Randomized Weighted Mock</button>' +
          '  </div>' +
          '</div>';

        container.querySelectorAll("[data-launch-set]").forEach(function (b) {
          b.addEventListener("click", function () {
            var s = sets[parseInt(b.getAttribute("data-launch-set"), 10)];
            startMock(s.title, s.questionIds, s.durationMin);
          });
        });
        container.querySelector("#btn-rand-mock").addEventListener("click", function () {
          if (isCalc) startMock("Randomized 8-Question Weighted DiffCal Exam", buildRandomCalcIds(), 90);
          else startMock("Randomized 12-Question Comprehensive Chem Exam", buildRandomChemIds(), 75);
        });
        return;
      }

      if (exam.phase === "running") {
        var q = exam.questions[exam.index];
        var ans = exam.answers[q.id] || { text: "", optIndex: null };
        var navBtns = exam.questions.map(function (item, idx) {
          var a = exam.answers[item.id] || {};
          var filled = (a.text && a.text.trim().length > 0) || a.optIndex !== null && a.optIndex !== undefined;
          return '<button class="exam-q-btn' + (idx === exam.index ? ' current' : '') + (filled ? ' answered' : '') + '" data-eq="' + idx + '">Q' + (idx + 1) + '</button>';
        }).join("");

        var inputHtml = "";
        if (Array.isArray(q.options)) {
          var letters = ["A", "B", "C", "D"];
          inputHtml = '<div class="mcq-list">' + q.options.map(function (opt, i) {
            return '<button class="mcq-option' + (ans.optIndex === i ? ' selected' : '') + '" data-mock-opt="' + i + '"><span class="mcq-letter">' + letters[i] + '</span><span>' + opt + '</span></button>';
          }).join("") + '</div>';
        } else {
          inputHtml = '<label class="field-label">Your Closed-Notes Work &amp; Final Answer (or solve on paper &amp; type final answer here):</label>' +
            '<textarea class="scratchpad" id="mock-text" rows="5" placeholder="Show pre-cleanup, u/v map, inner derivatives, or unit conversions...">' + (ans.text || "") + '</textarea>';
        }

        container.innerHTML =
          '<div class="card">' +
          '  <div class="card-header">' +
          '    <div><span class="badge badge-red">CLOSED-NOTES ACTIVE</span><h2 class="card-title" style="margin-top:5px;">' + exam.title + '</h2></div>' +
          '    <div style="display:flex;align-items:center;gap:12px;">' +
          '      <span class="timer-display" id="mock-live-clock" style="color:var(--amber);">' + fmtClock(exam.secondsLeft) + '</span>' +
          '      <button class="btn btn-danger btn-sm" id="btn-submit-mock">Submit &amp; Strict Grade</button>' +
          '    </div>' +
          '  </div>' +
          '  <div class="exam-q-nav">' + navBtns + '</div>' +
          '  <div class="quiz-prompt"><strong>Question ' + (exam.index + 1) + ' of ' + exam.questions.length + ':</strong><br>' + q.prompt + '</div>' +
          inputHtml +
          '  <div class="quiz-actions">' +
          '    <button class="btn btn-outline btn-sm" id="mock-prev"' + (exam.index === 0 ? ' disabled' : '') + '>&larr; Prev Q</button>' +
          '    <button class="btn btn-primary btn-sm" id="mock-next">' + (exam.index < exam.questions.length - 1 ? 'Next Q &rarr;' : 'Finish &amp; Submit Exam') + '</button>' +
          '  </div>' +
          '</div>';

        container.querySelectorAll("[data-eq]").forEach(function (b) {
          b.addEventListener("click", function () { exam.index = parseInt(b.getAttribute("data-eq"), 10); render(); });
        });
        container.querySelectorAll("[data-mock-opt]").forEach(function (b) {
          b.addEventListener("click", function () {
            exam.answers[q.id] = { optIndex: parseInt(b.getAttribute("data-mock-opt"), 10) };
            render();
          });
        });
        var ta = container.querySelector("#mock-text");
        if (ta) {
          ta.addEventListener("input", function () { exam.answers[q.id] = { text: ta.value }; });
        }
        container.querySelector("#mock-prev").addEventListener("click", function () { if (exam.index > 0) { exam.index--; render(); } });
        container.querySelector("#mock-next").addEventListener("click", function () {
          if (exam.index < exam.questions.length - 1) { exam.index++; render(); }
          else submitExam();
        });
        container.querySelector("#btn-submit-mock").addEventListener("click", submitExam);
        if (window.FSH.renderMath) window.FSH.renderMath(container);
        return;
      }

      // GRADING PHASE
      var maxPts = exam.questions.length * 10;
      var earnedPts = exam.questions.reduce(function (acc, q) { return acc + (exam.grades[q.id] || 0); }, 0);
      var pct = Math.round((earnedPts / maxPts) * 100);
      var verdict = pct >= 85
        ? '<span class="badge badge-emerald">EXAM-READY (' + pct + '%)</span>'
        : pct >= 70
          ? '<span class="badge badge-amber">SOLID — PATCH WEAK SPOTS (' + pct + '%)</span>'
          : '<span class="badge badge-red">NEEDS WEAK-SPOT SURGERY (' + pct + '%)</span>';

      var reviewCards = exam.questions.map(function (q, idx) {
        var ans = exam.answers[q.id] || {};
        var isMCQ = Array.isArray(q.options);
        var score = exam.grades[q.id] || 0;
        var rubricHtml = "";
        if (isMCQ) {
          var pickedTxt = ans.optIndex !== null && ans.optIndex !== undefined ? q.options[ans.optIndex] : "<em>Unanswered</em>";
          rubricHtml = '<div class="' + (score === 10 ? 'info-box' : 'trap-box') + '"><strong>Your Answer:</strong> ' + pickedTxt + ' &nbsp;|&nbsp; <strong>Auto-Grade: ' + score + '/10</strong></div>';
        } else {
          var ticks = exam.rubricTicks[q.id] || [];
          rubricHtml =
            '<div class="rubric-box">' +
            '  <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">' +
            '    <strong style="font-size:13px;color:var(--cyan);">STRICT RUBRIC CHECKLIST (Tick only steps you executed cleanly on your own):</strong>' +
            '    <strong style="color:var(--emerald);">' + score.toFixed(1) + ' / 10</strong>' +
            '  </div>' +
            (ans.text ? '<div style="font-size:12.5px;color:var(--text-2);margin-bottom:8px;">Your scratchpad: <code>' + ans.text.replace(/</g, "&lt;") + '</code></div>' : '') +
            (q.rubric || []).map(function (r, rIdx) {
              return '<label class="rubric-item"><input type="checkbox" data-grade-q="' + q.id + '" data-grade-r="' + rIdx + '"' + (ticks[rIdx] ? ' checked' : '') + ' /> <span>' + r + '</span></label>';
            }).join("") +
            '</div>';
        }

        return (
          '<div class="card">' +
          '  <div class="card-header">' +
          '    <div><span class="badge badge-muted">Q' + (idx + 1) + ' · ' + q.module + '</span><div style="margin-top:8px;">' + q.prompt + '</div></div>' +
          '    <button class="btn btn-xs btn-danger" data-flag-mock="' + q.id + '">⚑ Flag to Error Log</button>' +
          '  </div>' +
          rubricHtml +
          renderSolutionHTML(q, 4) +
          '</div>'
        );
      }).join("");

      container.innerHTML =
        '<div class="card">' +
        '  <div class="card-header">' +
        '    <div>' + verdict + '<h2 class="card-title" style="margin-top:6px;">Strict Grading Report — ' + exam.title + '</h2>' +
        '      <p class="card-sub">Score: <strong>' + earnedPts.toFixed(1) + ' / ' + maxPts + ' (' + pct + '%)</strong>. Tick every rubric step you earned on Cold-Solve problems, and flag ANY mistake to your Error Log!</p>' +
        '    </div>' +
        '    <button class="btn btn-outline btn-sm" id="btn-back-lobby">Back to Mock Lobby</button>' +
        '  </div>' +
        '</div>' + reviewCards;

      container.querySelector("#btn-back-lobby").addEventListener("click", function () { exam.phase = "lobby"; render(); });
      container.querySelectorAll("[data-grade-q]").forEach(function (chk) {
        chk.addEventListener("change", function () {
          var qid = chk.getAttribute("data-grade-q");
          var rIdx = parseInt(chk.getAttribute("data-grade-r"), 10);
          var ticks = exam.rubricTicks[qid];
          ticks[rIdx] = chk.checked;
          var checkedCount = ticks.filter(Boolean).length;
          exam.grades[qid] = Math.round(((checkedCount / ticks.length) * 10) * 10) / 10;
          render();
        });
      });
      container.querySelectorAll("[data-flag-mock]").forEach(function (b) {
        b.addEventListener("click", function () {
          var targetQ = getQuestionById(b.getAttribute("data-flag-mock"));
          if (targetQ && window.FSH.openFlagModal) window.FSH.openFlagModal(targetQ);
        });
      });

      if (window.FSH.renderMath) window.FSH.renderMath(container);
    }

    render();
  }

  // =========================================================================
  // 4. RE-DRILL ERROR LOG SESSION
  // =========================================================================
  function mountErrorRedrill(container, entries, onResolve, onExit) {
    var pool = entries.map(function (e) { return { entry: e, q: getQuestionById(e.questionId) }; }).filter(function (x) { return !!x.q; });
    var state = {
      pool: pool.map(function (x) { return x.q; }),
      entries: pool.map(function (x) { return x.entry; }),
      index: 0,
      mcqPicked: null,
      revealed: false,
      stepCount: 0,
      selfResult: null
    };

    function resetOne() {
      state.mcqPicked = null;
      state.revealed = false;
      state.stepCount = 0;
      state.selfResult = null;
    }

    function render() {
      if (!state.pool.length || state.index >= state.pool.length) {
        container.innerHTML =
          '<div class="card" style="text-align:center;padding:28px;">' +
          '  <span class="badge badge-emerald">WEAK-SPOT SURGERY COMPLETE</span>' +
          '  <h2 style="margin:10px 0;">Error Log Re-Drill Finished!</h2>' +
          '  <button class="btn btn-primary" id="err-exit-done">Return to Error Log</button>' +
          '</div>';
        container.querySelector("#err-exit-done").addEventListener("click", onExit);
        return;
      }
      var q = state.pool[state.index];
      var entry = state.entries[state.index];

      container.innerHTML =
        '<div class="filter-bar">' +
        '  <span class="badge badge-red">RE-DRILL ERROR LOG SESSION</span>' +
        '  <span style="font-size:13px;color:var(--text-2);">Your past trap note is hidden until you answer/reveal!</span>' +
        '  <button class="btn btn-xs btn-outline" id="err-exit" style="margin-left:auto;">Exit Re-Drill</button>' +
        '</div>' +
        buildQuestionCard(q, state, {
          blindTopic: true,
          errorEntry: entry,
          finishLabel: "Finish Re-Drill"
        });

      container.querySelector("#err-exit").addEventListener("click", onExit);
      wireQuestionCard(container, q, state, render, {
        onPrev: function () { if (state.index > 0) { state.index--; resetOne(); render(); } },
        onNext: function () { state.index++; resetOne(); render(); },
        onResolveError: function () {
          onResolve(entry.id);
          window.FSH.toast("Marked resolved! Moving to next mistake.");
          state.index++;
          resetOne();
          render();
        }
      });

      if (window.FSH.renderMath) window.FSH.renderMath(container);
    }

    render();
  }

  window.FSH.getQuestionById = getQuestionById;
  window.FSH.mountDrillView = mountDrillView;
  window.FSH.renderInterleavedView = renderInterleavedView;
  window.FSH.mountMockView = mountMockView;
  window.FSH.mountErrorRedrill = mountErrorRedrill;
})();
