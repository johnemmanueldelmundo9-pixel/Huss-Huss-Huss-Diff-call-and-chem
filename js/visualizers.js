(function () {
  window.FSH = window.FSH || {};

  // =========================================================================
  // 1. DIFFCAL VISUALIZERS
  // =========================================================================
  var SPECIAL_ANGLES = [
    { deg: 0, rad: "0", cos: "1", sin: "0", tan: "0", cot: "undef", sec: "1", csc: "undef" },
    { deg: 30, rad: "\\frac{\\pi}{6}", cos: "\\frac{\\sqrt{3}}{2}", sin: "\\frac{1}{2}", tan: "\\frac{\\sqrt{3}}{3}", cot: "\\sqrt{3}", sec: "\\frac{2\\sqrt{3}}{3}", csc: "2" },
    { deg: 45, rad: "\\frac{\\pi}{4}", cos: "\\frac{\\sqrt{2}}{2}", sin: "\\frac{\\sqrt{2}}{2}", tan: "1", cot: "1", sec: "\\sqrt{2}", csc: "\\sqrt{2}" },
    { deg: 60, rad: "\\frac{\\pi}{3}", cos: "\\frac{1}{2}", sin: "\\frac{\\sqrt{3}}{2}", tan: "\\sqrt{3}", cot: "\\frac{\\sqrt{3}}{3}", sec: "2", csc: "\\frac{2\\sqrt{3}}{3}" },
    { deg: 90, rad: "\\frac{\\pi}{2}", cos: "0", sin: "1", tan: "undef", cot: "0", sec: "undef", csc: "1" },
    { deg: 120, rad: "\\frac{2\\pi}{3}", cos: "-\\frac{1}{2}", sin: "\\frac{\\sqrt{3}}{2}", tan: "-\\sqrt{3}", cot: "-\\frac{\\sqrt{3}}{3}", sec: "-2", csc: "\\frac{2\\sqrt{3}}{3}" },
    { deg: 135, rad: "\\frac{3\\pi}{4}", cos: "-\\frac{\\sqrt{2}}{2}", sin: "\\frac{\\sqrt{2}}{2}", tan: "-1", cot: "-1", sec: "-\\sqrt{2}", csc: "\\sqrt{2}" },
    { deg: 150, rad: "\\frac{5\\pi}{6}", cos: "-\\frac{\\sqrt{3}}{2}", sin: "\\frac{1}{2}", tan: "-\\frac{\\sqrt{3}}{3}", cot: "-\\sqrt{3}", sec: "-\\frac{2\\sqrt{3}}{3}", csc: "2" },
    { deg: 180, rad: "\\pi", cos: "-1", sin: "0", tan: "0", cot: "undef", sec: "-1", csc: "undef" },
    { deg: 210, rad: "\\frac{7\\pi}{6}", cos: "-\\frac{\\sqrt{3}}{2}", sin: "-\\frac{1}{2}", tan: "\\frac{\\sqrt{3}}{3}", cot: "\\sqrt{3}", sec: "-\\frac{2\\sqrt{3}}{3}", csc: "-2" },
    { deg: 225, rad: "\\frac{5\\pi}{4}", cos: "-\\frac{\\sqrt{2}}{2}", sin: "-\\frac{\\sqrt{2}}{2}", tan: "1", cot: "1", sec: "-\\sqrt{2}", csc: "-\\sqrt{2}" },
    { deg: 240, rad: "\\frac{4\\pi}{3}", cos: "-\\frac{1}{2}", sin: "-\\frac{\\sqrt{3}}{2}", tan: "\\sqrt{3}", cot: "\\frac{\\sqrt{3}}{3}", sec: "-2", csc: "-\\frac{2\\sqrt{3}}{3}" },
    { deg: 270, rad: "\\frac{3\\pi}{2}", cos: "0", sin: "-1", tan: "undef", cot: "0", sec: "undef", csc: "-1" },
    { deg: 300, rad: "\\frac{5\\pi}{3}", cos: "\\frac{1}{2}", sin: "-\\frac{\\sqrt{3}}{2}", tan: "-\\sqrt{3}", cot: "-\\frac{\\sqrt{3}}{3}", sec: "2", csc: "-\\frac{2\\sqrt{3}}{3}" },
    { deg: 315, rad: "\\frac{7\\pi}{4}", cos: "\\frac{\\sqrt{2}}{2}", sin: "-\\frac{\\sqrt{2}}{2}", tan: "-1", cot: "-1", sec: "\\sqrt{2}", csc: "-\\sqrt{2}" },
    { deg: 330, rad: "\\frac{11\\pi}{6}", cos: "\\frac{\\sqrt{3}}{2}", sin: "-\\frac{1}{2}", tan: "-\\frac{\\sqrt{3}}{3}", cot: "-\\sqrt{3}", sec: "\\frac{2\\sqrt{3}}{3}", csc: "-2" }
  ];

  function renderCalcVisualizers(container) {
    container.innerHTML = [
      // 1. Unit Circle & Trig Identity Lookup
      '<div class="card">',
      '  <div class="card-header">',
      '    <div>',
      '      <span class="badge badge-cyan">INTERACTIVE SVG · HIGHEST-YIELD</span>',
      '      <h2 class="card-title">Unit Circle &amp; Trig / Hyperbolic Identity Lookup</h2>',
      '      <p class="card-sub">Click any special-angle dot or drag the angle slider to inspect exact coordinates, quadrant ASTC signs, and all 6 trig ratios.</p>',
      '    </div>',
      '  </div>',
      '  <div class="viz-box">',
      '    <div>',
      '      <div class="svg-stage" id="uc-svg-wrap"></div>',
      '      <div class="control-row" style="margin-top:12px;">',
      '        <label class="field-label" style="margin:0;">Angle θ: <strong id="uc-deg-label">45°</strong></label>',
      '        <input type="range" id="uc-slider" class="slider" min="0" max="360" step="1" value="45" />',
      '      </div>',
      '      <div class="stat-grid" id="uc-stats"></div>',
      '    </div>',
      '    <div>',
      '      <h3 style="margin:0 0 8px;font-size:15px;">Trig &amp; Hyperbolic Identity Lookup <span class="badge badge-violet">Cover &amp; Recall Ready</span></h3>',
      '      <div class="table-wrap">',
      '        <table class="study-table">',
      '          <thead><tr><th>Identity Family</th><th>Formula (Click to Reveal)</th></tr></thead>',
      '          <tbody>',
      '            <tr><td>Pythagorean (Trig)</td><td><div class="recall-cell" tabindex="0"><div class="recall-inner">$\\sin^2 x + \\cos^2 x = 1$<br>$1 + \\tan^2 x = \\sec^2 x$<br>$1 + \\cot^2 x = \\csc^2 x$</div></div></td></tr>',
      '            <tr><td>Double Angle</td><td><div class="recall-cell" tabindex="0"><div class="recall-inner">$\\sin(2x) = 2\\sin x\\cos x$<br>$\\cos(2x) = \\cos^2 x - \\sin^2 x = 1 - 2\\sin^2 x = 2\\cos^2 x - 1$</div></div></td></tr>',
      '            <tr><td>Power-Reducing / Half-Angle</td><td><div class="recall-cell" tabindex="0"><div class="recall-inner">$\\sin^2 x = \\frac{1 - \\cos(2x)}{2}, \\quad \\cos^2 x = \\frac{1 + \\cos(2x)}{2}$</div></div></td></tr>',
      '            <tr><td>Hyperbolic Definitions</td><td><div class="recall-cell" tabindex="0"><div class="recall-inner">$\\sinh x = \\frac{e^x - e^{-x}}{2}, \\quad \\cosh x = \\frac{e^x + e^{-x}}{2}$</div></div></td></tr>',
      '            <tr><td>Hyperbolic Identities (Sign Flip!)</td><td><div class="recall-cell" tabindex="0"><div class="recall-inner">$\\cosh^2 x - \\sinh^2 x = 1$<br>$1 - \\tanh^2 x = \\operatorname{sech}^2 x$<br>$\\coth^2 x - 1 = \\operatorname{csch}^2 x$</div></div></td></tr>',
      '          </tbody>',
      '        </table>',
      '      </div>',
      '      <div class="trap-box"><strong>Hyperbolic Sign Trap:</strong> Trig has $\\cos^2 + \\sin^2 = 1$ and $1 + \\tan^2 = \\sec^2$. Hyperbolic flips the signs: $\\cosh^2 - \\sinh^2 = 1$ and $1 - \\tanh^2 = \\operatorname{sech}^2$!</div>',
      '    </div>',
      '  </div>',
      '</div>',

      // 2. Tangent / Normal & Differentials Visualizer
      '<div class="card">',
      '  <div class="card-header">',
      '    <div>',
      '      <span class="badge badge-cyan">INTERACTIVE SVG · ALGEBRAIC CORE</span>',
      '      <h2 class="card-title">Tangent, Normal &amp; Differentials (Linear Approximation) Explorer</h2>',
      '      <p class="card-sub">Visualize $dy = f\'(x_0)\\,dx$ vs exact $\\Delta y$ — test cube-root approximations like $\\sqrt[3]{26.7}$ visually!</p>',
      '    </div>',
      '  </div>',
      '  <div class="viz-box">',
      '    <div class="svg-stage" id="tan-svg-wrap"></div>',
      '    <div>',
      '      <div class="control-row">',
      '        <div style="flex:1;min-width:170px;">',
      '          <label class="field-label" for="tan-fn">Function $f(x)$</label>',
      '          <select id="tan-fn" class="select" style="width:100%;">',
      '            <option value="cbrt">f(x) = ∛x (Cube Root Approx)</option>',
      '            <option value="sin">f(x) = sin(x)</option>',
      '            <option value="sq">f(x) = 0.5x²</option>',
      '            <option value="exp">f(x) = e^(0.5x)</option>',
      '          </select>',
      '        </div>',
      '      </div>',
      '      <div style="margin-bottom:10px;">',
      '        <label class="field-label">Anchor $x_0$: <strong id="tan-x0-val">8.0</strong></label>',
      '        <input type="range" id="tan-x0" class="slider" min="1" max="27" step="0.5" value="8" />',
      '      </div>',
      '      <div style="margin-bottom:12px;">',
      '        <label class="field-label">Step $dx = \\Delta x$: <strong id="tan-dx-val">-1.0</strong></label>',
      '        <input type="range" id="tan-dx" class="slider" min="-3" max="3" step="0.1" value="-1" />',
      '      </div>',
      '      <div class="stat-grid" id="tan-stats"></div>',
      '      <div class="info-box" id="tan-eqs" style="margin-top:12px;"></div>',
      '    </div>',
      '  </div>',
      '</div>',

      // 3. Hyperbolic Odd/Even nth-Derivative Explorer
      '<div class="card">',
      '  <div class="card-header">',
      '    <div>',
      '      <span class="badge badge-red">HIGHEST-YIELD SHORTCUT</span>',
      '      <h2 class="card-title">Hyperbolic Odd/Even $n$th-Derivative Parity Stepper</h2>',
      '      <p class="card-sub">Instantly verify $\\frac{d^n}{dx^n}[\\sinh(kx)]$ and $\\frac{d^n}{dx^n}[\\cosh(kx)]$ without writing 25 derivatives.</p>',
      '    </div>',
      '  </div>',
      '  <div class="control-row">',
      '    <select id="hyp-fn" class="select"><option value="sinh">sinh(kx)</option><option value="cosh">cosh(kx)</option></select>',
      '    <label class="field-label" style="margin:0;">k = <input type="number" id="hyp-k" class="input" value="2" min="1" max="9" style="width:64px;" /></label>',
      '    <label class="field-label" style="margin:0;">Order n = <input type="number" id="hyp-n" class="input" value="25" min="1" max="99" style="width:74px;" /></label>',
      '  </div>',
      '  <div id="hyp-output" class="solution-panel" style="margin-top:8px;"></div>',
      '</div>',

      // 4. Rational & Logarithmic Visual Graph Sketcher (Low-Yield Quick Check)
      '<div class="card">',
      '  <div class="card-header">',
      '    <div>',
      '      <span class="badge badge-muted">LOW-YIELD QUICK CHECK · VISUAL GRAPH SKETCHER</span>',
      '      <h2 class="card-title">Rational $P(x)/Q(x)$ &amp; Logarithmic $\\log_a(g(x))$ Graph Sketcher</h2>',
      '      <p class="card-sub">Inspect VAs, HAs by degree comparison, holes, intercepts, interval test points, and the 4 shifted log key points $(1/a,-1),(1,0),(a,1),(a^2,2)$.</p>',
      '    </div>',
      '  </div>',
      '  <div class="control-row" id="graph-mode-tabs">',
      '    <button class="filter-pill active" data-gmode="rational">Rational Functions P(x)/Q(x)</button>',
      '    <button class="filter-pill" data-gmode="log">Logarithmic Functions log_a(g(x))</button>',
      '  </div>',
      '  <div id="graph-controls" class="control-row"></div>',
      '  <div class="viz-box">',
      '    <div class="svg-stage" id="graph-svg-wrap"></div>',
      '    <div id="graph-props"></div>',
      '  </div>',
      '</div>'
    ].join("\n");

    initUnitCircle();
    initTangentViz();
    initHyperbolicStepper();
    initRationalLogSketcher();
  }

  function initUnitCircle() {
    var wrap = document.getElementById("uc-svg-wrap");
    var slider = document.getElementById("uc-slider");
    var degLabel = document.getElementById("uc-deg-label");
    var stats = document.getElementById("uc-stats");

    function draw(deg) {
      deg = ((deg % 360) + 360) % 360;
      degLabel.textContent = deg + "°";
      var rad = (deg * Math.PI) / 180;
      var cx = 180, cy = 180, R = 126;
      var px = cx + R * Math.cos(rad);
      var py = cy - R * Math.sin(rad);

      var match = SPECIAL_ANGLES.find(function (a) { return a.deg === deg; });
      var cVal = Math.cos(rad);
      var sVal = Math.sin(rad);

      var dots = SPECIAL_ANGLES.map(function (a) {
        var ar = (a.deg * Math.PI) / 180;
        var dx = cx + R * Math.cos(ar);
        var dy = cy - R * Math.sin(ar);
        var isSel = a.deg === deg;
        return '<circle class="uc-dot" data-deg="' + a.deg + '" cx="' + dx.toFixed(1) + '" cy="' + dy.toFixed(1) + '" r="' + (isSel ? 7 : 4.5) + '" fill="' + (isSel ? "#38bdf8" : "#27324a") + '" stroke="' + (isSel ? "#fff" : "#8a99b5") + '" stroke-width="1.6" style="cursor:pointer" />';
      }).join("");

      // Arc path for angle indicator
      var arcR = 28;
      var ax = cx + arcR * Math.cos(rad);
      var ay = cy - arcR * Math.sin(rad);
      var largeArc = deg > 180 ? 1 : 0;
      var arcPath = deg > 0 ? "M " + (cx + arcR) + " " + cy + " A " + arcR + " " + arcR + " 0 " + largeArc + " 0 " + ax.toFixed(1) + " " + ay.toFixed(1) : "";

      wrap.innerHTML =
        '<svg viewBox="0 0 360 360">' +
        '  <rect x="0" y="0" width="360" height="360" fill="#0a0d14" rx="10" />' +
        '  <text x="275" y="42" fill="#34d399" font-size="11" font-weight="700" opacity="0.8">Q I · All +</text>' +
        '  <text x="32" y="42" fill="#38bdf8" font-size="11" font-weight="700" opacity="0.8">Q II · Sin +</text>' +
        '  <text x="30" y="330" fill="#fbbf24" font-size="11" font-weight="700" opacity="0.8">Q III · Tan +</text>' +
        '  <text x="270" y="330" fill="#a78bfa" font-size="11" font-weight="700" opacity="0.8">Q IV · Cos +</text>' +
        '  <line x1="20" y1="' + cy + '" x2="340" y2="' + cy + '" stroke="#27324a" stroke-width="1.5" />' +
        '  <line x1="' + cx + '" y1="20" x2="' + cx + '" y2="340" stroke="#27324a" stroke-width="1.5" />' +
        '  <circle cx="' + cx + '" cy="' + cy + '" r="' + R + '" fill="none" stroke="#374666" stroke-width="2" />' +
        (arcPath ? '  <path d="' + arcPath + '" fill="none" stroke="#fbbf24" stroke-width="2" />' : '') +
        '  <line x1="' + cx + '" y1="' + cy + '" x2="' + px.toFixed(1) + '" y2="' + cy + '" stroke="#38bdf8" stroke-width="3" />' +
        '  <line x1="' + px.toFixed(1) + '" y1="' + cy + '" x2="' + px.toFixed(1) + '" y2="' + py.toFixed(1) + '" stroke="#34d399" stroke-width="3" />' +
        '  <line x1="' + cx + '" y1="' + cy + '" x2="' + px.toFixed(1) + '" y2="' + py.toFixed(1) + '" stroke="#f1f5fb" stroke-width="2.2" />' +
        dots +
        '  <circle cx="' + px.toFixed(1) + '" cy="' + py.toFixed(1) + '" r="6" fill="#ff4d6d" stroke="#fff" stroke-width="2" />' +
        '  <text x="12" y="18" fill="#38bdf8" font-size="11">Blue = cos θ</text>' +
        '  <text x="102" y="18" fill="#34d399" font-size="11">Green = sin θ</text>' +
        '</svg>';

      wrap.querySelectorAll(".uc-dot").forEach(function (dot) {
        dot.addEventListener("click", function () {
          var d = parseInt(dot.getAttribute("data-deg"), 10);
          slider.value = d;
          draw(d);
        });
      });

      var fmt = function (v) { return Math.abs(v) < 1e-9 ? "0" : (Math.abs(v) > 1e6 ? "undef" : v.toFixed(3)); };
      var items = match
        ? [
            { k: "Angle (rad)", v: "$" + match.rad + "$" },
            { k: "cos θ (x)", v: "$" + match.cos + "$" },
            { k: "sin θ (y)", v: "$" + match.sin + "$" },
            { k: "tan θ", v: match.tan === "undef" ? "undef" : "$" + match.tan + "$" },
            { k: "sec θ", v: match.sec === "undef" ? "undef" : "$" + match.sec + "$" },
            { k: "csc θ", v: match.csc === "undef" ? "undef" : "$" + match.csc + "$" }
          ]
        : [
            { k: "Angle (rad)", v: rad.toFixed(3) + " rad" },
            { k: "cos θ (x)", v: fmt(cVal) },
            { k: "sin θ (y)", v: fmt(sVal) },
            { k: "tan θ", v: Math.abs(cVal) < 1e-4 ? "undef" : fmt(sVal / cVal) },
            { k: "sec θ", v: Math.abs(cVal) < 1e-4 ? "undef" : fmt(1 / cVal) },
            { k: "csc θ", v: Math.abs(sVal) < 1e-4 ? "undef" : fmt(1 / sVal) }
          ];

      stats.innerHTML = items.map(function (it) {
        return '<div class="stat-box"><div class="stat-label">' + it.k + '</div><div class="stat-val">' + it.v + '</div></div>';
      }).join("");

      if (window.FSH.renderMath) window.FSH.renderMath(stats);
    }

    slider.addEventListener("input", function () { draw(parseInt(slider.value, 10)); });
    draw(45);
  }

  function initTangentViz() {
    var fnSel = document.getElementById("tan-fn");
    var x0El = document.getElementById("tan-x0");
    var dxEl = document.getElementById("tan-dx");
    var x0Label = document.getElementById("tan-x0-val");
    var dxLabel = document.getElementById("tan-dx-val");
    var svgWrap = document.getElementById("tan-svg-wrap");
    var stats = document.getElementById("tan-stats");
    var eqs = document.getElementById("tan-eqs");

    var FUNCS = {
      cbrt: { f: function (x) { return Math.cbrt(x); }, df: function (x) { return 1 / (3 * Math.pow(Math.abs(x), 2 / 3)); }, minX: 1, maxX: 27, defX0: 8, defDx: -0.5, xRange: [0, 30], yRange: [0, 4.2] },
      sin: { f: function (x) { return Math.sin(x); }, df: function (x) { return Math.cos(x); }, minX: -3, maxX: 3, defX0: 0.5, defDx: 0.8, xRange: [-3.5, 3.5], yRange: [-1.8, 1.8] },
      sq: { f: function (x) { return 0.5 * x * x; }, df: function (x) { return x; }, minX: -2.5, maxX: 2.5, defX0: 1.0, defDx: 0.8, xRange: [-3.5, 3.5], yRange: [-1, 6] },
      exp: { f: function (x) { return Math.exp(0.5 * x); }, df: function (x) { return 0.5 * Math.exp(0.5 * x); }, minX: -2, maxX: 3, defX0: 0, defDx: 1.0, xRange: [-3, 4], yRange: [-0.5, 6.5] }
    };

    function syncPreset() {
      var cfg = FUNCS[fnSel.value];
      x0El.min = cfg.minX;
      x0El.max = cfg.maxX;
      x0El.step = fnSel.value === "cbrt" ? 0.5 : 0.1;
      x0El.value = cfg.defX0;
      dxEl.min = fnSel.value === "cbrt" ? -4 : -1.5;
      dxEl.max = fnSel.value === "cbrt" ? 4 : 1.5;
      dxEl.step = 0.1;
      dxEl.value = cfg.defDx;
      draw();
    }

    function draw() {
      var cfg = FUNCS[fnSel.value];
      var x0 = parseFloat(x0El.value);
      var dx = parseFloat(dxEl.value);
      x0Label.textContent = x0.toFixed(1);
      dxLabel.textContent = (dx >= 0 ? "+" : "") + dx.toFixed(1);

      var y0 = cfg.f(x0);
      var mT = cfg.df(x0);
      var mN = Math.abs(mT) < 1e-6 ? null : -1 / mT;
      var x1 = x0 + dx;
      var exactY1 = cfg.f(x1);
      var dy = mT * dx;
      var approxY1 = y0 + dy;
      var err = Math.abs(exactY1 - approxY1);

      var W = 380, H = 260, pad = 28;
      var xMin = cfg.xRange[0], xMax = cfg.xRange[1];
      var yMin = cfg.yRange[0], yMax = cfg.yRange[1];
      var mapX = function (x) { return pad + ((x - xMin) / (xMax - xMin)) * (W - 2 * pad); };
      var mapY = function (y) { return H - pad - ((y - yMin) / (yMax - yMin)) * (H - 2 * pad); };

      var pts = [];
      for (var i = 0; i <= 100; i++) {
        var gx = xMin + (i / 100) * (xMax - xMin);
        var gy = cfg.f(gx);
        pts.push(mapX(gx).toFixed(1) + "," + mapY(gy).toFixed(1));
      }

      // Tangent segment
      var tX1 = xMin, tY1 = y0 + mT * (tX1 - x0);
      var tX2 = xMax, tY2 = y0 + mT * (tX2 - x0);

      // Normal segment (visually orthogonal in data units)
      var nLine = "";
      if (mN !== null) {
        var nSpan = (xMax - xMin) * 0.25;
        nLine = '<line x1="' + mapX(x0 - nSpan).toFixed(1) + '" y1="' + mapY(y0 + mN * (-nSpan)).toFixed(1) + '" x2="' + mapX(x0 + nSpan).toFixed(1) + '" y2="' + mapY(y0 + mN * nSpan).toFixed(1) + '" stroke="#fbbf24" stroke-width="1.8" stroke-dasharray="5,4" />';
      } else {
        nLine = '<line x1="' + mapX(x0).toFixed(1) + '" y1="' + pad + '" x2="' + mapX(x0).toFixed(1) + '" y2="' + (H - pad) + '" stroke="#fbbf24" stroke-width="1.8" stroke-dasharray="5,4" />';
      }

      svgWrap.innerHTML =
        '<svg viewBox="0 0 ' + W + ' ' + H + '">' +
        '  <defs><clipPath id="tan-clip"><rect x="' + pad + '" y="' + pad + '" width="' + (W - 2 * pad) + '" height="' + (H - 2 * pad) + '" /></clipPath></defs>' +
        '  <rect x="0" y="0" width="' + W + '" height="' + H + '" fill="#0a0d14" rx="10" />' +
        '  <rect x="' + pad + '" y="' + pad + '" width="' + (W - 2 * pad) + '" height="' + (H - 2 * pad) + '" fill="none" stroke="#27324a" />' +
        '  <g clip-path="url(#tan-clip)">' +
        '    <line x1="' + pad + '" y1="' + mapY(0).toFixed(1) + '" x2="' + (W - pad) + '" y2="' + mapY(0).toFixed(1) + '" stroke="#27324a" stroke-width="1.2" />' +
        '    <line x1="' + mapX(0).toFixed(1) + '" y1="' + pad + '" x2="' + mapX(0).toFixed(1) + '" y2="' + (H - pad) + '" stroke="#27324a" stroke-width="1.2" />' +
        '    <polyline points="' + pts.join(" ") + '" fill="none" stroke="#f1f5fb" stroke-width="2.5" />' +
        '    <line x1="' + mapX(tX1).toFixed(1) + '" y1="' + mapY(tY1).toFixed(1) + '" x2="' + mapX(tX2).toFixed(1) + '" y2="' + mapY(tY2).toFixed(1) + '" stroke="#38bdf8" stroke-width="2" />' +
        nLine +
        '    <line x1="' + mapX(x1).toFixed(1) + '" y1="' + mapY(exactY1).toFixed(1) + '" x2="' + mapX(x1).toFixed(1) + '" y2="' + mapY(approxY1).toFixed(1) + '" stroke="#ff4d6d" stroke-width="2.5" />' +
        '    <circle cx="' + mapX(x0).toFixed(1) + '" cy="' + mapY(y0).toFixed(1) + '" r="5" fill="#38bdf8" stroke="#fff" stroke-width="1.5" />' +
        '    <circle cx="' + mapX(x1).toFixed(1) + '" cy="' + mapY(approxY1).toFixed(1) + '" r="4.5" fill="#34d399" />' +
        '    <circle cx="' + mapX(x1).toFixed(1) + '" cy="' + mapY(exactY1).toFixed(1) + '" r="4.5" fill="#ff4d6d" />' +
        '  </g>' +
        '  <text x="14" y="18" fill="#38bdf8" font-size="11">Cyan = Tangent</text>' +
        '  <text x="115" y="18" fill="#fbbf24" font-size="11">Amber = Normal</text>' +
        '  <text x="220" y="18" fill="#34d399" font-size="11">Green = Approx</text>' +
        '  <text x="312" y="18" fill="#ff4d6d" font-size="11">Red = Exact</text>' +
        '</svg>';

      stats.innerHTML =
        '<div class="stat-box"><div class="stat-label">Tangent Slope m_T</div><div class="stat-val" style="color:var(--cyan);">' + mT.toFixed(4) + '</div></div>' +
        '<div class="stat-box"><div class="stat-label">dy = f\'(x₀)dx</div><div class="stat-val">' + (dy >= 0 ? "+" : "") + dy.toFixed(4) + '</div></div>' +
        '<div class="stat-box"><div class="stat-label">Linear Approx L(x₁)</div><div class="stat-val" style="color:var(--emerald);">' + approxY1.toFixed(4) + '</div></div>' +
        '<div class="stat-box"><div class="stat-label">Exact f(x₁) · Err</div><div class="stat-val">' + exactY1.toFixed(4) + ' <span style="font-size:11px;color:var(--red);">(±' + err.toFixed(4) + ')</span></div></div>';

      var normalStr = mN === null ? "Vertical line $x = " + x0.toFixed(1) + "$" : "$y - " + y0.toFixed(2) + " = " + mN.toFixed(3) + "(x - " + x0.toFixed(1) + ")$";
      eqs.innerHTML =
        '<strong>Tangent Line:</strong> $y - ' + y0.toFixed(2) + ' = ' + mT.toFixed(3) + '(x - ' + x0.toFixed(1) + ')$<br>' +
        '<strong>Normal Line:</strong> ' + normalStr;
      if (window.FSH.renderMath) window.FSH.renderMath(eqs);
    }

    fnSel.addEventListener("change", syncPreset);
    x0El.addEventListener("input", draw);
    dxEl.addEventListener("input", draw);
    syncPreset();
  }

  function initHyperbolicStepper() {
    var fnEl = document.getElementById("hyp-fn");
    var kEl = document.getElementById("hyp-k");
    var nEl = document.getElementById("hyp-n");
    var out = document.getElementById("hyp-output");

    function update() {
      var fn = fnEl.value;
      var k = Math.max(1, Math.min(9, parseInt(kEl.value, 10) || 2));
      var n = Math.max(1, Math.min(99, parseInt(nEl.value, 10) || 1));
      var isOdd = n % 2 === 1;
      var resFn = isOdd ? (fn === "sinh" ? "cosh" : "sinh") : fn;
      var otherFn = fn === "sinh" ? "cosh" : "sinh";

      out.innerHTML =
        '<div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:10px;">' +
        '  <span class="badge ' + (isOdd ? 'badge-red' : 'badge-emerald') + '">n = ' + n + ' is ' + (isOdd ? 'ODD &rarr; SWAPS FUNCTION' : 'EVEN &rarr; STAYS SAME') + '</span>' +
        '  <span class="badge badge-muted">Zero sign oscillation! Always POSITIVE!</span>' +
        '</div>' +
        '<div style="font-size:17px;margin-bottom:10px;">$$\\frac{d^{' + n + '}}{dx^{' + n + '}}\\big[\\' + fn + '(' + k + 'x)\\big] = \\color{#ff4d6d}{' + k + '^{' + n + '}}\\' + resFn + '(' + k + 'x)$$</div>' +
        '<div class="mapping-grid">' +
        '  <span class="map-chip">$n=1$: $' + k + '\\' + otherFn + '(' + k + 'x)$</span>' +
        '  <span class="map-chip">$n=2$: $' + k + '^2\\' + fn + '(' + k + 'x)$</span>' +
        '  <span class="map-chip">$n=3$: $' + k + '^3\\' + otherFn + '(' + k + 'x)$</span>' +
        '  <span class="map-chip">$n=4$: $' + k + '^4\\' + fn + '(' + k + 'x)$</span>' +
        '</div>';
      if (window.FSH.renderMath) window.FSH.renderMath(out);
    }

    fnEl.addEventListener("change", update);
    kEl.addEventListener("input", update);
    nEl.addEventListener("input", update);
    update();
  }

  function initRationalLogSketcher() {
    var mode = "rational";
    var ratKey = "eq";
    var logBaseKey = "2";
    var logH = 0;
    var logK = 0;

    var controlsEl = document.getElementById("graph-controls");
    var svgWrap = document.getElementById("graph-svg-wrap");
    var propsEl = document.getElementById("graph-props");

    var RATIONAL_PRESETS = {
      eq: {
        label: "deg P = deg Q : f(x) = (3x + 6) / (x - 2)",
        formula: "$f(x) = \\dfrac{3x + 6}{x - 2}$",
        fn: function (x) { return (3 * x + 6) / (x - 2); },
        vas: [2],
        ha: 3,
        slant: null,
        hole: null,
        xInts: [-2],
        yInt: -3,
        domain: "$x \\ne 2$ (i.e. $(-\\infty, 2) \\cup (2, \\infty)$)",
        haRule: "$\\deg P = \\deg Q = 1 \\implies y = \\frac{3}{1} = 3$",
        testPts: [{ x: -4, y: 1, sign: "+" }, { x: 0, y: -3, sign: "-" }, { x: 4, y: 9, sign: "+" }],
        xRange: [-8, 8], yRange: [-8, 10]
      },
      lt: {
        label: "deg P < deg Q : f(x) = (x + 1) / (x² - 4)",
        formula: "$f(x) = \\dfrac{x + 1}{x^2 - 4} = \\dfrac{x + 1}{(x - 2)(x + 2)}$",
        fn: function (x) { return (x + 1) / (x * x - 4); },
        vas: [-2, 2],
        ha: 0,
        slant: null,
        hole: null,
        xInts: [-1],
        yInt: -0.25,
        domain: "$x \\ne -2, 2$",
        haRule: "$\\deg P (1) < \\deg Q (2) \\implies y = 0$ ($x$-axis!)",
        testPts: [{ x: -3, y: -0.4, sign: "-" }, { x: -1.5, y: 0.29, sign: "+" }, { x: 0, y: -0.25, sign: "-" }, { x: 3, y: 0.8, sign: "+" }],
        xRange: [-6, 6], yRange: [-5, 5]
      },
      hole: {
        label: "Removable Hole + HA : f(x) = (2x² - 2) / (x² - 2x - 3)",
        formula: "$f(x) = \\dfrac{2(x - 1)\\cancel{(x + 1)}}{(x - 3)\\cancel{(x + 1)}}$",
        fn: function (x) { return (2 * (x - 1)) / (x - 3); },
        vas: [3],
        ha: 2,
        slant: null,
        hole: { x: -1, y: 1 },
        xInts: [1],
        yInt: 2 / 3,
        domain: "$x \\ne -1, 3$ (Hole at $x=-1$; VA at $x=3$)",
        haRule: "$\\deg P = \\deg Q = 2 \\implies y = \\frac{2}{1} = 2$",
        testPts: [{ x: 0, y: 0.67, sign: "+" }, { x: 2, y: -2, sign: "-" }, { x: 5, y: 4, sign: "+" }],
        xRange: [-5, 9], yRange: [-6, 8]
      },
      gt: {
        label: "deg P > deg Q (Slant) : f(x) = (x² - 1) / (x - 2)",
        formula: "$f(x) = \\dfrac{x^2 - 1}{x - 2} = x + 2 + \\dfrac{3}{x - 2}$",
        fn: function (x) { return (x * x - 1) / (x - 2); },
        vas: [2],
        ha: null,
        slant: function (x) { return x + 2; },
        hole: null,
        xInts: [-1, 1],
        yInt: 0.5,
        domain: "$x \\ne 2$",
        haRule: "$\\deg P (2) > \\deg Q (1) \\implies$ <strong>No HA</strong>; Slant asymptote $y = x + 2$",
        testPts: [{ x: -2, y: -0.75, sign: "-" }, { x: 0, y: 0.5, sign: "+" }, { x: 1.5, y: -2.5, sign: "-" }, { x: 4, y: 7.5, sign: "+" }],
        xRange: [-6, 8], yRange: [-8, 12]
      }
    };

    var LOG_BASES = {
      "2": { a: 2, name: "log₂(x - h) + k", tex: "\\log_2", inc: true },
      "e": { a: Math.E, name: "ln(x - h) + k  (a = e ≈ 2.72)", tex: "\\ln", inc: true },
      "10": { a: 10, name: "log₁₀(x - h) + k", tex: "\\log_{10}", inc: true },
      "0.5": { a: 0.5, name: "log_{1/2}(x - h) + k  (0 < a < 1)", tex: "\\log_{1/2}", inc: false },
      "0.3333": { a: 1 / 3, name: "log_{1/3}(x - h) + k  (0 < a < 1)", tex: "\\log_{1/3}", inc: false }
    };

    function renderControls() {
      if (mode === "rational") {
        controlsEl.innerHTML =
          '<label class="field-label" style="margin:0;">Preset Case:</label>' +
          '<select id="rat-preset" class="select" style="flex:1;min-width:260px;">' +
          Object.keys(RATIONAL_PRESETS).map(function (k) {
            return '<option value="' + k + '"' + (k === ratKey ? " selected" : "") + '>' + RATIONAL_PRESETS[k].label + '</option>';
          }).join("") +
          '</select>';
        controlsEl.querySelector("#rat-preset").addEventListener("change", function (e) {
          ratKey = e.target.value;
          draw();
        });
      } else {
        controlsEl.innerHTML =
          '<div style="flex:1;min-width:200px;"><label class="field-label">Base $a$</label>' +
          '<select id="log-base" class="select" style="width:100%;">' +
          Object.keys(LOG_BASES).map(function (k) {
            return '<option value="' + k + '"' + (k === logBaseKey ? " selected" : "") + '>' + LOG_BASES[k].name + '</option>';
          }).join("") +
          '</select></div>' +
          '<div style="flex:1;min-width:140px;"><label class="field-label">Horizontal Shift $h$ (VA $x=h$): <strong id="log-h-lbl">' + logH + '</strong></label>' +
          '<input id="log-h" type="range" class="slider" min="-3" max="3" step="1" value="' + logH + '" /></div>' +
          '<div style="flex:1;min-width:140px;"><label class="field-label">Vertical Shift $k$: <strong id="log-k-lbl">' + logK + '</strong></label>' +
          '<input id="log-k" type="range" class="slider" min="-2" max="2" step="1" value="' + logK + '" /></div>';
        controlsEl.querySelector("#log-base").addEventListener("change", function (e) { logBaseKey = e.target.value; draw(); });
        controlsEl.querySelector("#log-h").addEventListener("input", function (e) { logH = parseInt(e.target.value, 10); document.getElementById("log-h-lbl").textContent = logH; draw(); });
        controlsEl.querySelector("#log-k").addEventListener("input", function (e) { logK = parseInt(e.target.value, 10); document.getElementById("log-k-lbl").textContent = logK; draw(); });
        if (window.FSH.renderMath) window.FSH.renderMath(controlsEl);
      }
    }

    function draw() {
      var W = 400, H = 280, pad = 28;
      if (mode === "rational") {
        var p = RATIONAL_PRESETS[ratKey];
        var xMin = p.xRange[0], xMax = p.xRange[1], yMin = p.yRange[0], yMax = p.yRange[1];
        var mx = function (x) { return pad + ((x - xMin) / (xMax - xMin)) * (W - 2 * pad); };
        var my = function (y) { return H - pad - ((y - yMin) / (yMax - yMin)) * (H - 2 * pad); };

        // Plot branches cleanly split across VAs & large jumps
        var paths = [];
        var seg = [];
        var steps = 320;
        for (var i = 0; i <= steps; i++) {
          var x = xMin + (i / steps) * (xMax - xMin);
          var nearVA = p.vas.some(function (v) { return Math.abs(x - v) < 0.08; });
          var nearHole = p.hole && Math.abs(x - p.hole.x) < 0.08;
          if (nearVA || nearHole) {
            if (seg.length > 1) paths.push(seg.join(" "));
            seg = [];
            continue;
          }
          var y = p.fn(x);
          if (!isFinite(y) || y < yMin - 4 || y > yMax + 4) {
            if (seg.length > 1) paths.push(seg.join(" "));
            seg = [];
            continue;
          }
          seg.push(mx(x).toFixed(1) + "," + my(y).toFixed(1));
        }
        if (seg.length > 1) paths.push(seg.join(" "));

        var vaLines = p.vas.map(function (v) {
          return '<line x1="' + mx(v).toFixed(1) + '" y1="' + pad + '" x2="' + mx(v).toFixed(1) + '" y2="' + (H - pad) + '" stroke="#ff4d6d" stroke-width="2" stroke-dasharray="5,4" />';
        }).join("");

        var haLine = "";
        if (p.ha !== null) {
          haLine = '<line x1="' + pad + '" y1="' + my(p.ha).toFixed(1) + '" x2="' + (W - pad) + '" y2="' + my(p.ha).toFixed(1) + '" stroke="#fbbf24" stroke-width="2" stroke-dasharray="5,4" />';
        } else if (p.slant) {
          haLine = '<line x1="' + mx(xMin).toFixed(1) + '" y1="' + my(p.slant(xMin)).toFixed(1) + '" x2="' + mx(xMax).toFixed(1) + '" y2="' + my(p.slant(xMax)).toFixed(1) + '" stroke="#fbbf24" stroke-width="2" stroke-dasharray="5,4" />';
        }

        var intDots = p.xInts.map(function (xi) {
          return '<circle cx="' + mx(xi).toFixed(1) + '" cy="' + my(0).toFixed(1) + '" r="4.8" fill="#34d399" stroke="#fff" stroke-width="1.4" />';
        }).join("") + '<circle cx="' + mx(0).toFixed(1) + '" cy="' + my(p.yInt).toFixed(1) + '" r="4.8" fill="#34d399" stroke="#fff" stroke-width="1.4" />';

        var holeSvg = p.hole
          ? '<circle cx="' + mx(p.hole.x).toFixed(1) + '" cy="' + my(p.hole.y).toFixed(1) + '" r="5.5" fill="#0a0d14" stroke="#ff4d6d" stroke-width="2.4" />'
          : '';

        var testSvg = p.testPts.map(function (tp) {
          if (tp.y < yMin || tp.y > yMax) return "";
          return '<circle cx="' + mx(tp.x).toFixed(1) + '" cy="' + my(tp.y).toFixed(1) + '" r="3.6" fill="#a78bfa" />' +
            '<text x="' + (mx(tp.x) + 5).toFixed(1) + '" y="' + (my(tp.y) - 5).toFixed(1) + '" fill="#a78bfa" font-size="10" font-weight="700">(' + tp.sign + ')</text>';
        }).join("");

        svgWrap.innerHTML =
          '<svg viewBox="0 0 ' + W + ' ' + H + '">' +
          '  <defs><clipPath id="rat-clip"><rect x="' + pad + '" y="' + pad + '" width="' + (W - 2 * pad) + '" height="' + (H - 2 * pad) + '" /></clipPath></defs>' +
          '  <rect x="0" y="0" width="' + W + '" height="' + H + '" fill="#0a0d14" rx="10" />' +
          '  <rect x="' + pad + '" y="' + pad + '" width="' + (W - 2 * pad) + '" height="' + (H - 2 * pad) + '" fill="none" stroke="#27324a" />' +
          '  <g clip-path="url(#rat-clip)">' +
          '    <line x1="' + pad + '" y1="' + my(0).toFixed(1) + '" x2="' + (W - pad) + '" y2="' + my(0).toFixed(1) + '" stroke="#374666" stroke-width="1.2" />' +
          '    <line x1="' + mx(0).toFixed(1) + '" y1="' + pad + '" x2="' + mx(0).toFixed(1) + '" y2="' + (H - pad) + '" stroke="#374666" stroke-width="1.2" />' +
          vaLines + haLine +
          paths.map(function (pts) { return '<polyline points="' + pts + '" fill="none" stroke="#38bdf8" stroke-width="2.5" />'; }).join("") +
          intDots + holeSvg + testSvg +
          '  </g>' +
          '  <text x="14" y="18" fill="#ff4d6d" font-size="10.5">Red = VA / Hole</text>' +
          '  <text x="122" y="18" fill="#fbbf24" font-size="10.5">Amber = HA / Slant</text>' +
          '  <text x="242" y="18" fill="#34d399" font-size="10.5">Green = Intercepts</text>' +
          '</svg>';

        propsEl.innerHTML =
          '<div class="solution-stage"><span class="stage-label">Function &amp; Domain</span><div>' + p.formula + ' &nbsp;|&nbsp; Domain: ' + p.domain + '</div></div>' +
          '<div class="solution-stage"><span class="stage-label stage-diff">Vertical Asymptote(s) &amp; Holes</span><div>VA: $x = ' + p.vas.join(",\\; x = ") + '$' + (p.hole ? ' &nbsp;|&nbsp; <strong>Hole:</strong> $(' + p.hole.x + ', ' + p.hole.y + ')$' : ' &nbsp;|&nbsp; No holes') + '</div></div>' +
          '<div class="solution-stage"><span class="stage-label stage-trap">Horizontal / Slant Asymptote</span><div>' + p.haRule + '</div></div>' +
          '<div class="solution-stage"><span class="stage-label stage-final">Intercepts &amp; Interval Test Points</span><div>$x$-int: ' + p.xInts.map(function (v) { return '$(' + v + ', 0)$'; }).join(", ") + ' &nbsp;|&nbsp; $y$-int: $(0, ' + p.yInt.toFixed(2) + ')$<br>Test points: ' + p.testPts.map(function (t) { return '$f(' + t.x + ')=' + t.y + '\\;(' + t.sign + ')$'; }).join(" · ") + '</div></div>';
      } else {
        var b = LOG_BASES[logBaseKey];
        var a = b.a;
        var xMinL = -4, xMaxL = 12, yMinL = -4.5, yMaxL = 4.5;
        var mxL = function (x) { return pad + ((x - xMinL) / (xMaxL - xMinL)) * (W - 2 * pad); };
        var myL = function (y) { return H - pad - ((y - yMinL) / (yMaxL - yMinL)) * (H - 2 * pad); };

        var ptsL = [];
        for (var j = 0; j <= 300; j++) {
          var xl = logH + 0.02 + (j / 300) * (xMaxL - (logH + 0.02));
          var yl = Math.log(xl - logH) / Math.log(a) + logK;
          if (isFinite(yl) && yl >= yMinL - 1 && yl <= yMaxL + 1) {
            ptsL.push(mxL(xl).toFixed(1) + "," + myL(yl).toFixed(1));
          }
        }

        // 4 canonical key points shifted by (h, k)
        var rawKeys = [
          { lbl: "(1/a, -1)", px: 1 / a + logH, py: -1 + logK },
          { lbl: "(1, 0)", px: 1 + logH, py: 0 + logK },
          { lbl: "(a, 1)", px: a + logH, py: 1 + logK },
          { lbl: "(a², 2)", px: a * a + logH, py: 2 + logK }
        ];

        var keyDots = rawKeys.map(function (kp) {
          if (kp.px < xMinL || kp.px > xMaxL || kp.py < yMinL || kp.py > yMaxL) return "";
          return '<circle cx="' + mxL(kp.px).toFixed(1) + '" cy="' + myL(kp.py).toFixed(1) + '" r="4.8" fill="#34d399" stroke="#fff" stroke-width="1.4" />' +
            '<text x="' + (mxL(kp.px) + 6).toFixed(1) + '" y="' + (myL(kp.py) - 6).toFixed(1) + '" fill="#34d399" font-size="9.5" font-weight="700">(' + kp.px.toFixed(2).replace(/\.00$/, "") + ', ' + kp.py + ')</text>';
        }).join("");

        var vaX = mxL(logH);
        var forbiddenW = Math.max(0, vaX - pad);

        svgWrap.innerHTML =
          '<svg viewBox="0 0 ' + W + ' ' + H + '">' +
          '  <defs><clipPath id="log-clip"><rect x="' + pad + '" y="' + pad + '" width="' + (W - 2 * pad) + '" height="' + (H - 2 * pad) + '" /></clipPath></defs>' +
          '  <rect x="0" y="0" width="' + W + '" height="' + H + '" fill="#0a0d14" rx="10" />' +
          '  <rect x="' + pad + '" y="' + pad + '" width="' + (W - 2 * pad) + '" height="' + (H - 2 * pad) + '" fill="none" stroke="#27324a" />' +
          '  <g clip-path="url(#log-clip)">' +
          '    <rect x="' + pad + '" y="' + pad + '" width="' + forbiddenW.toFixed(1) + '" height="' + (H - 2 * pad) + '" fill="rgba(255,77,109,0.10)" />' +
          '    <line x1="' + pad + '" y1="' + myL(0).toFixed(1) + '" x2="' + (W - pad) + '" y2="' + myL(0).toFixed(1) + '" stroke="#374666" stroke-width="1.2" />' +
          '    <line x1="' + mxL(0).toFixed(1) + '" y1="' + pad + '" x2="' + mxL(0).toFixed(1) + '" y2="' + (H - pad) + '" stroke="#374666" stroke-width="1.2" />' +
          '    <line x1="' + vaX.toFixed(1) + '" y1="' + pad + '" x2="' + vaX.toFixed(1) + '" y2="' + (H - pad) + '" stroke="#ff4d6d" stroke-width="2.2" stroke-dasharray="5,4" />' +
          '    <polyline points="' + ptsL.join(" ") + '" fill="none" stroke="#a78bfa" stroke-width="2.8" />' +
          keyDots +
          '  </g>' +
          '  <text x="14" y="18" fill="#ff4d6d" font-size="10.5">Red Shaded = Undefined (g(x) ≤ 0) · VA x = ' + logH + '</text>' +
          '  <text x="275" y="18" fill="#34d399" font-size="10.5">Green = 4 Key Pts</text>' +
          '</svg>';

        var shiftStr = logH === 0 ? "x" : (logH > 0 ? "x - " + logH : "x + " + Math.abs(logH));
        var kStr = logK === 0 ? "" : (logK > 0 ? " + " + logK : " - " + Math.abs(logK));
        propsEl.innerHTML =
          '<div class="solution-stage"><span class="stage-label">Function &amp; Monotonicity</span><div>$y = ' + b.tex + '(' + shiftStr + ')' + kStr + '$ &nbsp; <span class="badge ' + (b.inc ? 'badge-emerald' : 'badge-amber') + '">' + (b.inc ? 'INCREASING (a > 1)' : 'DECREASING (0 < a < 1)') + '</span></div></div>' +
          '<div class="solution-stage"><span class="stage-label stage-diff">Domain, Range &amp; Vertical Asymptote</span><div>Domain: $(' + logH + ', \\infty)$ ($' + shiftStr + ' > 0$) &nbsp;|&nbsp; Range: $(-\\infty, \\infty)$ &nbsp;|&nbsp; VA: $x = ' + logH + '$</div></div>' +
          '<div class="solution-stage"><span class="stage-label stage-final">Transformed Key Anchor Points</span><div class="mapping-grid">' +
          rawKeys.map(function (kp) {
            return '<span class="map-chip">' + kp.lbl + ' &rarr; $(' + kp.px.toFixed(2).replace(/\.00$/, "") + ',\\; ' + kp.py + ')$</span>';
          }).join("") +
          '</div></div>';
      }

      if (window.FSH.renderMath) window.FSH.renderMath(propsEl);
    }

    document.querySelectorAll("#graph-mode-tabs .filter-pill").forEach(function (btn) {
      btn.addEventListener("click", function () {
        document.querySelectorAll("#graph-mode-tabs .filter-pill").forEach(function (b) { b.classList.remove("active"); });
        btn.classList.add("active");
        mode = btn.getAttribute("data-gmode");
        renderControls();
        draw();
      });
    });

    renderControls();
    draw();
  }

  // =========================================================================
  // 2. CHEMISTRY VISUALIZERS
  // =========================================================================
  var CELLS = {
    sc: {
      name: "Simple Cubic (SC)", z: 1, cn: 6, apf: "52.4%",
      edgeFormula: "$a = 2r$",
      steps: [
        "<strong>1. Count Atoms ($z$):</strong> 8 corners $\\times \\frac{1}{8} = \\mathbf{1}$ atom/cell.",
        "<strong>2. Coordination Number:</strong> Each atom touches <strong>6</strong> nearest neighbors ($\\pm x, \\pm y, \\pm z$).",
        "<strong>3. Edge–Radius Geometry:</strong> Atoms touch directly along the cube edge &rarr; $a = 2r$.",
        "<strong>4. Packing Efficiency (APF):</strong> $\\dfrac{1 \\cdot \\frac{4}{3}\\pi r^3}{(2r)^3} = \\dfrac{\\pi}{6} = \\mathbf{52.4\\%}$.",
        "<strong>5. Density Formula:</strong> $\\rho = \\dfrac{1 \\cdot M}{N_A (2r)^3}$ (convert $r$ to <strong>cm</strong> first!)."
      ],
      edgeFromR: function (r) { return 2 * r; }
    },
    bcc: {
      name: "Body-Centered Cubic (BCC)", z: 2, cn: 8, apf: "68.0%",
      edgeFormula: "$a = \\dfrac{4r}{\\sqrt{3}}$",
      steps: [
        "<strong>1. Count Atoms ($z$):</strong> 8 corners $\\times \\frac{1}{8} + 1$ body center $= \\mathbf{2}$ atoms/cell.",
        "<strong>2. Coordination Number:</strong> Center atom touches all <strong>8</strong> corners ($CN = 8$).",
        "<strong>3. Edge–Radius Geometry:</strong> Atoms touch along the <strong>body diagonal</strong> ($\\sqrt{3}a = 4r \\implies a = \\frac{4r}{\\sqrt{3}}$).",
        "<strong>4. Packing Efficiency (APF):</strong> $\\dfrac{2 \\cdot \\frac{4}{3}\\pi r^3}{(4r/\\sqrt{3})^3} = \\mathbf{68.0\\%}$.",
        "<strong>5. Density Formula:</strong> $\\rho = \\dfrac{2 \\cdot M}{N_A a^3}$ (e.g., $\\alpha$-Fe, Cr, W, Na)."
      ],
      edgeFromR: function (r) { return (4 * r) / Math.sqrt(3); }
    },
    fcc: {
      name: "Face-Centered Cubic (FCC)", z: 4, cn: 12, apf: "74.0%",
      edgeFormula: "$a = 2\\sqrt{2}\\,r$",
      steps: [
        "<strong>1. Count Atoms ($z$):</strong> 8 corners $\\times \\frac{1}{8} + 6$ faces $\\times \\frac{1}{2} = \\mathbf{4}$ atoms/cell.",
        "<strong>2. Coordination Number:</strong> Closest-packed cubic cell &rarr; <strong>$CN = 12$</strong>.",
        "<strong>3. Edge–Radius Geometry:</strong> Atoms touch along the <strong>face diagonal</strong> ($\\sqrt{2}a = 4r \\implies a = 2\\sqrt{2}\\,r$).",
        "<strong>4. Packing Efficiency (APF):</strong> $\\dfrac{4 \\cdot \\frac{4}{3}\\pi r^3}{(2\\sqrt{2}\\,r)^3} = \\mathbf{74.0\\%}$ (maximum for equal spheres!).",
        "<strong>5. Density Formula:</strong> $\\rho = \\dfrac{4 \\cdot M}{N_A a^3}$ (e.g., Cu, Al, Au, Ag)."
      ],
      edgeFromR: function (r) { return 2 * Math.SQRT2 * r; }
    },
    nacl: {
      name: "Ionic NaCl (Rock Salt)", z: 4, cn: "6:6", apf: "Ionic",
      edgeFormula: "$a = 2(r_+ + r_-)$",
      steps: [
        "<strong>1. Count Formula Units ($z$):</strong> $\\text{Cl}^-$ (FCC: $8\\times\\frac{1}{8} + 6\\times\\frac{1}{2} = 4$) + $\\text{Na}^+$ (12 edges $\\times\\frac{1}{4} + 1$ body $= 4$) &rarr; <strong>$z = 4$ NaCl units</strong>.",
        "<strong>2. Coordination Number:</strong> Each $\\text{Na}^+$ touches 6 $\\text{Cl}^-$ and vice versa (<strong>$CN = 6:6$</strong>).",
        "<strong>3. Edge–Radius Geometry:</strong> Opposite ions touch along the cube edge &rarr; $a = 2(r_{\\text{Na}^+} + r_{\\text{Cl}^-})$.",
        "<strong>4. Key Solid-State Property:</strong> Insulator as a solid; conducts electricity ONLY when molten or aqueous!",
        "<strong>5. Density Formula:</strong> $\\rho = \\dfrac{4 \\cdot M_{\\text{NaCl}}}{N_A a^3}$ (remember $M_{\\text{NaCl}} = 58.44\\text{ g/mol}$)."
      ],
      edgeFromR: function (r) { return 2 * r; }
    }
  };

  var ORGANIC_MODELS = [
    {
      name: "4-isopropyl-2-methylheptane",
      molecular: "$\\text{C}_{11}\\text{H}_{24}$",
      condensed: "$\\text{CH}_3\\text{CH(CH}_3)\\text{CH}_2\\text{CH[CH(CH}_3)_2]\\text{CH}_2\\text{CH}_2\\text{CH}_3$",
      hyb: "All 11 carbons are $sp^3$ ($109.5^\\circ$, tetrahedral)",
      rule: "Longest chain = 7 (heptane). Number left-to-right for (2,4) over (4,6). Alphabetize <strong>i</strong>sopropyl before <strong>m</strong>ethyl!",
      svg: '<svg viewBox="0 0 320 120"><polyline points="22,78 62,52 102,78 142,52 182,78 222,52 262,78" fill="none" stroke="#c5d0e3" stroke-width="3"/><line x1="62" y1="52" x2="62" y2="20" stroke="#38bdf8" stroke-width="3"/><line x1="142" y1="52" x2="142" y2="24" stroke="#fbbf24" stroke-width="3"/><line x1="142" y1="24" x2="118" y2="10" stroke="#fbbf24" stroke-width="3"/><line x1="142" y1="24" x2="166" y2="10" stroke="#fbbf24" stroke-width="3"/><g class="hyb-tags"><text x="52" y="14" fill="#38bdf8" font-size="10" font-family="monospace">sp3</text><text x="172" y="14" fill="#fbbf24" font-size="10" font-family="monospace">isopropyl (sp3)</text><text x="18" y="98" fill="#8a99b5" font-size="10" font-family="monospace">1</text><text x="58" y="98" fill="#38bdf8" font-size="10" font-family="monospace">2</text><text x="138" y="98" fill="#fbbf24" font-size="10" font-family="monospace">4</text><text x="258" y="98" fill="#8a99b5" font-size="10" font-family="monospace">7</text></g></svg>'
    },
    {
      name: "1-sec-butyl-3-methylcyclohexane",
      molecular: "$\\text{C}_{11}\\text{H}_{22}$ (cycloalkane: $C_nH_{2n}$)",
      condensed: "Cyclohexane ring with C1: $-\\text{CH(CH}_3)\\text{CH}_2\\text{CH}_3$ &amp; C3: $-\\text{CH}_3$",
      hyb: "All 11 carbons are $sp^3$ (1 ring = 1 degree of unsaturation)",
      rule: "1,3 beats 1,5. Alphabetize <em>sec</em>-<strong>b</strong>utyl under <strong>b</strong> (ignore <em>sec-</em>) &rarr; beats <strong>m</strong>ethyl, so <em>sec</em>-butyl gets C-1!",
      svg: '<svg viewBox="0 0 280 125"><polygon points="56,42 98,24 140,42 140,84 98,102 56,84" fill="none" stroke="#c5d0e3" stroke-width="3"/><line x1="98" y1="24" x2="98" y2="5" stroke="#38bdf8" stroke-width="3"/><line x1="140" y1="84" x2="174" y2="98" stroke="#34d399" stroke-width="3"/><line x1="174" y1="98" x2="206" y2="82" stroke="#34d399" stroke-width="3"/><line x1="206" y1="82" x2="238" y2="96" stroke="#34d399" stroke-width="3"/><line x1="174" y1="98" x2="174" y2="120" stroke="#34d399" stroke-width="3"/><g class="hyb-tags"><text x="106" y="16" fill="#38bdf8" font-size="10" font-family="monospace">C3 methyl (sp3)</text><text x="148" y="76" fill="#34d399" font-size="10" font-family="monospace">C1 sec-butyl</text></g></svg>'
    },
    {
      name: "trans-2-butene (Geometric Isomer)",
      molecular: "$\\text{C}_4\\text{H}_8$ (alkene: $C_nH_{2n}$)",
      condensed: "$\\text{CH}_3\\text{CH}=\\text{CHCH}_3$ (methyl groups on OPPOSITE sides)",
      hyb: "2 internal $C=C$ carbons are $sp^2$ ($120^\\circ$); 2 terminal $-\\text{CH}_3$ are $sp^3$ ($109.5^\\circ$)",
      rule: "Restricted rotation about $C=C$, and each double-bond C bears two DIFFERENT groups ($\\text{H}$ and $\\text{CH}_3$) &rarr; valid cis/trans pair!",
      svg: '<svg viewBox="0 0 280 110"><line x1="96" y1="52" x2="180" y2="52" stroke="#fbbf24" stroke-width="3"/><line x1="96" y1="60" x2="180" y2="60" stroke="#fbbf24" stroke-width="3"/><line x1="96" y1="56" x2="54" y2="24" stroke="#34d399" stroke-width="3"/><line x1="180" y1="56" x2="222" y2="88" stroke="#34d399" stroke-width="3"/><g class="hyb-tags"><text x="86" y="42" fill="#fbbf24" font-size="11" font-weight="700" font-family="monospace">sp2</text><text x="168" y="42" fill="#fbbf24" font-size="11" font-weight="700" font-family="monospace">sp2</text><text x="20" y="24" fill="#38bdf8" font-size="11" font-family="monospace">sp3 (CH3)</text><text x="225" y="92" fill="#38bdf8" font-size="11" font-family="monospace">sp3 (CH3)</text></g></svg>'
    },
    {
      name: "Propanenitrile (Linear sp Carbon!)",
      molecular: "$\\text{C}_3\\text{H}_5\\text{N}$",
      condensed: "$\\text{CH}_3\\text{CH}_2\\text{C}\\equiv\\text{N}$",
      hyb: "C-1 ($-C\\equiv N$) is <strong>$sp$</strong> (linear, $180^\\circ$, $2\\sigma+2\\pi$); C-2 &amp; C-3 are $sp^3$",
      rule: "Remember the carbon inside $-\\text{C}\\equiv\\text{N}$ counts as C-1 of the parent chain (3 carbons total = propane + nitrile)!",
      svg: '<svg viewBox="0 0 280 100"><line x1="28" y1="68" x2="78" y2="44" stroke="#c5d0e3" stroke-width="3"/><line x1="78" y1="44" x2="136" y2="44" stroke="#c5d0e3" stroke-width="3"/><line x1="138" y1="38" x2="206" y2="38" stroke="#34d399" stroke-width="2.4"/><line x1="138" y1="44" x2="206" y2="44" stroke="#34d399" stroke-width="2.4"/><line x1="138" y1="50" x2="206" y2="50" stroke="#34d399" stroke-width="2.4"/><text x="212" y="50" fill="#34d399" font-size="16" font-weight="700" font-family="monospace">N</text><g class="hyb-tags"><text x="16" y="86" fill="#38bdf8" font-size="11" font-family="monospace">C3 sp3</text><text x="64" y="32" fill="#38bdf8" font-size="11" font-family="monospace">C2 sp3</text><text x="122" y="72" fill="#34d399" font-size="11" font-weight="700" font-family="monospace">C1 sp (180°)</text></g></svg>'
    },
    {
      name: "Ethanoic Acid vs. Ethyl Ethanoate",
      molecular: "$\\text{C}_2\\text{H}_4\\text{O}_2$ (Acid) vs $\\text{C}_4\\text{H}_8\\text{O}_2$ (Ester)",
      condensed: "$\\text{CH}_3\\text{COOH}$ (H-bond dimer, BP $118^\\circ\\text{C}$) vs $\\text{CH}_3\\text{COOCH}_2\\text{CH}_3$ (no O-H, BP $77^\\circ\\text{C}$)",
      hyb: "Carbonyl carbon ($C=O$) is $sp^2$ ($120^\\circ$); methyl/ethyl carbons are $sp^3$",
      rule: "Carboxylic acid ($-\\text{COOH}$) forms strong H-bond dimers &rarr; MUCH higher BP than a heavier ester ($-\\text{COOR}'$)!",
      svg: '<svg viewBox="0 0 280 105"><line x1="22" y1="74" x2="76" y2="48" stroke="#c5d0e3" stroke-width="3"/><line x1="73" y1="48" x2="73" y2="18" stroke="#ff4d6d" stroke-width="2.4"/><line x1="79" y1="48" x2="79" y2="18" stroke="#ff4d6d" stroke-width="2.4"/><line x1="76" y1="48" x2="114" y2="68" stroke="#ff4d6d" stroke-width="3"/><text x="70" y="14" fill="#ff4d6d" font-size="13" font-weight="700" font-family="monospace">O</text><text x="118" y="74" fill="#ff4d6d" font-size="14" font-weight="700" font-family="monospace">OH</text><g class="hyb-tags"><text x="64" y="88" fill="#fbbf24" font-size="11" font-weight="700" font-family="monospace">C=O: sp2</text><text x="165" y="46" fill="#c5d0e3" font-size="11" font-family="monospace">H-bond dimer</text><text x="165" y="64" fill="#ff4d6d" font-size="11" font-weight="700" font-family="monospace">Highest BP!</text></g></svg>'
    }
  ];

  function renderChemVisualizers(container) {
    container.innerHTML = [
      // 1. Mod 11 Cubic Unit Cell SVG + Stepper + Density Trap Calculator
      '<div class="card">',
      '  <div class="card-header">',
      '    <div>',
      '      <span class="badge badge-emerald">MODULE 11 · INTERACTIVE 3D-PROJECTED SVG</span>',
      '      <h2 class="card-title">Cubic Unit Cell Viewer (SC / BCC / FCC / NaCl) &amp; Density Unit-Trap Calculator</h2>',
      '      <p class="card-sub">Switch crystal lattices, toggle touching-axis geometry, step through derivations, and test pm/nm/Å &rarr; cm density conversions.</p>',
      '    </div>',
      '  </div>',
      '  <div class="control-row" id="cell-tabs">',
      '    <button class="filter-pill chem active" data-cell="sc">Simple Cubic (SC)</button>',
      '    <button class="filter-pill chem" data-cell="bcc">Body-Centered (BCC)</button>',
      '    <button class="filter-pill chem" data-cell="fcc">Face-Centered (FCC)</button>',
      '    <button class="filter-pill chem" data-cell="nacl">Ionic NaCl (Rock Salt)</button>',
      '    <label style="margin-left:auto;font-size:13px;cursor:pointer;display:flex;align-items:center;gap:6px;">',
      '      <input type="checkbox" id="cell-show-diag" checked /> Show Touching Axis $a(r)$',
      '    </label>',
      '  </div>',
      '  <div class="viz-box">',
      '    <div>',
      '      <div class="svg-stage" id="cell-svg-wrap"></div>',
      '      <div class="stat-grid" id="cell-stats"></div>',
      '    </div>',
      '    <div>',
      '      <h3 style="margin:0 0 8px;font-size:15px;">Formula Derivation Stepper</h3>',
      '      <div id="cell-stepper"></div>',
      '      <div class="card" style="background:var(--bg-0);margin:14px 0 0;padding:14px;">',
      '        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:10px;">',
      '          <strong style="font-size:14px;color:var(--emerald);">Cubic Density &amp; Unit-Trap Calculator</strong>',
      '          <div style="display:flex;gap:5px;flex-wrap:wrap;">',
      '            <button class="btn btn-xs btn-outline" id="preset-cu">Cu (FCC, pm)</button>',
      '            <button class="btn btn-xs btn-outline" id="preset-fe">Fe (BCC, Å)</button>',
      '            <button class="btn btn-xs btn-outline" id="preset-nacl">NaCl (nm)</button>',
      '          </div>',
      '        </div>',
      '        <div class="grid-2" style="gap:10px;">',
      '          <div><label class="field-label">Lattice</label><select id="den-type" class="select" style="width:100%;"><option value="sc">SC (z=1)</option><option value="bcc">BCC (z=2)</option><option value="fcc" selected>FCC (z=4)</option><option value="nacl">NaCl (z=4)</option></select></div>',
      '          <div><label class="field-label">Molar Mass M (g/mol)</label><input id="den-m" type="number" step="0.01" class="input" style="width:100%;" value="63.55" /></div>',
      '          <div><label class="field-label">Given Dimension</label><select id="den-dim-mode" class="select" style="width:100%;"><option value="r" selected>Atomic Radius r</option><option value="a">Edge Length a</option></select></div>',
      '          <div style="display:flex;gap:6px;"><div style="flex:1;"><label class="field-label">Value</label><input id="den-val" type="number" step="0.001" class="input" style="width:100%;" value="128" /></div><div style="width:76px;"><label class="field-label">Unit</label><select id="den-unit" class="select" style="width:100%;"><option value="pm" selected>pm</option><option value="nm">nm</option><option value="A">Å</option><option value="cm">cm</option></select></div></div>',
      '        </div>',
      '        <div id="den-output" class="trap-box" style="margin-top:12px;"></div>',
      '      </div>',
      '    </div>',
      '  </div>',
      '</div>',

      // 2. Mod 13 Organic Molecular/Condensed/Skeletal SVG Translator
      '<div class="card">',
      '  <div class="card-header">',
      '    <div>',
      '      <span class="badge badge-violet">MODULE 13 · ORGANIC STRUCTURE TRANSLATOR</span>',
      '      <h2 class="card-title">Molecular / Condensed / Skeletal SVG &amp; Hybridization Inspector</h2>',
      '      <p class="card-sub">Switch structures and toggle hybridization badges to connect bond-line drawings to IUPAC naming and IMFs.</p>',
      '    </div>',
      '  </div>',
      '  <div class="control-row">',
      '    <select id="org-select" class="select" style="min-width:260px;"></select>',
      '    <label style="font-size:13px;cursor:pointer;display:flex;align-items:center;gap:6px;"><input type="checkbox" id="org-show-hyb" checked /> Show Hybridization &amp; Numbering Overlay</label>',
      '  </div>',
      '  <div class="viz-box">',
      '    <div class="svg-stage" id="org-svg-wrap"></div>',
      '    <div id="org-info"></div>',
      '  </div>',
      '</div>',

      // 3. Mod 10 Excess-Reactant pH Simulator + Unit 4 Band of Stability & Bq Calculator
      '<div class="grid-2">',
      '  <div class="card">',
      '    <span class="badge badge-cyan">MODULE 10 · INTERACTIVE MIXING SIMULATOR</span>',
      '    <h2 class="card-title" style="margin-top:6px;">Excess-Reactant Mixing &amp; Dibasic $\\times 2$ pH Checker</h2>',
      '    <div class="grid-2" style="gap:8px;margin-top:10px;">',
      '      <div><label class="field-label">Strong Acid</label><select id="mix-acid" class="select" style="width:100%;"><option value="1">HCl / HNO₃ (1 H⁺)</option><option value="2">H₂SO₄ (2 H⁺)</option></select></div>',
      '      <div><label class="field-label">Acid M &amp; mL</label><div style="display:flex;gap:5px;"><input id="mix-ma" type="number" step="0.01" class="input" style="width:50%;" value="0.25" /><input id="mix-va" type="number" step="1" class="input" style="width:50%;" value="40" /></div></div>',
      '      <div><label class="field-label">Strong Base</label><select id="mix-base" class="select" style="width:100%;"><option value="1">NaOH / KOH (1 OH⁻)</option><option value="2" selected>Ca(OH)₂ / Ba(OH)₂ (2 OH⁻)</option></select></div>',
      '      <div><label class="field-label">Base M &amp; mL</label><div style="display:flex;gap:5px;"><input id="mix-mb" type="number" step="0.01" class="input" style="width:50%;" value="0.10" /><input id="mix-vb" type="number" step="1" class="input" style="width:50%;" value="60" /></div></div>',
      '    </div>',
      '    <div id="mix-output" class="solution-panel" style="margin-top:12px;"></div>',
      '  </div>',

      '  <div class="card">',
      '    <span class="badge badge-amber">UNIT 4 · NUCLEAR STABILITY &amp; Bq CALCULATOR</span>',
      '    <h2 class="card-title" style="margin-top:6px;">Band of Stability SVG &amp; Activity (Time &rarr; s) Checker</h2>',
      '    <div class="svg-stage" id="nuc-svg-wrap" style="margin-top:10px;padding:8px;"></div>',
      '    <div class="grid-3" style="gap:8px;margin-top:10px;">',
      '      <div><label class="field-label">Half-life $t_{1/2}$</label><input id="nuc-thalf" type="number" step="0.1" class="input" style="width:100%;" value="6.0" /></div>',
      '      <div><label class="field-label">Time Unit</label><select id="nuc-unit" class="select" style="width:100%;"><option value="1">seconds</option><option value="60">minutes</option><option value="3600" selected>hours</option><option value="86400">days</option><option value="31557600">years</option></select></div>',
      '      <div><label class="field-label">Nuclei $N$ (×10¹⁵)</label><input id="nuc-n" type="number" step="0.1" class="input" style="width:100%;" value="1.0" /></div>',
      '    </div>',
      '    <div id="nuc-output" class="trap-box" style="margin-top:10px;"></div>',
      '  </div>',
      '</div>'
    ].join("\n");

    initUnitCellViewer();
    initOrganicTranslator();
    initMixingSimulator();
    initNuclearTools();
  }

  function initUnitCellViewer() {
    var currentCell = "sc";
    var wrap = document.getElementById("cell-svg-wrap");
    var stats = document.getElementById("cell-stats");
    var stepper = document.getElementById("cell-stepper");
    var diagChk = document.getElementById("cell-show-diag");

    // Isometric projection helper for unit cube [0..1]^3
    function proj(x, y, z) {
      var scale = 138;
      var ox = 155, oy = 165;
      var sx = ox + (x - 0.5) * scale + (z - 0.5) * 0.52 * scale;
      var sy = oy - (y - 0.5) * scale - (z - 0.5) * 0.36 * scale;
      return { x: sx, y: sy, depth: z - 0.1 * x + 0.1 * y };
    }

    function drawCell() {
      var info = CELLS[currentCell];
      var corners = [
        [0,0,0],[1,0,0],[1,1,0],[0,1,0],
        [0,0,1],[1,0,1],[1,1,1],[0,1,1]
      ];
      var edges = [
        [0,1],[1,2],[2,3],[3,0],
        [4,5],[5,6],[6,7],[7,4],
        [0,4],[1,5],[2,6],[3,7]
      ];

      var atoms = [];
      corners.forEach(function (c) {
        atoms.push({ p: c, r: currentCell === "nacl" ? 13 : 15, fill: currentCell === "nacl" ? "#34d399" : "#38bdf8", stroke: "#e2e8f0", label: currentCell === "nacl" ? "Cl-" : "Corner" });
      });

      if (currentCell === "bcc") {
        atoms.push({ p: [0.5, 0.5, 0.5], r: 17, fill: "#fbbf24", stroke: "#fff", label: "Body" });
      } else if (currentCell === "fcc" || currentCell === "nacl") {
        var faces = [[0.5,0.5,0],[0.5,0.5,1],[0.5,0,0.5],[0.5,1,0.5],[0,0.5,0.5],[1,0.5,0.5]];
        faces.forEach(function (f) {
          atoms.push({ p: f, r: currentCell === "nacl" ? 13 : 15, fill: currentCell === "nacl" ? "#34d399" : "#34d399", stroke: "#fff", label: currentCell === "nacl" ? "Cl-" : "Face" });
        });
      }
      if (currentCell === "nacl") {
        var naPos = [
          [0.5,0,0],[0.5,1,0],[0.5,0,1],[0.5,1,1],
          [0,0.5,0],[1,0.5,0],[0,0.5,1],[1,0.5,1],
          [0,0,0.5],[1,0,0.5],[0,1,0.5],[1,1,0.5],
          [0.5,0.5,0.5]
        ];
        naPos.forEach(function (np) {
          atoms.push({ p: np, r: 9.5, fill: "#a78bfa", stroke: "#fff", label: "Na+" });
        });
      }

      // Painter's algorithm sort (back z=1 first, front z=0 last)
      var projectedAtoms = atoms.map(function (a) {
        var pr = proj(a.p[0], a.p[1], a.p[2]);
        return { x: pr.x, y: pr.y, z: a.p[2], r: a.r, fill: a.fill, stroke: a.stroke };
      }).sort(function (a, b) { return b.z - a.z; });

      var edgeSvg = edges.map(function (e) {
        var p1 = proj(corners[e[0]][0], corners[e[0]][1], corners[e[0]][2]);
        var p2 = proj(corners[e[1]][0], corners[e[1]][1], corners[e[1]][2]);
        var isBack = corners[e[0]][2] === 1 && corners[e[1]][2] === 1;
        return '<line x1="' + p1.x.toFixed(1) + '" y1="' + p1.y.toFixed(1) + '" x2="' + p2.x.toFixed(1) + '" y2="' + p2.y.toFixed(1) + '" stroke="' + (isBack ? "#27324a" : "#4b5e85") + '" stroke-width="1.8" ' + (isBack ? 'stroke-dasharray="4,3"' : '') + ' />';
      }).join("");

      // Touching axis highlight
      var touchSvg = "";
      if (diagChk.checked) {
        var t1, t2, txt;
        if (currentCell === "sc") { t1 = proj(0,0,0); t2 = proj(1,0,0); txt = "Edge: a = 2r"; }
        else if (currentCell === "bcc") { t1 = proj(0,0,0); t2 = proj(1,1,1); txt = "Body Diag: √3 a = 4r"; }
        else if (currentCell === "fcc") { t1 = proj(0,0,0); t2 = proj(1,1,0); txt = "Face Diag: √2 a = 4r"; }
        else { t1 = proj(0,0,0); t2 = proj(1,0,0); txt = "Edge: a = 2(r+ + r-)"; }
        touchSvg =
          '<line x1="' + t1.x.toFixed(1) + '" y1="' + t1.y.toFixed(1) + '" x2="' + t2.x.toFixed(1) + '" y2="' + t2.y.toFixed(1) + '" stroke="#ff4d6d" stroke-width="4" stroke-linecap="round" />' +
          '<text x="16" y="302" fill="#ff4d6d" font-size="12.5" font-weight="700" font-family="monospace">' + txt + '</text>';
      }

      var atomSvg = projectedAtoms.map(function (a) {
        return '<circle cx="' + a.x.toFixed(1) + '" cy="' + a.y.toFixed(1) + '" r="' + a.r + '" fill="' + a.fill + '" fill-opacity="0.88" stroke="' + a.stroke + '" stroke-width="1.5" />';
      }).join("");

      var legend = currentCell === "nacl"
        ? '<text x="16" y="22" fill="#34d399" font-size="11.5" font-weight="700">● Cl⁻ (FCC: 4)</text><text x="135" y="22" fill="#a78bfa" font-size="11.5" font-weight="700">● Na⁺ (Edges+Body: 4)</text>'
        : '<text x="16" y="22" fill="#38bdf8" font-size="11.5" font-weight="700">● Corner (1/8)</text>' +
          (currentCell === "bcc" ? '<text x="135" y="22" fill="#fbbf24" font-size="11.5" font-weight="700">● Body Center (1)</text>' : '') +
          (currentCell === "fcc" ? '<text x="135" y="22" fill="#34d399" font-size="11.5" font-weight="700">● Face Center (1/2)</text>' : '');

      wrap.innerHTML =
        '<svg viewBox="0 0 340 318">' +
        '  <rect x="0" y="0" width="340" height="318" fill="#0a0d14" rx="10" />' +
        legend + edgeSvg + touchSvg + atomSvg +
        '</svg>';

      stats.innerHTML =
        '<div class="stat-box"><div class="stat-label">Atoms / Units (z)</div><div class="stat-val" style="color:var(--emerald);">' + info.z + '</div></div>' +
        '<div class="stat-box"><div class="stat-label">Coord. No. (CN)</div><div class="stat-val">' + info.cn + '</div></div>' +
        '<div class="stat-box"><div class="stat-label">Edge Formula</div><div class="stat-val" style="font-size:14px;">' + info.edgeFormula + '</div></div>' +
        '<div class="stat-box"><div class="stat-label">Packing APF</div><div class="stat-val" style="color:var(--cyan);">' + info.apf + '</div></div>';

      stepper.innerHTML = info.steps.map(function (st) {
        return '<div class="solution-stage" style="margin-bottom:7px;padding:8px 11px;font-size:13.5px;">' + st + '</div>';
      }).join("");

      if (window.FSH.renderMath) {
        window.FSH.renderMath(stats);
        window.FSH.renderMath(stepper);
      }
    }

    document.querySelectorAll("#cell-tabs .filter-pill").forEach(function (btn) {
      btn.addEventListener("click", function () {
        document.querySelectorAll("#cell-tabs .filter-pill").forEach(function (b) { b.classList.remove("active"); });
        btn.classList.add("active");
        currentCell = btn.getAttribute("data-cell");
        drawCell();
      });
    });
    diagChk.addEventListener("change", drawCell);
    drawCell();

    // Density Calculator
    var dType = document.getElementById("den-type");
    var dM = document.getElementById("den-m");
    var dMode = document.getElementById("den-dim-mode");
    var dVal = document.getElementById("den-val");
    var dUnit = document.getElementById("den-unit");
    var dOut = document.getElementById("den-output");

    var UNIT_FACTORS = {
      pm: { mult: 1e-10, label: "× 10⁻¹⁰ cm/pm" },
      nm: { mult: 1e-7, label: "× 10⁻⁷ cm/nm" },
      A: { mult: 1e-8, label: "× 10⁻⁸ cm/Å" },
      cm: { mult: 1, label: "already in cm" }
    };

    function calcDensity() {
      var cell = CELLS[dType.value];
      var M = parseFloat(dM.value) || 0;
      var val = parseFloat(dVal.value) || 0;
      var u = UNIT_FACTORS[dUnit.value];
      if (M <= 0 || val <= 0) {
        dOut.innerHTML = "Enter positive values for $M$ and length.";
        return;
      }
      var aInGivenUnit = dMode.value === "r" ? cell.edgeFromR(val) : val;
      var aCm = aInGivenUnit * u.mult;
      var a3 = Math.pow(aCm, 3);
      var NA = 6.02214e23;
      var rho = (cell.z * M) / (NA * a3);

      dOut.innerHTML =
        '<strong>Step 1 (Edge a):</strong> ' + (dMode.value === "r" ? 'From radius $r$: ' : '') + '$a = ' + aInGivenUnit.toFixed(3) + '\\text{ ' + dUnit.value + '}$<br>' +
        '<strong>Step 2 (TRAP CHECK &rarr; cm):</strong> Multiply by <span class="inner-deriv">' + u.label + '</span> &rarr; $a = ' + aCm.toExponential(3) + '\\text{ cm}$<br>' +
        '<strong>Step 3 (Cube &amp; Solve):</strong> $a^3 = ' + a3.toExponential(3) + '\\text{ cm}^3 \\implies \\rho = \\dfrac{' + cell.z + '(' + M + ')}{(6.022\\times 10^{23})(' + a3.toExponential(2) + ')} = $ <strong style="font-size:16px;color:var(--emerald);">' + rho.toFixed(2) + ' g/cm³</strong>';
      if (window.FSH.renderMath) window.FSH.renderMath(dOut);
    }

    [dType, dM, dMode, dVal, dUnit].forEach(function (el) { el.addEventListener("input", calcDensity); el.addEventListener("change", calcDensity); });
    document.getElementById("preset-cu").addEventListener("click", function () { dType.value = "fcc"; dM.value = 63.55; dMode.value = "r"; dVal.value = 128; dUnit.value = "pm"; calcDensity(); });
    document.getElementById("preset-fe").addEventListener("click", function () { dType.value = "bcc"; dM.value = 55.85; dMode.value = "a"; dVal.value = 2.866; dUnit.value = "A"; calcDensity(); });
    document.getElementById("preset-nacl").addEventListener("click", function () { dType.value = "nacl"; dM.value = 58.44; dMode.value = "a"; dVal.value = 0.564; dUnit.value = "nm"; calcDensity(); });
    calcDensity();
  }

  function initOrganicTranslator() {
    var sel = document.getElementById("org-select");
    var chk = document.getElementById("org-show-hyb");
    var svgWrap = document.getElementById("org-svg-wrap");
    var info = document.getElementById("org-info");

    ORGANIC_MODELS.forEach(function (m, idx) {
      var opt = document.createElement("option");
      opt.value = idx;
      opt.textContent = m.name;
      sel.appendChild(opt);
    });

    function draw() {
      var m = ORGANIC_MODELS[parseInt(sel.value, 10) || 0];
      svgWrap.innerHTML = m.svg;
      var overlay = svgWrap.querySelector(".hyb-tags");
      if (overlay) overlay.style.display = chk.checked ? "" : "none";

      info.innerHTML =
        '<div class="solution-stage"><span class="stage-label">Molecular Formula</span><div>' + m.molecular + '</div></div>' +
        '<div class="solution-stage"><span class="stage-label stage-map">Condensed Structure</span><div>' + m.condensed + '</div></div>' +
        '<div class="solution-stage"><span class="stage-label stage-final">Hybridization Breakdown</span><div>' + m.hyb + '</div></div>' +
        '<div class="trap-box"><strong>IUPAC / Exam Rule:</strong> ' + m.rule + '</div>';
      if (window.FSH.renderMath) window.FSH.renderMath(info);
    }

    sel.addEventListener("change", draw);
    chk.addEventListener("change", draw);
    draw();
  }

  function initMixingSimulator() {
    var aCoeff = document.getElementById("mix-acid");
    var bCoeff = document.getElementById("mix-base");
    var ma = document.getElementById("mix-ma");
    var va = document.getElementById("mix-va");
    var mb = document.getElementById("mix-mb");
    var vb = document.getElementById("mix-vb");
    var out = document.getElementById("mix-output");

    function update() {
      var ca = parseInt(aCoeff.value, 10), cb = parseInt(bCoeff.value, 10);
      var Ma = parseFloat(ma.value) || 0, Va = parseFloat(va.value) || 0;
      var Mb = parseFloat(mb.value) || 0, Vb = parseFloat(vb.value) || 0;
      var nH = ca * Ma * (Va / 1000);
      var nOH = cb * Mb * (Vb / 1000);
      var vTotL = (Va + Vb) / 1000;
      if (vTotL <= 0) { out.innerHTML = "Enter positive volumes."; return; }

      var maxN = Math.max(nH, nOH, 1e-6);
      var pH, status;
      if (Math.abs(nH - nOH) < 1e-9) {
        pH = 7.00;
        status = "Exact Neutralization (Equivalence Point) &rarr; <strong>pH = 7.00</strong>";
      } else if (nH > nOH) {
        var excH = (nH - nOH) / vTotL;
        pH = -Math.log10(excH);
        status = "Excess $\\text{H}^+$: $[\\text{H}^+] = \\dfrac{" + (nH - nOH).toFixed(4) + "\\text{ mol}}{\\color{#ff4d6d}{" + vTotL.toFixed(4) + "\\text{ L}}} = " + excH.toFixed(4) + "\\text{ M} \\implies$ <strong style='color:var(--red);'>pH = " + pH.toFixed(2) + "</strong>";
      } else {
        var excOH = (nOH - nH) / vTotL;
        var pOH = -Math.log10(excOH);
        pH = 14 - pOH;
        status = "Excess $\\text{OH}^-$: $[\\text{OH}^-] = \\dfrac{" + (nOH - nH).toFixed(4) + "\\text{ mol}}{\\color{#ff4d6d}{" + vTotL.toFixed(4) + "\\text{ L}}} = " + excOH.toFixed(4) + "\\text{ M} \\implies pOH=" + pOH.toFixed(2) + " \\implies$ <strong style='color:var(--cyan);'>pH = " + pH.toFixed(2) + "</strong>";
      }

      out.innerHTML =
        '<div style="font-size:13px;margin-bottom:8px;">' +
        '  <div class="bar-row"><span>$n_{\\text{H}^+}$ (' + ca + '×)</span><div class="bar-track"><div class="bar-fill" style="width:' + Math.round((nH / maxN) * 100) + '%;background:var(--red);"></div></div><span>' + (nH * 1000).toFixed(1) + ' mmol</span></div>' +
        '  <div class="bar-row"><span>$n_{\\text{OH}^-}$ (' + cb + '×)</span><div class="bar-track"><div class="bar-fill" style="width:' + Math.round((nOH / maxN) * 100) + '%;background:var(--cyan);"></div></div><span>' + (nOH * 1000).toFixed(1) + ' mmol</span></div>' +
        '</div>' +
        '<div style="font-size:13.5px;">Total Volume $V_{\\text{tot}} = ' + (Va + Vb).toFixed(1) + '\\text{ mL} = ' + vTotL.toFixed(4) + '\\text{ L}$<br>' + status + '</div>';
      if (window.FSH.renderMath) window.FSH.renderMath(out);
    }

    [aCoeff, bCoeff, ma, va, mb, vb].forEach(function (el) { el.addEventListener("input", update); el.addEventListener("change", update); });
    update();
  }

  function initNuclearTools() {
    var svgWrap = document.getElementById("nuc-svg-wrap");
    // Compact Band of Stability SVG
    svgWrap.innerHTML =
      '<svg viewBox="0 0 340 165">' +
      '  <rect x="0" y="0" width="340" height="165" fill="#0a0d14" rx="8" />' +
      '  <line x1="36" y1="140" x2="320" y2="140" stroke="#374666" stroke-width="1.5" />' +
      '  <line x1="36" y1="140" x2="36" y2="14" stroke="#374666" stroke-width="1.5" />' +
      '  <line x1="36" y1="140" x2="176" y2="16" stroke="#8a99b5" stroke-width="1.2" stroke-dasharray="4,3" />' +
      '  <path d="M 36 140 Q 115 80 250 16" fill="none" stroke="#34d399" stroke-width="10" stroke-opacity="0.32" stroke-linecap="round" />' +
      '  <path d="M 36 140 Q 115 80 250 16" fill="none" stroke="#34d399" stroke-width="2" />' +
      '  <text x="270" y="156" fill="#8a99b5" font-size="10">Protons (Z)</text>' +
      '  <text x="6" y="24" fill="#8a99b5" font-size="10">N</text>' +
      '  <text x="66" y="34" fill="#ff4d6d" font-size="11" font-weight="700">Above Band: β⁻</text>' +
      '  <text x="66" y="47" fill="#c5d0e3" font-size="9.5">(n → p + e⁻)</text>' +
      '  <text x="175" y="108" fill="#38bdf8" font-size="11" font-weight="700">Below: β⁺ / EC</text>' +
      '  <text x="175" y="121" fill="#c5d0e3" font-size="9.5">(p → n)</text>' +
      '  <text x="242" y="32" fill="#fbbf24" font-size="11" font-weight="700">Z &gt; 83: α</text>' +
      '  <text x="152" y="26" fill="#8a99b5" font-size="9">N = Z</text>' +
      '</svg>';

    var tEl = document.getElementById("nuc-thalf");
    var uEl = document.getElementById("nuc-unit");
    var nEl = document.getElementById("nuc-n");
    var out = document.getElementById("nuc-output");

    function calcBq() {
      var tVal = parseFloat(tEl.value) || 0;
      var mult = parseFloat(uEl.value) || 1;
      var n15 = parseFloat(nEl.value) || 0;
      if (tVal <= 0 || n15 <= 0) { out.innerHTML = "Enter positive half-life and $N$."; return; }
      var tSec = tVal * mult;
      var lam = Math.LN2 / tSec;
      var N = n15 * 1e15;
      var A = lam * N;
      out.innerHTML =
        '<strong>TRAP CHECK (Time &rarr; Seconds):</strong> $t_{1/2} = ' + tSec.toLocaleString() + '\\text{ s}$<br>' +
        '$\\lambda = \\dfrac{\\ln 2}{t_{1/2}} = ' + lam.toExponential(3) + '\\text{ s}^{-1} \\implies$ ' +
        '<strong>Activity $A = \\lambda N = $ <span style="color:var(--emerald);">' + A.toExponential(2) + ' Bq</span></strong>';
      if (window.FSH.renderMath) window.FSH.renderMath(out);
    }

    [tEl, uEl, nEl].forEach(function (el) { el.addEventListener("input", calcBq); el.addEventListener("change", calcBq); });
    calcBq();
  }

  window.FSH.renderCalcVisualizers = renderCalcVisualizers;
  window.FSH.renderChemVisualizers = renderChemVisualizers;
})();
