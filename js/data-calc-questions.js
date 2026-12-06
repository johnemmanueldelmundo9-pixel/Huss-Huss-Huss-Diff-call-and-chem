(function () {
  window.FSH = window.FSH || {};

  // Every DiffCal calculation solution enforces the 4-stage visual format:
  // 1) cleanup: Algebraic Pre-Cleanup
  // 2) mapping: Explicit u, v, u', v' notation chips
  // 3) diff: Differentiation with red-highlighted inner derivatives (\color{#ff4d6d}{...})
  // 4) final: GCF Simplification & Final Boxed Answer

  window.FSH.CALC_QUESTIONS = [
    // ================= LOW-YIELD QUICK CHECK =================
    {
      id: "calc-ly-1",
      course: "diffcal",
      module: "Low-Yield Quick Check",
      moduleKey: "low",
      yield: "Low-Yield",
      type: "cold-solve",
      prompt: "Find the exact domain of $$f(x) = \\frac{\\sqrt{2x - 6}}{\\ln(5 - x)}$$ in interval notation.",
      rubric: [
        "Set even-root radicand $2x - 6 \\ge 0 \\implies x \\ge 3$",
        "Set log argument strictly positive $5 - x > 0 \\implies x < 5$",
        "Exclude denominator zero $\\ln(5 - x) \\ne 0 \\implies 5 - x \\ne 1 \\implies x \\ne 4$",
        "Combined interval $[3, 4) \\cup (4, 5)$"
      ],
      solution: {
        cleanup: "Identify all 3 domain constraints simultaneously: (a) even radical $\\ge 0$, (b) logarithm argument $> 0$, (c) denominator $\\ne 0$.",
        mapping: ["$\\text{Radicand} = 2x - 6 \\ge 0$", "$\\text{Log arg} = 5 - x > 0$", "$\\text{Denom} = \\ln(5-x) \\ne 0$"],
        diff: "1) $2x - 6 \\ge 0 \\implies x \\ge 3$<br>2) $5 - x > 0 \\implies x < 5$<br>3) $\\ln(5 - x) \\ne 0 \\implies 5 - x \\ne e^0 = 1 \\implies \\color{#ff4d6d}{x \\ne 4}$",
        final: "Intersect all three conditions on the number line: $$\\text{Domain} = [3, 4) \\cup (4, 5)$$"
      },
      defaultTrap: "Wrong rule chosen"
    },
    {
      id: "calc-ly-2",
      course: "diffcal",
      module: "Low-Yield Quick Check",
      moduleKey: "low",
      yield: "Low-Yield",
      type: "trap-mcq",
      prompt: "<strong>Trap-Detector:</strong> Evaluate the infinite limit $$\\lim_{x \\to -\\infty} \\frac{\\sqrt{4x^2 + 3}}{2x - 5}$$",
      options: ["$1$", "$-1$", "$2$", "$0$"],
      answerIndex: 1,
      solution: {
        cleanup: "Factor $x^2$ inside the square root carefully. Because $x \\to -\\infty$ ($x < 0$), $\\sqrt{x^2} = |x| = \\color{#ff4d6d}{-x}$!",
        mapping: ["$\\sqrt{x^2} = |x|$", "For $x < 0$: $|x| = -x$", "$\\frac{3}{x^2} \\to 0,\\; \\frac{5}{x} \\to 0$"],
        diff: "$$\\frac{\\sqrt{x^2(4 + 3/x^2)}}{x(2 - 5/x)} = \\frac{\\color{#ff4d6d}{-x}\\sqrt{4 + 3/x^2}}{x(2 - 5/x)} = \\frac{-\\sqrt{4 + 3/x^2}}{2 - 5/x}$$",
        final: "Taking $x \\to -\\infty$: $$\\frac{-\\sqrt{4 + 0}}{2 - 0} = \\frac{-2}{2} = -1$$"
      },
      defaultTrap: "Sign flip"
    },
    {
      id: "calc-ly-3",
      course: "diffcal",
      module: "Low-Yield Quick Check",
      moduleKey: "low",
      yield: "Low-Yield",
      type: "cold-solve",
      prompt: "Using the 3-Part Continuity Test, find the constant $k$ that makes $f(x)$ continuous at $x = 2$: $$f(x) = \\begin{cases} kx^2 + 1, & x \\le 2 \\\\ 3x + 5, & x > 2 \\end{cases}$$",
      rubric: [
        "Evaluated $f(2) = 4k + 1$ (Part 1)",
        "Computed left limit $\\lim_{x\\to 2^-} f(x) = 4k + 1$ and right limit $\\lim_{x\\to 2^+} f(x) = 11$ (Part 2)",
        "Equated left limit = right limit = $f(2)$ (Part 3) to get $k = \\frac{5}{2}$"
      ],
      solution: {
        cleanup: "Check all 3 continuity conditions at the boundary $c = 2$.",
        mapping: ["$f(2) = k(2)^2 + 1 = 4k + 1$", "$\\lim_{x\\to 2^-} = 4k + 1$", "$\\lim_{x\\to 2^+} = 3(2) + 5 = 11$"],
        diff: "For $\\lim_{x\\to 2} f(x)$ to exist and equal $f(2)$, we must force left limit = right limit: $$4k + 1 = 11 \\implies 4k = 10$$",
        final: "$$k = \\frac{10}{4} = \\frac{5}{2} = 2.5$$"
      },
      defaultTrap: "Sign flip"
    },
    {
      id: "calc-ly-4",
      course: "diffcal",
      module: "Low-Yield Quick Check",
      moduleKey: "low",
      yield: "Low-Yield",
      type: "rule-spotter",
      prompt: "<strong>Rule &amp; Symmetry Spotter:</strong> Evaluate $\\displaystyle \\lim_{x \\to 0} \\frac{\\sin(5x)}{\\tan(3x)}$ AND classify $g(x) = x^3\\cos x - \\sin x$ as even, odd, or neither.",
      options: [
        "Limit $= \\frac{5}{3}$; $g(x)$ is <strong>Odd</strong>",
        "Limit $= \\frac{3}{5}$; $g(x)$ is <strong>Odd</strong>",
        "Limit $= \\frac{5}{3}$; $g(x)$ is <strong>Even</strong>",
        "Limit $= 1$; $g(x)$ is <strong>Neither</strong>"
      ],
      answerIndex: 0,
      solution: {
        cleanup: "Split the trig limit to match each inner argument: $5x$ under $\\sin(5x)$ and $3x$ over $\\tan(3x)$.",
        mapping: ["$\\lim_{u\\to 0}\\frac{\\sin u}{u}=1$", "$\\lim_{v\\to 0}\\frac{v}{\\tan v}=1$", "$g(-x) = (-x)^3\\cos(-x) - \\sin(-x)$"],
        diff: "Limit: $\\lim_{x\\to 0}\\frac{\\sin(5x)}{\\color{#ff4d6d}{5x}} \\cdot \\frac{\\color{#ff4d6d}{3x}}{\\tan(3x)} \\cdot \\frac{5}{3} = 1 \\cdot 1 \\cdot \\frac{5}{3} = \\frac{5}{3}$.<br>Symmetry: $g(-x) = -x^3\\cos x + \\sin x = -(x^3\\cos x - \\sin x) = -g(x)$.",
        final: "Limit $= \\dfrac{5}{3}$ and $g(x)$ is <strong>Odd</strong> (origin symmetry)."
      },
      defaultTrap: "Sign flip"
    },
    {
      id: "calc-ly-5",
      course: "diffcal",
      module: "Low-Yield Quick Check — Graphing Rationals",
      moduleKey: "low",
      yield: "Low-Yield",
      type: "rule-spotter",
      prompt: "<strong>Rational Graphing &amp; Hole Trap:</strong> Analyze $$f(x) = \\frac{2x^2 - 2}{x^2 - 2x - 3}$$ Identify its true Vertical Asymptote(s), Horizontal Asymptote, and removable hole.",
      options: [
        "VA: $x = 3$ only; Hole at $x = -1$; HA: $y = 2$; $x$-int $(1, 0)$",
        "VAs: $x = 3$ and $x = -1$; HA: $y = 2$; no holes",
        "VA: $x = 3$ only; Hole at $x = -1$; HA: $y = 0$",
        "VA: $x = -1$ only; Hole at $x = 3$; HA: $y = 2$"
      ],
      answerIndex: 0,
      solution: {
        cleanup: "Factor numerator &amp; denominator BEFORE identifying asymptotes:<br>$$f(x) = \\frac{2(x^2 - 1)}{(x - 3)(x + 1)} = \\frac{2(x - 1)\\cancel{(x + 1)}}{(x - 3)\\cancel{(x + 1)}} = \\frac{2(x - 1)}{x - 3} \\quad (x \\ne -1)$$",
        mapping: ["Domain: $x \\ne -1, 3$", "Cancelled $(x+1) \\implies$ Hole at $x = -1$", "Remaining denom $x-3=0 \\implies$ VA $x=3$", "$\\deg P = \\deg Q = 2 \\implies$ HA $y = \\frac{2}{1} = 2$"],
        diff: "Because $(x+1)$ cancels out, $x = -1$ is a <strong>removable hole</strong> (at $y = \\frac{2(-2)}{-4} = 1$), NOT a vertical asymptote! Only $x = 3$ remains as a VA. Setting $2(x-1) = 0$ gives $x$-intercept $(1, 0)$, and $f(0) = \\frac{-2}{-3} = \\frac{2}{3}$.",
        final: "VA: $x = 3$; Hole at $(-1, 1)$; HA: $y = 2$; $x$-int $(1, 0)$, $y$-int $(0, \\frac{2}{3})$."
      },
      defaultTrap: "Skipped algebraic pre-cleanup"
    },
    {
      id: "calc-ly-6",
      course: "diffcal",
      module: "Low-Yield Quick Check — Graphing Rationals",
      moduleKey: "low",
      yield: "Low-Yield",
      type: "cold-solve",
      prompt: "<strong>Rational Function Full Sketch Prep:</strong> For $$f(x) = \\frac{3x + 6}{x - 2}$$ find: (1) Domain, (2) VA &amp; HA, (3) $x$- and $y$-intercepts, and (4) interval test-point signs on $(-\\infty, -2)$, $(-2, 2)$, and $(2, \\infty)$.",
      rubric: [
        "Domain: $x \\ne 2$ (no common factors to cancel)",
        "VA: $x = 2$; HA: $y = 3$ (equal degree ratio $3/1$)",
        "$x$-intercept: $(-2, 0)$; $y$-intercept: $(0, -3)$",
        "Interval test signs: $(+)$ on $(-\\infty, -2)$, $(-)$ on $(-2, 2)$, $(+)$ on $(2, \\infty)$"
      ],
      solution: {
        cleanup: "Factor numerator: $f(x) = \\dfrac{3(x + 2)}{x - 2}$. No common factor cancels, so no holes exist.",
        mapping: ["Domain: $(-\\infty, 2) \\cup (2, \\infty)$", "VA: $x = 2$", "HA: $\\deg P = \\deg Q = 1 \\implies y = \\frac{3}{1} = 3$", "Intercepts: $(-2, 0)$ and $(0, -3)$"],
        diff: "<strong>Interval Test Points</strong> (split at $x = -2$ and VA $x = 2$):<br>• On $(-\\infty, -2)$ test $x = -4$: $f(-4) = \\frac{3(-2)}{-6} = +1 > 0$ (above $x$-axis, approaches HA $y=3$ from below)<br>• On $(-2, 2)$ test $x = 0$: $f(0) = \\frac{6}{-2} = -3 < 0$ (drops to $-\\infty$ as $x \\to 2^-$)<br>• On $(2, \\infty)$ test $x = 4$: $f(4) = \\frac{18}{2} = +9 > 0$ (falls from $+\\infty$ down toward HA $y=3$)",
        final: "Domain $x\\ne 2$; VA $x=2$; HA $y=3$; Intercepts $(-2,0), (0,-3)$; Signs: $+\\; |\\; -\\; |\\; +$."
      },
      defaultTrap: "Sign flip"
    },
    {
      id: "calc-ly-7",
      course: "diffcal",
      module: "Low-Yield Quick Check — Graphing Logarithms",
      moduleKey: "low",
      yield: "Low-Yield",
      type: "trap-mcq",
      prompt: "<strong>Logarithmic Graphing Trap-Detector:</strong> For $$f(x) = \\log_{1/2}(x - 3)$$ identify the exact domain, range, vertical asymptote, monotonicity, and transformed key points from $(1/a, -1), (1, 0), (a, 1), (a^2, 2)$.",
      options: [
        "Dom $(3,\\infty)$, Range $(-\\infty,\\infty)$, VA $x=3$, <strong>Decreasing</strong> ($0 < \\frac{1}{2} < 1$), key pts $(5,-1), (4,0), (3.5,1), (3.25,2)$",
        "Dom $[3,\\infty)$, Range $(0,\\infty)$, HA $y=3$, <strong>Increasing</strong>, key pts $(4,0), (5,1), (7,2)$",
        "Dom $(3,\\infty)$, Range $(-\\infty,\\infty)$, VA $x=3$, <strong>Increasing</strong>, key pts $(3.5,-1), (4,0), (5,1), (7,2)$",
        "Dom $(-\\infty,3)$, Range $(-\\infty,\\infty)$, VA $x=3$, <strong>Decreasing</strong>, key pts $(2,0), (1,-1)$"
      ],
      answerIndex: 0,
      solution: {
        cleanup: "Set argument strictly positive: $x - 3 > 0 \\implies x > 3$ (Domain $(3, \\infty)$, VA at $x = 3$). Because base $a = \\frac{1}{2}$ satisfies $0 < a < 1$, the graph is strictly <strong>decreasing</strong>!",
        mapping: ["Base $a = \\frac{1}{2} \\in (0,1) \\implies$ Decreasing", "Horizontal shift $h = +3$", "Parent key pts: $(2,-1), (1,0), (0.5,1), (0.25,2)$"],
        diff: "Add $+3$ to each parent $x$-coordinate (since $x - 3 = u \\implies x = u + 3$):<br>• $(\\frac{1}{a}+3, -1) = (2+3, -1) = (5, -1)$<br>• $(1+3, 0) = (4, 0)$<br>• $(a+3, 1) = (0.5+3, 1) = (3.5, 1)$<br>• $(a^2+3, 2) = (0.25+3, 2) = (3.25, 2)$",
        final: "Dom $(3,\\infty)$, Range $(-\\infty,\\infty)$, VA $x=3$, <strong>Decreasing</strong>, key points $(3.25,2), (3.5,1), (4,0), (5,-1)$."
      },
      defaultTrap: "Sign flip"
    },

    // ================= HIGH-YIELD ALGEBRAIC CORE =================
    {
      id: "calc-alg-1",
      course: "diffcal",
      module: "Algebraic Core — 3-Step Increment",
      moduleKey: "algebraic",
      yield: "High-Yield",
      type: "cold-solve",
      prompt: "Use the <strong>3-Step Increment Method</strong> (limit definition) to find $y'$ for $$y = \\frac{3}{2x - 1}$$",
      rubric: [
        "Step 1: Formed $\\Delta y = \\frac{3}{2(x+\\Delta x)-1} - \\frac{3}{2x-1}$ and combined via LCD",
        "Cancelled $6x - 3$ cleanly to isolate $-6\\Delta x$ in numerator",
        "Step 2: Divided by $\\Delta x$ and cancelled $\\Delta x$",
        "Step 3: Evaluated $\\lim_{\\Delta x \\to 0}$ to obtain $\\frac{-6}{(2x - 1)^2}$"
      ],
      solution: {
        cleanup: "Substitute $x \\to x + \\Delta x$ carefully: $2(x + \\Delta x) - 1 = 2x + 2\\Delta x - 1$.",
        mapping: ["$f(x) = \\frac{3}{2x - 1}$", "$f(x+\\Delta x) = \\frac{3}{2x + 2\\Delta x - 1}$", "$\\text{LCD} = (2x + 2\\Delta x - 1)(2x - 1)$"],
        diff: "<strong>Step 1:</strong> $\\Delta y = \\frac{3(2x - 1) - 3(2x + 2\\Delta x - 1)}{(2x + 2\\Delta x - 1)(2x - 1)} = \\frac{6x - 3 - 6x - 6\\Delta x + 3}{(2x + 2\\Delta x - 1)(2x - 1)} = \\frac{-6\\Delta x}{(2x + 2\\Delta x - 1)(2x - 1)}$<br><strong>Step 2:</strong> $\\frac{\\Delta y}{\\Delta x} = \\frac{-6}{(2x + 2\\Delta x - 1)(2x - 1)}$<br><strong>Step 3:</strong> $y' = \\lim_{\\Delta x \\to 0} \\frac{-6}{(2x + 2\\Delta x - 1)(2x - 1)}$ (Quick check via Chain Rule: $-3(2x-1)^{-2}\\cdot \\color{#ff4d6d}{2}$)",
        final: "$$y' = \\frac{-6}{(2x - 1)^2}$$"
      },
      defaultTrap: "Sign flip"
    },
    {
      id: "calc-alg-2",
      course: "diffcal",
      module: "Algebraic Core — Product & GCF",
      moduleKey: "algebraic",
      yield: "High-Yield",
      type: "cold-solve",
      prompt: "Differentiate and simplify completely into a single factored fraction: $$y = x^2\\sqrt{3x^2 - 4}$$",
      rubric: [
        "Rewrote radical as $(3x^2 - 4)^{1/2}$ before differentiating",
        "Mapped $u = x^2, v = (3x^2-4)^{1/2}$ and applied Product Rule",
        "Included the red chain-rule inner derivative $(6x)$ on $v'$",
        "Factored GCF $x(3x^2 - 4)^{-1/2}$ to get $\\frac{x(9x^2 - 8)}{\\sqrt{3x^2 - 4}}$"
      ],
      solution: {
        cleanup: "Rewrite radical as a fractional exponent: $$y = x^2(3x^2 - 4)^{1/2}$$",
        mapping: ["$u = x^2$", "$u' = 2x$", "$v = (3x^2 - 4)^{1/2}$", "$v' = \\frac{1}{2}(3x^2-4)^{-1/2}\\cdot\\color{#ff4d6d}{6x} = 3x(3x^2-4)^{-1/2}$"],
        diff: "Apply Product Rule $y' = u'v + uv'$:<br>$$y' = 2x(3x^2 - 4)^{1/2} + x^2 \\cdot \\frac{1}{2}(3x^2 - 4)^{-1/2}\\cdot(\\color{#ff4d6d}{6x})$$<br>$$y' = 2x(3x^2 - 4)^{1/2} + 3x^3(3x^2 - 4)^{-1/2}$$",
        final: "Factor GCF $= x(3x^2 - 4)^{-1/2}$ (always pull the <strong>lowest</strong> exponent!):<br>$$y' = x(3x^2 - 4)^{-1/2}\\big[2(3x^2 - 4) + 3x^2\\big] = \\frac{x(9x^2 - 8)}{\\sqrt{3x^2 - 4}}$$"
      },
      defaultTrap: "Missed inner derivative"
    },
    {
      id: "calc-alg-3",
      course: "diffcal",
      module: "Algebraic Core — Quotient & GCF",
      moduleKey: "algebraic",
      yield: "High-Yield",
      type: "step-reveal",
      prompt: "Find $y'$ and simplify completely using GCF factoring: $$y = \\frac{x}{\\sqrt[3]{2x - 1}}$$",
      rubric: [
        "Pre-cleaned denominator as $(2x - 1)^{1/3}$",
        "Applied Quotient Rule $y' = \\frac{u'v - uv'}{v^2}$ with inner derivative $\\color{#ff4d6d}{2}$",
        "Factored GCF $\\frac{1}{3}(2x - 1)^{-2/3}$ from numerator",
        "Simplified cleanly to $\\frac{4x - 3}{3(2x - 1)^{4/3}}$"
      ],
      solution: {
        cleanup: "Rewrite cube root as a fractional power: $$y = \\frac{x}{(2x - 1)^{1/3}}$$",
        mapping: ["$u = x$", "$u' = 1$", "$v = (2x - 1)^{1/3}$", "$v' = \\frac{1}{3}(2x-1)^{-2/3}\\cdot\\color{#ff4d6d}{2} = \\frac{2}{3}(2x-1)^{-2/3}$"],
        diff: "Quotient Rule $y' = \\dfrac{u'v - uv'}{v^2}$:<br>$$y' = \\frac{(1)(2x - 1)^{1/3} - x\\cdot\\frac{1}{3}(2x - 1)^{-2/3}(\\color{#ff4d6d}{2})}{(2x - 1)^{2/3}}$$",
        final: "Factor GCF $= \\frac{1}{3}(2x - 1)^{-2/3}$ from the numerator (note $(2x-1)^{1/3} \\div (2x-1)^{-2/3} = (2x-1)^1$):<br>$$y' = \\frac{\\frac{1}{3}(2x-1)^{-2/3}\\big[3(2x-1) - 2x\\big]}{(2x-1)^{2/3}} = \\frac{4x - 3}{3(2x - 1)^{4/3}}$$"
      },
      defaultTrap: "Skipped algebraic pre-cleanup"
    },
    {
      id: "calc-alg-4",
      course: "diffcal",
      module: "Algebraic Core — Chain Rule Case A (Parametric)",
      moduleKey: "algebraic",
      yield: "High-Yield",
      type: "cold-solve",
      prompt: "<strong>Chain Rule Case A (Parametric):</strong> Given $x = t^2 + 1$ and $y = t^3 - 3t$, find $\\dfrac{dy}{dx}$ AND $\\dfrac{d^2y}{dx^2}$ at $t = 2$.",
      rubric: [
        "Computed $dx/dt = 2t$ and $dy/dt = 3t^2 - 3$",
        "Found $dy/dx = \\frac{3t^2 - 3}{2t} = \\frac{9}{4}$ at $t = 2$",
        "Used $\\frac{d^2y}{dx^2} = \\frac{d/dt(dy/dx)}{dx/dt}$ (did NOT just divide $y''(t)/x''(t)$!)",
        "Evaluated $\\frac{d^2y}{dx^2}\\big|_{t=2} = \\frac{15}{32}$"
      ],
      solution: {
        cleanup: "After finding $dy/dx$, split into power terms $\\frac{3}{2}t - \\frac{3}{2}t^{-1}$ before differentiating a second time!",
        mapping: ["$x = t^2 + 1 \\implies \\frac{dx}{dt} = 2t$", "$y = t^3 - 3t \\implies \\frac{dy}{dt} = 3t^2 - 3$", "$y' = \\frac{dy/dt}{dx/dt}$"],
        diff: "<strong>First derivative:</strong> $\\dfrac{dy}{dx} = \\dfrac{3t^2 - 3}{2t} = \\frac{3}{2}t - \\frac{3}{2}t^{-1}$. At $t = 2$: $\\dfrac{12 - 3}{4} = \\dfrac{9}{4}$.<br><strong>Second derivative (divide by $\\color{#ff4d6d}{dx/dt}$ again!):</strong><br>$$\\frac{d^2y}{dx^2} = \\frac{\\frac{d}{dt}\\left(\\frac{3}{2}t - \\frac{3}{2}t^{-1}\\right)}{\\color{#ff4d6d}{2t}} = \\frac{\\frac{3}{2} + \\frac{3}{2}t^{-2}}{\\color{#ff4d6d}{2t}}$$",
        final: "Multiply top &amp; bottom by $2t^2$: $$\\frac{d^2y}{dx^2} = \\frac{3(t^2 + 1)}{4t^3} \\implies \\left.\\frac{d^2y}{dx^2}\\right|_{t=2} = \\frac{3(5)}{4(8)} = \\frac{15}{32}$$"
      },
      defaultTrap: "Second derivative parametric dx/dt trap"
    },
    {
      id: "calc-alg-5",
      course: "diffcal",
      module: "Algebraic Core — Chain Rule Cases B & C",
      moduleKey: "algebraic",
      yield: "High-Yield",
      type: "step-reveal",
      prompt: "<strong>Chain Rule Case B (Composite):</strong> Given $y = \\dfrac{u^2 - 1}{u^2 + 1}$ and $u = \\sqrt{x^2 + 2}$, find $\\dfrac{dy}{dx}$ strictly in terms of $x$.",
      rubric: [
        "Pre-cleaned $u = (x^2 + 2)^{1/2}$",
        "Found $\\frac{dy}{du} = \\frac{4u}{(u^2+1)^2}$ via Quotient Rule",
        "Found $\\frac{du}{dx} = \\frac{x}{\\sqrt{x^2+2}}$ with red inner derivative $2x$",
        "Multiplied and back-substituted $u$ to simplify to $\\frac{4x}{(x^2 + 3)^2}$"
      ],
      solution: {
        cleanup: "Write $u = (x^2 + 2)^{1/2}$ so $u^2 = x^2 + 2$ and $u^2 + 1 = x^2 + 3$.",
        mapping: ["$y(u) = \\frac{u^2-1}{u^2+1}$", "$\\frac{dy}{du} = \\frac{2u(u^2+1) - (u^2-1)(2u)}{(u^2+1)^2} = \\frac{4u}{(u^2+1)^2}$", "$\\color{#ff4d6d}{\\frac{du}{dx}} = \\frac{1}{2}(x^2+2)^{-1/2}\\cdot\\color{#ff4d6d}{2x} = \\frac{x}{\\sqrt{x^2+2}}$"],
        diff: "Chain Rule Case B: $\\dfrac{dy}{dx} = \\dfrac{dy}{du} \\cdot \\color{#ff4d6d}{\\dfrac{du}{dx}}$:<br>$$\\frac{dy}{dx} = \\frac{4u}{(u^2 + 1)^2} \\cdot \\color{#ff4d6d}{\\frac{x}{\\sqrt{x^2 + 2}}}$$",
        final: "Substitute $u = \\sqrt{x^2 + 2}$ and $u^2 + 1 = x^2 + 3$ (the square roots cancel!):<br>$$\\frac{dy}{dx} = \\frac{4\\cancel{\\sqrt{x^2+2}}}{(x^2 + 3)^2} \\cdot \\frac{x}{\\cancel{\\sqrt{x^2+2}}} = \\frac{4x}{(x^2 + 3)^2}$$"
      },
      defaultTrap: "Missed inner derivative"
    },
    {
      id: "calc-alg-6",
      course: "diffcal",
      module: "Algebraic Core — Chain Rule Case C (Inverse)",
      moduleKey: "algebraic",
      yield: "High-Yield",
      type: "rule-spotter",
      prompt: "<strong>Chain Rule Case C (Inverse $x = f(y)$):</strong> For $x = y^3 + 2y - 5$, what is $\\dfrac{dy}{dx}$ at the point $(-2, 1)$?",
      options: ["$\\dfrac{1}{5}$", "$5$", "$\\dfrac{1}{14}$", "$-\\dfrac{1}{5}$"],
      answerIndex: 0,
      solution: {
        cleanup: "Confirm the point $(-2, 1)$ lies on the curve: $1^3 + 2(1) - 5 = -2$. Since $x$ is isolated, use Case C directly.",
        mapping: ["$x = f(y) = y^3 + 2y - 5$", "$\\frac{dx}{dy} = 3y^2 + 2$", "Evaluate at $y = 1$ (NOT $x = -2$!)"],
        diff: "$$\\frac{dy}{dx} = \\frac{1}{dx/dy} = \\frac{1}{3y^2 + 2}$$",
        final: "Plug in $y = 1$: $$\\left.\\frac{dy}{dx}\\right|_{(-2,1)} = \\frac{1}{3(1)^2 + 2} = \\frac{1}{5}$$"
      },
      defaultTrap: "Wrong rule chosen"
    },
    {
      id: "calc-alg-7",
      course: "diffcal",
      module: "Algebraic Core — Implicit & Higher-Order",
      moduleKey: "algebraic",
      yield: "High-Yield",
      type: "cold-solve",
      prompt: "Use <strong>Implicit Differentiation</strong> on $x^3 + y^3 = 9$ to find BOTH $y'$ and the simplified second derivative $y''$ in terms of $x$ and $y$.",
      rubric: [
        "Differentiated $y^3$ as $3y^2\\cdot y'$ (attached chain-rule $y'$)",
        "Solved $y' = -\\frac{x^2}{y^2}$",
        "Applied Quotient Rule to find $y''$ and attached $y'$ when differentiating $y^2$",
        "Substituted $y' = -\\frac{x^2}{y^2}$ AND $x^3 + y^3 = 9$ to simplify to $y'' = -\\frac{18x}{y^5}$"
      ],
      solution: {
        cleanup: "No rewrite needed initially; keep the original identity $x^3 + y^3 = 9$ handy to simplify $y''$ at the end.",
        mapping: ["$u = -x^2,\\; u' = -2x$", "$v = y^2,\\; v' = 2y\\color{#ff4d6d}{y'}$", "Original curve: $x^3 + y^3 = 9$"],
        diff: "<strong>1st derivative:</strong> $3x^2 + 3y^2\\color{#ff4d6d}{y'} = 0 \\implies y' = -\\dfrac{x^2}{y^2}$.<br><strong>2nd derivative:</strong> $$y'' = -\\frac{(2x)(y^2) - (x^2)(2y\\color{#ff4d6d}{y'})}{(y^2)^2} = -\\frac{2xy^2 - 2x^2 y\\left(-\\frac{x^2}{y^2}\\right)}{y^4}$$",
        final: "Multiply numerator &amp; denominator by $y$ and factor GCF $-2x$: $$y'' = -\\frac{2xy^3 + 2x^4}{y^5} = -\\frac{2x(y^3 + x^3)}{y^5} = -\\frac{2x(9)}{y^5} = -\\frac{18x}{y^5}$$"
      },
      defaultTrap: "Missed inner derivative"
    },
    {
      id: "calc-alg-8",
      course: "diffcal",
      module: "Algebraic Core — Differentials & Linear Approx.",
      moduleKey: "algebraic",
      yield: "High-Yield",
      type: "cold-solve",
      prompt: "Use <strong>Differentials / Local Linear Approximation</strong> to estimate $\\sqrt[3]{26.7}$ to 4 decimal places (no calculator).",
      rubric: [
        "Chose $f(x) = x^{1/3}$, anchor $x_0 = 27$, and $dx = -0.3$ (negative sign!)",
        "Computed $f(27) = 3$ and $f'(x) = \\frac{1}{3}x^{-2/3} \\implies f'(27) = \\frac{1}{27}$",
        "Calculated $dy = \\frac{1}{27}(-0.3) = -\\frac{1}{90} \\approx -0.0111$",
        "Final estimate: $3 - 0.0111 = 2.9889$"
      ],
      solution: {
        cleanup: "Pick the nearest exact perfect cube $x_0 = 27$ and rewrite $f(x) = \\sqrt[3]{x} = x^{1/3}$. Note $dx = 26.7 - 27 = -0.3$.",
        mapping: ["$f(x) = x^{1/3}$", "$x_0 = 27,\\; f(27) = 3$", "$dx = -0.3$", "$f'(x) = \\frac{1}{3}x^{-2/3}$"],
        diff: "Evaluate the differential $dy = f'(x_0)\\,dx$:<br>$$f'(27) = \\frac{1}{3(27)^{2/3}} = \\frac{1}{3(9)} = \\frac{1}{27}$$<br>$$dy = \\frac{1}{27}(\\color{#ff4d6d}{-0.3}) = -\\frac{3}{270} = -\\frac{1}{90} \\approx -0.0111$$",
        final: "$$\\sqrt[3]{26.7} \\approx f(27) + dy = 3 - 0.0111 = 2.9889$$"
      },
      defaultTrap: "Sign flip"
    },
    {
      id: "calc-alg-9",
      course: "diffcal",
      module: "Algebraic Core — Instantaneous Rates",
      moduleKey: "algebraic",
      yield: "High-Yield",
      type: "cold-solve",
      prompt: "A spherical weather balloon is inflated at a constant rate of $\\frac{dV}{dt} = 36\\pi\\text{ cm}^3/\\text{s}$. At the instant when $r = 3\\text{ cm}$, find BOTH $\\frac{dr}{dt}$ and the rate of change of surface area $\\frac{dA}{dt}$.",
      rubric: [
        "Differentiated $V = \\frac{4}{3}\\pi r^3$ w.r.t. $t$ to get $\\frac{dV}{dt} = 4\\pi r^2 \\frac{dr}{dt}$",
        "Solved $\\frac{dr}{dt} = 1\\text{ cm/s}$ at $r = 3$",
        "Differentiated $A = 4\\pi r^2$ w.r.t. $t$ to get $\\frac{dA}{dt} = 8\\pi r \\frac{dr}{dt}$",
        "Obtained $\\frac{dA}{dt} = 24\\pi\\text{ cm}^2/\\text{s}$"
      ],
      solution: {
        cleanup: "Write geometry equations BEFORE plugging in $r = 3$: $V = \\frac{4}{3}\\pi r^3$ and $A = 4\\pi r^2$.",
        mapping: ["$V = \\frac{4}{3}\\pi r^3$", "$A = 4\\pi r^2$", "$\\frac{dV}{dt} = 36\\pi$", "$r = 3\\text{ cm}$"],
        diff: "Differentiate implicitly with respect to $t$ (attach red chain-rule $\\color{#ff4d6d}{\\frac{dr}{dt}}$):<br>$$\\frac{dV}{dt} = 4\\pi r^2 \\color{#ff4d6d}{\\frac{dr}{dt}} \\implies 36\\pi = 4\\pi(3)^2 \\color{#ff4d6d}{\\frac{dr}{dt}} \\implies \\frac{dr}{dt} = 1\\text{ cm/s}$$<br>$$\\frac{dA}{dt} = 8\\pi r \\color{#ff4d6d}{\\frac{dr}{dt}} = 8\\pi(3)(1)$$",
        final: "$$\\frac{dr}{dt} = 1\\text{ cm/s}, \\qquad \\frac{dA}{dt} = 24\\pi\\text{ cm}^2/\\text{s}$$"
      },
      defaultTrap: "Missed inner derivative"
    },

    // ================= HIGHEST-YIELD TRANSCENDENTALS & L'HÔPITAL =================
    {
      id: "calc-tr-1",
      course: "diffcal",
      module: "Transcendentals — Trig + Tangent/Normal",
      moduleKey: "transcendentals",
      yield: "Highest-Yield",
      type: "cold-solve",
      prompt: "Find the equations of BOTH the <strong>tangent line</strong> and the <strong>normal line</strong> to $$y = \\tan(2x)$$ at $x = \\dfrac{\\pi}{8}$.",
      rubric: [
        "Found point $(\\frac{\\pi}{8}, 1)$ since $\\tan(\\pi/4) = 1$",
        "Differentiated $y' = \\sec^2(2x)\\cdot 2$ (kept red inner derivative $2$!)",
        "Computed $m_T = 2\\sec^2(\\pi/4) = 2(\\sqrt{2})^2 = 4$ and $m_N = -\\frac{1}{4}$",
        "Wrote both point-slope / slope-intercept line equations cleanly"
      ],
      solution: {
        cleanup: "Find the y-coordinate first: $y\\!\\left(\\frac{\\pi}{8}\\right) = \\tan\\!\\left(\\frac{\\pi}{4}\\right) = 1 \\implies$ Point is $\\left(\\frac{\\pi}{8}, 1\\right)$.",
        mapping: ["$u = 2x$", "$\\color{#ff4d6d}{u' = 2}$", "$\\frac{d}{du}[\\tan u] = \\sec^2 u$", "$\\sec(\\frac{\\pi}{4}) = \\sqrt{2}$"],
        diff: "Differentiate with chain rule:<br>$$y' = \\sec^2(2x) \\cdot \\color{#ff4d6d}{2}$$<br>Evaluate slope at $x = \\frac{\\pi}{8}$: $m_T = 2\\sec^2\\!\\left(\\frac{\\pi}{4}\\right) = 2(\\sqrt{2})^2 = 4$.<br>Normal slope: $m_N = -\\dfrac{1}{m_T} = -\\dfrac{1}{4}$.",
        final: "<strong>Tangent:</strong> $y - 1 = 4\\left(x - \\frac{\\pi}{8}\\right) \\implies y = 4x + 1 - \\frac{\\pi}{2}$<br><strong>Normal:</strong> $y - 1 = -\\frac{1}{4}\\left(x - \\frac{\\pi}{8}\\right) \\implies y = -\\frac{1}{4}x + 1 + \\frac{\\pi}{32}$"
      },
      defaultTrap: "Missed inner derivative"
    },
    {
      id: "calc-tr-2",
      course: "diffcal",
      module: "Transcendentals — Inverse Trig",
      moduleKey: "transcendentals",
      yield: "Highest-Yield",
      type: "cold-solve",
      prompt: "Differentiate and simplify completely: $$y = x\\arcsin(2x) + \\frac{1}{2}\\sqrt{1 - 4x^2}$$",
      rubric: [
        "Pre-cleaned radical to $\\frac{1}{2}(1 - 4x^2)^{1/2}$",
        "Applied Product Rule on $x\\arcsin(2x)$ with red inner derivative $2$ on $\\arcsin(2x)$",
        "Included red inner derivative $(-8x)$ on the radical term",
        "Cancelled $\\pm \\frac{2x}{\\sqrt{1-4x^2}}$ to obtain clean answer $y' = \\arcsin(2x)$"
      ],
      solution: {
        cleanup: "Convert the square root into a fractional exponent before differentiating: $$y = x\\arcsin(2x) + \\frac{1}{2}(1 - 4x^2)^{1/2}$$",
        mapping: ["$u = x,\\; u' = 1$", "$v = \\arcsin(2x),\\; v' = \\frac{\\color{#ff4d6d}{2}}{\\sqrt{1 - (2x)^2}}$", "$w = 1 - 4x^2,\\; \\color{#ff4d6d}{w' = -8x}$"],
        diff: "$$y' = (1)\\arcsin(2x) + x\\cdot\\frac{\\color{#ff4d6d}{2}}{\\sqrt{1 - 4x^2}} + \\frac{1}{2}\\cdot\\frac{1}{2}(1 - 4x^2)^{-1/2}\\cdot(\\color{#ff4d6d}{-8x})$$",
        final: "Simplify the last coefficient ($\\frac{1}{4}(-8x) = -2x$) and combine like fractions:<br>$$y' = \\arcsin(2x) + \\cancel{\\frac{2x}{\\sqrt{1 - 4x^2}}} - \\cancel{\\frac{2x}{\\sqrt{1 - 4x^2}}} = \\arcsin(2x)$$"
      },
      defaultTrap: "Missed inner derivative"
    },
    {
      id: "calc-tr-3",
      course: "diffcal",
      module: "Transcendentals — Inverse Trig",
      moduleKey: "transcendentals",
      yield: "Highest-Yield",
      type: "trap-mcq",
      prompt: "<strong>Trap-Detector:</strong> Find $y'$ for $y = \\operatorname{arcsec}(e^{3x})$ (where $x > 0$).",
      options: [
        "$\\dfrac{3}{\\sqrt{e^{6x} - 1}}$",
        "$\\dfrac{3e^{3x}}{\\sqrt{e^{6x} - 1}}$",
        "$\\dfrac{1}{\\sqrt{e^{6x} - 1}}$",
        "$\\dfrac{3}{\\sqrt{1 - e^{6x}}}$"
      ],
      answerIndex: 0,
      solution: {
        cleanup: "Remember $(e^{3x})^2 = e^{6x}$ and since $e^{3x} > 0$ for all real $x$, $|e^{3x}| = e^{3x}$.",
        mapping: ["$u = e^{3x}$", "$\\color{#ff4d6d}{u' = 3e^{3x}}$", "$\\frac{d}{dx}[\\operatorname{arcsec} u] = \\frac{u'}{|u|\\sqrt{u^2 - 1}}$"],
        diff: "$$y' = \\frac{\\color{#ff4d6d}{3e^{3x}}}{|e^{3x}|\\sqrt{(e^{3x})^2 - 1}} = \\frac{3\\cancel{e^{3x}}}{\\cancel{e^{3x}}\\sqrt{e^{6x} - 1}}$$",
        final: "$$y' = \\frac{3}{\\sqrt{e^{6x} - 1}}$$"
      },
      defaultTrap: "Missed inner derivative"
    },
    {
      id: "calc-tr-4",
      course: "diffcal",
      module: "Transcendentals — Log Expansion Hack",
      moduleKey: "transcendentals",
      yield: "Highest-Yield",
      type: "cold-solve",
      prompt: "Use the <strong>Log Expansion Hack</strong> BEFORE differentiating to find $y'$ cleanly: $$y = \\ln\\left(\\frac{x^3\\sqrt{2x + 1}}{(x^2 + 4)^5}\\right)$$",
      rubric: [
        "Expanded into $3\\ln x + \\frac{1}{2}\\ln(2x+1) - 5\\ln(x^2+4)$ BEFORE taking any derivative",
        "Applied $\\frac{u'}{u}$ to each term with red inner derivatives $2$ and $2x$",
        "Cancelled $\\frac{1}{2}\\cdot 2 = 1$ to get $\\frac{3}{x} + \\frac{1}{2x+1} - \\frac{10x}{x^2+4}$"
      ],
      solution: {
        cleanup: "<strong>Log Expansion Pre-Cleanup</strong> (NEVER use Quotient Rule inside $\\ln$!):<br>$$y = 3\\ln x + \\frac{1}{2}\\ln(2x + 1) - 5\\ln(x^2 + 4)$$",
        mapping: ["$u_1 = x,\\; u_1' = 1$", "$u_2 = 2x+1,\\; \\color{#ff4d6d}{u_2' = 2}$", "$u_3 = x^2+4,\\; \\color{#ff4d6d}{u_3' = 2x}$"],
        diff: "Differentiate term-by-term using $(\\ln u)' = \\dfrac{\\color{#ff4d6d}{u'}}{u}$:<br>$$y' = 3\\cdot\\frac{1}{x} + \\frac{1}{2}\\cdot\\frac{\\color{#ff4d6d}{2}}{2x + 1} - 5\\cdot\\frac{\\color{#ff4d6d}{2x}}{x^2 + 4}$$",
        final: "$$y' = \\frac{3}{x} + \\frac{1}{2x + 1} - \\frac{10x}{x^2 + 4}$$"
      },
      defaultTrap: "Skipped algebraic pre-cleanup"
    },
    {
      id: "calc-tr-5",
      course: "diffcal",
      module: "Transcendentals — Variable Base/Exponent (u^v)",
      moduleKey: "transcendentals",
      yield: "Highest-Yield",
      type: "cold-solve",
      prompt: "Use <strong>Logarithmic Differentiation</strong> to find $y'$ for $$y = (2x + 1)^{\\sin(3x)}$$",
      rubric: [
        "Recognized $y = u(x)^{v(x)}$ and took $\\ln$ of both sides: $\\ln y = \\sin(3x)\\ln(2x+1)$",
        "Differentiated LHS as $\\frac{y'}{y}$ and applied Product Rule on RHS",
        "Included BOTH red inner derivatives: $3$ on $\\sin(3x)$ AND $2$ on $\\ln(2x+1)$",
        "Multiplied both sides by original $y = (2x+1)^{\\sin(3x)}$"
      ],
      solution: {
        cleanup: "Both base and exponent contain $x$, so take $\\ln$ of both sides to bring the exponent down:<br>$$\\ln y = \\sin(3x)\\cdot\\ln(2x + 1)$$",
        mapping: ["$u = \\sin(3x)$", "$u' = \\cos(3x)\\cdot\\color{#ff4d6d}{3}$", "$v = \\ln(2x + 1)$", "$v' = \\dfrac{\\color{#ff4d6d}{2}}{2x + 1}$"],
        diff: "Differentiate both sides w.r.t. $x$:<br>$$\\frac{y'}{y} = \\big(\\cos(3x)\\cdot\\color{#ff4d6d}{3}\\big)\\ln(2x + 1) + \\sin(3x)\\cdot\\frac{\\color{#ff4d6d}{2}}{2x + 1}$$",
        final: "Multiply by $y = (2x + 1)^{\\sin(3x)}$:<br>$$y' = (2x + 1)^{\\sin(3x)}\\left[3\\cos(3x)\\ln(2x + 1) + \\frac{2\\sin(3x)}{2x + 1}\\right]$$"
      },
      defaultTrap: "Used power rule on u^v"
    },
    {
      id: "calc-tr-6",
      course: "diffcal",
      module: "Transcendentals — Variable Base/Exponent (u^v)",
      moduleKey: "transcendentals",
      yield: "Highest-Yield",
      type: "trap-mcq",
      prompt: "<strong>Trap-Detector:</strong> A student writes $\\frac{d}{dx}[x^{\\tan x}] = (\\tan x)\\,x^{\\tan x - 1}\\sec^2 x$. What is the <strong>correct</strong> derivative?",
      options: [
        "$x^{\\tan x}\\left(\\sec^2 x \\ln x + \\dfrac{\\tan x}{x}\\right)$",
        "$x^{\\tan x}\\ln x \\cdot \\sec^2 x$",
        "$(\\tan x)x^{\\tan x - 1} + x^{\\tan x}\\sec^2 x$",
        "$x^{\\tan x}\\left(\\sec^2 x \\ln x - \\dfrac{\\tan x}{x}\\right)$"
      ],
      answerIndex: 0,
      solution: {
        cleanup: "NEVER apply Power Rule or Constant-Base Exponential Rule alone to $u^v$! Take $\\ln$: $\\ln y = \\tan x \\cdot \\ln x$.",
        mapping: ["$u = \\tan x,\\; u' = \\sec^2 x$", "$v = \\ln x,\\; v' = \\frac{1}{x}$", "LHS: $(\\ln y)' = \\frac{y'}{y}$"],
        diff: "$$\\frac{y'}{y} = (\\sec^2 x)(\\ln x) + (\\tan x)\\left(\\frac{1}{x}\\right)$$",
        final: "Multiply both sides by $y = x^{\\tan x}$: $$y' = x^{\\tan x}\\left(\\sec^2 x \\ln x + \\frac{\\tan x}{x}\\right)$$"
      },
      defaultTrap: "Used power rule on u^v"
    },
    {
      id: "calc-tr-7",
      course: "diffcal",
      module: "Transcendentals — Hyperbolic & Parity Shortcut",
      moduleKey: "transcendentals",
      yield: "Highest-Yield",
      type: "rule-spotter",
      prompt: "<strong>Odd/Even $n$th-Derivative Shortcut:</strong> Compute $\\dfrac{d^{25}}{dx^{25}}[\\sinh(2x)]$ AND $\\dfrac{d^{40}}{dx^{40}}[\\cosh(3x)]$.",
      options: [
        "$2^{25}\\cosh(2x)$ &nbsp;and&nbsp; $3^{40}\\cosh(3x)$",
        "$-2^{25}\\cosh(2x)$ &nbsp;and&nbsp; $3^{40}\\cosh(3x)$",
        "$2^{25}\\sinh(2x)$ &nbsp;and&nbsp; $3^{40}\\sinh(3x)$",
        "$2^{25}\\cosh(2x)$ &nbsp;and&nbsp; $-3^{40}\\cosh(3x)$"
      ],
      answerIndex: 0,
      solution: {
        cleanup: "Unlike $\\sin/\\cos$, hyperbolic $(\\sinh)' = +\\cosh$ and $(\\cosh)' = +\\sinh$ have <strong>NO sign flips</strong>!",
        mapping: ["$n = 25$ (ODD) &rarr; $\\sinh$ swaps to $\\cosh$", "$k = 2 \\implies \\color{#ff4d6d}{2^{25}}$", "$n = 40$ (EVEN) &rarr; $\\cosh$ stays $\\cosh$", "$k = 3 \\implies \\color{#ff4d6d}{3^{40}}$"],
        diff: "Each derivative pulls out a red chain-rule factor of $\\color{#ff4d6d}{k}$ and flips $\\sinh \\leftrightarrow \\cosh$:<br>25 swaps (odd): $\\color{#ff4d6d}{2^{25}}\\cosh(2x)$.<br>40 swaps (even): $\\color{#ff4d6d}{3^{40}}\\cosh(3x)$.",
        final: "$$\\frac{d^{25}}{dx^{25}}[\\sinh(2x)] = 2^{25}\\cosh(2x), \\qquad \\frac{d^{40}}{dx^{40}}[\\cosh(3x)] = 3^{40}\\cosh(3x)$$"
      },
      defaultTrap: "Sign flip"
    },
    {
      id: "calc-tr-8",
      course: "diffcal",
      module: "Transcendentals — Hyperbolic Product",
      moduleKey: "transcendentals",
      yield: "Highest-Yield",
      type: "cold-solve",
      prompt: "Differentiate and factor out the GCF: $$y = e^{2x}\\operatorname{sech}(3x)$$",
      rubric: [
        "Mapped $u = e^{2x} \\implies u' = 2e^{2x}$",
        "Remembered the MINUS sign on $(\\operatorname{sech} w)' = -\\operatorname{sech} w \\tanh w \\cdot w'$",
        "Included red inner derivative $3$ on $\\operatorname{sech}(3x)$",
        "Factored GCF $e^{2x}\\operatorname{sech}(3x)$ to obtain $e^{2x}\\operatorname{sech}(3x)[2 - 3\\tanh(3x)]$"
      ],
      solution: {
        cleanup: "Product of two functions; remember the hyperbolic sign split: first 3 ($\\sinh, \\cosh, \\tanh$) are $+$, last 3 ($\\coth, \\operatorname{sech}, \\operatorname{csch}$) are $-$!",
        mapping: ["$u = e^{2x}$", "$u' = e^{2x}\\cdot\\color{#ff4d6d}{2}$", "$v = \\operatorname{sech}(3x)$", "$v' = -\\operatorname{sech}(3x)\\tanh(3x)\\cdot\\color{#ff4d6d}{3}$"],
        diff: "Product Rule $y' = u'v + uv'$:<br>$$y' = \\color{#ff4d6d}{2}e^{2x}\\operatorname{sech}(3x) + e^{2x}\\big(-\\operatorname{sech}(3x)\\tanh(3x)\\cdot\\color{#ff4d6d}{3}\\big)$$",
        final: "Factor GCF $= e^{2x}\\operatorname{sech}(3x)$:<br>$$y' = e^{2x}\\operatorname{sech}(3x)\\big[2 - 3\\tanh(3x)\\big]$$"
      },
      defaultTrap: "Sign flip"
    },
    {
      id: "calc-lh-1",
      course: "diffcal",
      module: "L'Hôpital's Rule — ∞ - ∞ Combining",
      moduleKey: "lhopital",
      yield: "Highest-Yield",
      type: "cold-solve",
      prompt: "Evaluate using algebraic fraction combining and L'Hôpital's Rule: $$\\lim_{x \\to 1^+} \\left(\\frac{1}{\\ln x} - \\frac{1}{x - 1}\\right)$$",
      rubric: [
        "Identified indeterminate form $\\infty - \\infty$ and combined via LCD into $\\frac{x - 1 - \\ln x}{(x - 1)\\ln x}$ ($0/0$)",
        "Applied 1st L'Hôpital separately to top & bottom (used Product Rule on denominator)",
        "Cleared complex fractions by multiplying top & bottom by $x$ to get $\\frac{x - 1}{x\\ln x + x - 1}$ ($0/0$)",
        "Applied 2nd L'Hôpital to reach $\\frac{1}{2}$"
      ],
      solution: {
        cleanup: "Check form: $\\infty - \\infty$. Combine into a SINGLE fraction using LCD $= (x - 1)\\ln x$:<br>$$\\lim_{x\\to 1^+} \\frac{(x - 1) - \\ln x}{(x - 1)\\ln x} \\longrightarrow \\frac{0}{0}$$",
        mapping: ["$f(x) = x - 1 - \\ln x$", "$f'(x) = 1 - \\frac{1}{x}$", "$g(x) = (x - 1)\\ln x$", "$g'(x) = (1)\\ln x + \\frac{x - 1}{x}$"],
        diff: "<strong>1st L'Hôpital:</strong> $\\lim_{x\\to 1^+}\\dfrac{1 - \\frac{1}{x}}{\\ln x + 1 - \\frac{1}{x}}$. Multiply top &amp; bottom by $x$ (algebraic pre-cleanup before 2nd pass!):<br>$$\\lim_{x\\to 1^+} \\frac{x - 1}{x\\ln x + x - 1} \\longrightarrow \\frac{0}{0}$$<br><strong>2nd L'Hôpital:</strong> Num' $= 1$; Den' $= (1\\cdot\\ln x + x\\cdot\\frac{1}{x}) + 1 = \\ln x + 2$.",
        final: "Plug in $x = 1$: $$\\frac{1}{\\ln(1) + 2} = \\frac{1}{0 + 2} = \\frac{1}{2}$$"
      },
      defaultTrap: "L'Hopital not indeterminate"
    },
    {
      id: "calc-lh-2",
      course: "diffcal",
      module: "L'Hôpital's Rule — 0/0 & ∞/∞",
      moduleKey: "lhopital",
      yield: "Highest-Yield",
      type: "step-reveal",
      prompt: "Evaluate: $$\\lim_{x \\to 0} \\frac{e^{2x} - 1 - 2x}{x^2}$$",
      rubric: [
        "Verified $\\frac{0}{0}$ before 1st L'Hôpital",
        "Differentiated numerator $2e^{2x} - 2$ (kept red inner derivative $2$) and denominator $2x$",
        "Verified $\\frac{0}{0}$ STILL holds before 2nd L'Hôpital",
        "Evaluated $\\lim_{x\\to 0}\\frac{4e^{2x}}{2} = 2$"
      ],
      solution: {
        cleanup: "Check direct substitution at $x = 0$: $\\frac{e^0 - 1 - 0}{0} = \\frac{0}{0}$ (Indeterminate — L'Hôpital authorized!).",
        mapping: ["$f(x) = e^{2x} - 1 - 2x$", "$f'(x) = \\color{#ff4d6d}{2}e^{2x} - 2$", "$g(x) = x^2$", "$g'(x) = 2x$"],
        diff: "<strong>1st L'Hôpital:</strong> $\\lim_{x\\to 0} \\dfrac{\\color{#ff4d6d}{2}e^{2x} - 2}{2x} = \\lim_{x\\to 0} \\dfrac{e^{2x} - 1}{x} \\to \\dfrac{0}{0}$.<br><strong>2nd L'Hôpital:</strong> $\\lim_{x\\to 0} \\dfrac{\\color{#ff4d6d}{2}e^{2x}}{1}$.",
        final: "Plug in $x = 0$: $$\\frac{2e^0}{1} = 2$$"
      },
      defaultTrap: "Missed inner derivative"
    },
    {
      id: "calc-lh-3",
      course: "diffcal",
      module: "L'Hôpital's Rule — Trap Check",
      moduleKey: "lhopital",
      yield: "Highest-Yield",
      type: "trap-mcq",
      prompt: "<strong>Trap-Detector:</strong> Evaluate $\\displaystyle \\lim_{x \\to 0} \\frac{\\cos x}{x + 1}$. Why is applying L'Hôpital's Rule illegal here?",
      options: [
        "Limit $= 1$ by direct substitution; form is $\\frac{1}{1}$ (NOT indeterminate $\\frac{0}{0}$ or $\\frac{\\infty}{\\infty}$)",
        "Limit $= 0$; L'Hôpital gives $\\frac{-\\sin 0}{1} = 0$",
        "Limit $= -1$; cosine is negative near $0$",
        "Limit does not exist because denominator is linear"
      ],
      answerIndex: 0,
      solution: {
        cleanup: "ALWAYS test direct substitution FIRST before touching L'Hôpital!",
        mapping: ["$f(0) = \\cos(0) = 1$", "$g(0) = 0 + 1 = 1$", "Form $= \\frac{1}{1}$ (NOT indeterminate!)"],
        diff: "Blindly applying L'Hôpital gives the WRONG answer $\\frac{-\\sin 0}{1} = 0$! Because $\\frac{1}{1}$ is already finite and determinate, direct substitution finishes immediately.",
        final: "$$\\lim_{x \\to 0} \\frac{\\cos x}{x + 1} = \\frac{1}{1} = 1$$"
      },
      defaultTrap: "L'Hopital not indeterminate"
    },
    {
      id: "calc-lh-4",
      course: "diffcal",
      module: "L'Hôpital's Rule — ∞ - ∞ Trig Combine",
      moduleKey: "lhopital",
      yield: "Highest-Yield",
      type: "cold-solve",
      prompt: "Evaluate: $$\\lim_{x \\to 0^+} \\left(\\csc x - \\frac{1}{x}\\right)$$",
      rubric: [
        "Rewrote $\\csc x = \\frac{1}{\\sin x}$ and combined via LCD into $\\frac{x - \\sin x}{x\\sin x}$ ($0/0$)",
        "1st L'Hôpital gave $\\frac{1 - \\cos x}{\\sin x + x\\cos x}$ (Product Rule on $x\\sin x$, still $0/0$)",
        "2nd L'Hôpital gave $\\frac{\\sin x}{2\\cos x - x\\sin x} = \\frac{0}{2} = 0$"
      ],
      solution: {
        cleanup: "Rewrite $\\csc x = \\frac{1}{\\sin x}$ and combine the $\\infty - \\infty$ difference into one fraction:<br>$$\\lim_{x\\to 0^+} \\frac{x - \\sin x}{x\\sin x} \\longrightarrow \\frac{0}{0}$$",
        mapping: ["$f(x) = x - \\sin x$", "$f'(x) = 1 - \\cos x$", "$g(x) = x\\sin x$", "$g'(x) = \\sin x + x\\cos x$"],
        diff: "<strong>1st L'Hôpital:</strong> $\\lim_{x\\to 0^+} \\dfrac{1 - \\cos x}{\\sin x + x\\cos x} \\to \\dfrac{0}{0}$.<br><strong>2nd L'Hôpital:</strong> $\\lim_{x\\to 0^+} \\dfrac{\\sin x}{\\cos x + (\\cos x - x\\sin x)} = \\lim_{x\\to 0^+} \\dfrac{\\sin x}{2\\cos x - x\\sin x}$.",
        final: "Plug in $x = 0$: $$\\frac{0}{2(1) - 0} = 0$$"
      },
      defaultTrap: "L'Hopital not indeterminate"
    },

    // ================= EXTRA MOCK #2 VARIANT BANK (FRESH 8-Q COVERAGE) =================
    {
      id: "calc-m2-q1",
      course: "diffcal",
      module: "Low-Yield Quick Check",
      moduleKey: "low",
      yield: "Low-Yield",
      type: "cold-solve",
      prompt: "Evaluate the trig limit WITHOUT L'Hôpital: $$\\lim_{x \\to 0} \\frac{1 - \\cos(4x)}{x^2}$$",
      rubric: [
        "Multiplied top & bottom by conjugate $(1 + \\cos(4x))$ OR used half-angle $1 - \\cos(4x) = 2\\sin^2(2x)$",
        "Matched argument $\\left(\\frac{\\sin(2x)}{2x}\\right)^2$ cleanly",
        "Evaluated final limit $= 8$"
      ],
      solution: {
        cleanup: "Use the trig identity $1 - \\cos(4x) = 2\\sin^2(2x)$ (fastest algebraic pre-cleanup!).",
        mapping: ["$1 - \\cos(2\\theta) = 2\\sin^2\\theta$", "$\\theta = 2x$", "$\\lim_{u\\to 0}\\frac{\\sin u}{u} = 1$"],
        diff: "$$\\lim_{x\\to 0} \\frac{2\\sin^2(2x)}{x^2} = 2\\lim_{x\\to 0}\\left(\\frac{\\sin(2x)}{\\color{#ff4d6d}{2x}}\\cdot\\color{#ff4d6d}{2}\\right)^2 = 2(1\\cdot 2)^2$$",
        final: "$$\\lim_{x\\to 0} \\frac{1 - \\cos(4x)}{x^2} = 8$$"
      },
      defaultTrap: "Skipped algebraic pre-cleanup"
    },
    {
      id: "calc-m2-q2",
      course: "diffcal",
      module: "Algebraic Core — Quotient & GCF",
      moduleKey: "algebraic",
      yield: "High-Yield",
      type: "cold-solve",
      prompt: "Differentiate and simplify completely into a single factored fraction: $$y = \\frac{(2x + 3)^3}{\\sqrt{x^2 + 1}}$$",
      rubric: [
        "Rewrote denominator as $(x^2 + 1)^{1/2}$",
        "Applied Quotient Rule with BOTH inner derivatives ($2$ on $(2x+3)^3$, $2x$ on $(x^2+1)^{1/2}$)",
        "Factored GCF $(2x+3)^2 (x^2+1)^{-1/2}$ from numerator",
        "Simplified cleanly to $\\frac{(2x + 3)^2(4x^2 - 3x + 6)}{(x^2 + 1)^{3/2}}$"
      ],
      solution: {
        cleanup: "Write radical as fractional exponent: $y = \\dfrac{(2x + 3)^3}{(x^2 + 1)^{1/2}}$.",
        mapping: ["$u = (2x+3)^3,\\; u' = 3(2x+3)^2(\\color{#ff4d6d}{2}) = 6(2x+3)^2$", "$v = (x^2+1)^{1/2}$", "$v' = \\frac{1}{2}(x^2+1)^{-1/2}(\\color{#ff4d6d}{2x}) = x(x^2+1)^{-1/2}$"],
        diff: "$$y' = \\frac{6(2x+3)^2(x^2+1)^{1/2} - (2x+3)^3 \\cdot x(x^2+1)^{-1/2}}{x^2 + 1}$$",
        final: "Factor GCF $= (2x+3)^2(x^2+1)^{-1/2}$:<br>$$y' = \\frac{(2x+3)^2(x^2+1)^{-1/2}\\big[6(x^2+1) - x(2x+3)\\big]}{x^2 + 1} = \\frac{(2x+3)^2(4x^2 - 3x + 6)}{(x^2 + 1)^{3/2}}$$"
      },
      defaultTrap: "Missed inner derivative"
    },
    {
      id: "calc-m2-q3",
      course: "diffcal",
      module: "Algebraic Core — Implicit Differentiation",
      moduleKey: "algebraic",
      yield: "High-Yield",
      type: "cold-solve",
      prompt: "Find the slope $y'$ of the implicit curve $x^2 + xy + y^2 = 7$ at the point $(2, 1)$, and write the tangent line equation.",
      rubric: [
        "Used Product Rule on $xy \\to y + x y'$",
        "Differentiated $y^2$ as $2y y'$",
        "Solved $y' = -\\frac{2x + y}{x + 2y} = -\\frac{5}{4}$ at $(2, 1)$",
        "Tangent line: $y - 1 = -\\frac{5}{4}(x - 2) \\implies 5x + 4y = 14$"
      ],
      solution: {
        cleanup: "Confirm $(2,1)$ is on the curve: $4 + 2 + 1 = 7$. Flag $xy$ for Product Rule before differentiating!",
        mapping: ["$(x^2)' = 2x$", "$(xy)' = 1\\cdot y + x\\color{#ff4d6d}{y'}$", "$(y^2)' = 2y\\color{#ff4d6d}{y'}$", "$(7)' = 0$"],
        diff: "$$2x + y + x\\color{#ff4d6d}{y'} + 2y\\color{#ff4d6d}{y'} = 0 \\implies \\color{#ff4d6d}{y'}(x + 2y) = -(2x + y)$$<br>$$y' = -\\frac{2x + y}{x + 2y} \\implies m_T = -\\frac{2(2) + 1}{2 + 2(1)} = -\\frac{5}{4}$$",
        final: "Tangent line: $$y - 1 = -\\frac{5}{4}(x - 2) \\iff y = -\\frac{5}{4}x + \\frac{7}{2}$$"
      },
      defaultTrap: "Missed inner derivative"
    },
    {
      id: "calc-m2-q4",
      course: "diffcal",
      module: "Algebraic Core — Differentials & Linear Approx.",
      moduleKey: "algebraic",
      yield: "High-Yield",
      type: "cold-solve",
      prompt: "Use Differentials to approximate $\\sqrt[3]{65}$ to 4 decimal places.",
      rubric: [
        "Set $f(x) = x^{1/3}$, $x_0 = 64$, $dx = +1$",
        "Computed $f(64) = 4$ and $f'(64) = \\frac{1}{3(64)^{2/3}} = \\frac{1}{48}$",
        "Calculated $dy = \\frac{1}{48} \\approx 0.0208$",
        "Final approximation: $4.0208$"
      ],
      solution: {
        cleanup: "Nearest perfect cube is $x_0 = 64 = 4^3$, so $dx = 65 - 64 = +1$. Rewrite $f(x) = x^{1/3}$.",
        mapping: ["$f(x) = x^{1/3}$", "$x_0 = 64,\\; f(64) = 4$", "$dx = +1$", "$f'(x) = \\frac{1}{3}x^{-2/3}$"],
        diff: "$$f'(64) = \\frac{1}{3(\\sqrt[3]{64})^2} = \\frac{1}{3(16)} = \\frac{1}{48}$$<br>$$dy = f'(64)\\,dx = \\frac{1}{48}(1) \\approx 0.02083$$",
        final: "$$\\sqrt[3]{65} \\approx 4 + 0.0208 = 4.0208$$"
      },
      defaultTrap: "Skipped algebraic pre-cleanup"
    },
    {
      id: "calc-m2-q5",
      course: "diffcal",
      module: "Transcendentals — Trig & Inverse Trig",
      moduleKey: "transcendentals",
      yield: "Highest-Yield",
      type: "cold-solve",
      prompt: "Differentiate and simplify cleanly: $$y = \\arctan\\!\\left(\\frac{e^x - e^{-x}}{2}\\right)$$",
      rubric: [
        "Recognized $\\frac{e^x - e^{-x}}{2} = \\sinh x$ (major algebraic pre-cleanup!)",
        "Applied $(\\arctan u)' = \\frac{u'}{1 + u^2}$ with $u = \\sinh x,\\; u' = \\cosh x$",
        "Used hyperbolic identity $1 + \\sinh^2 x = \\cosh^2 x$",
        "Simplified to $y' = \\operatorname{sech} x$"
      ],
      solution: {
        cleanup: "<strong>Genius Pre-Cleanup:</strong> Recognize the definition of hyperbolic sine: $\\dfrac{e^x - e^{-x}}{2} = \\sinh x$, so $y = \\arctan(\\sinh x)$!",
        mapping: ["$u = \\sinh x$", "$\\color{#ff4d6d}{u' = \\cosh x}$", "Identity: $1 + \\sinh^2 x = \\cosh^2 x$"],
        diff: "$$y' = \\frac{\\color{#ff4d6d}{\\cosh x}}{1 + \\sinh^2 x} = \\frac{\\cosh x}{\\cosh^2 x}$$",
        final: "$$y' = \\frac{1}{\\cosh x} = \\operatorname{sech} x$$"
      },
      defaultTrap: "Skipped algebraic pre-cleanup"
    },
    {
      id: "calc-m2-q6",
      course: "diffcal",
      module: "Transcendentals — Exp/Log & u^v",
      moduleKey: "transcendentals",
      yield: "Highest-Yield",
      type: "cold-solve",
      prompt: "Use Logarithmic Differentiation to find $y'$ for $$y = (x^2 + 1)^{\\ln x}$$",
      rubric: [
        "Took $\\ln$ of both sides: $\\ln y = \\ln x \\cdot \\ln(x^2 + 1)$",
        "Differentiated LHS as $y'/y$ and applied Product Rule on RHS",
        "Included red inner derivative $2x$ on $\\ln(x^2 + 1)$",
        "Multiplied by $y = (x^2 + 1)^{\\ln x}$"
      ],
      solution: {
        cleanup: "Variable base AND variable exponent $\\implies$ take $\\ln$ of both sides:<br>$$\\ln y = \\ln x \\cdot \\ln(x^2 + 1)$$",
        mapping: ["$u = \\ln x,\\; u' = \\frac{1}{x}$", "$v = \\ln(x^2 + 1)$", "$v' = \\dfrac{\\color{#ff4d6d}{2x}}{x^2 + 1}$"],
        diff: "$$\\frac{y'}{y} = \\frac{1}{x}\\ln(x^2 + 1) + \\ln x \\cdot \\frac{\\color{#ff4d6d}{2x}}{x^2 + 1}$$",
        final: "$$y' = (x^2 + 1)^{\\ln x}\\left[\\frac{\\ln(x^2 + 1)}{x} + \\frac{2x\\ln x}{x^2 + 1}\\right]$$"
      },
      defaultTrap: "Used power rule on u^v"
    },
    {
      id: "calc-m2-q7",
      course: "diffcal",
      module: "Transcendentals — Hyperbolic Derivatives",
      moduleKey: "transcendentals",
      yield: "Highest-Yield",
      type: "cold-solve",
      prompt: "Find $y'$ for $y = \\ln(\\cosh(4x)) - \\frac{1}{2}\\tanh^2(4x)$ and simplify using a hyperbolic identity.",
      rubric: [
        "Differentiated $\\ln(\\cosh(4x)) \\to 4\\tanh(4x)$ (with red inner derivative $4$)",
        "Applied General Power Rule to $-\\frac{1}{2}[\\tanh(4x)]^2$ with inner derivative $4\\operatorname{sech}^2(4x)$",
        "Factored GCF $4\\tanh(4x)$ and used $1 - \\operatorname{sech}^2 u = \\tanh^2 u$",
        "Final clean answer: $4\\tanh^3(4x)$"
      ],
      solution: {
        cleanup: "Rewrite the second term as $-\\frac{1}{2}[\\tanh(4x)]^2$ to make the General Power Rule unmistakable.",
        mapping: ["$u = \\cosh(4x),\\; \\color{#ff4d6d}{u' = 4\\sinh(4x)}$", "$w = \\tanh(4x),\\; \\color{#ff4d6d}{w' = 4\\operatorname{sech}^2(4x)}$", "Identity: $1 - \\operatorname{sech}^2\\theta = \\tanh^2\\theta$"],
        diff: "$$y' = \\frac{\\color{#ff4d6d}{4\\sinh(4x)}}{\\cosh(4x)} - \\frac{1}{2}\\cdot 2\\tanh(4x)\\cdot\\color{#ff4d6d}{4\\operatorname{sech}^2(4x)}$$<br>$$y' = 4\\tanh(4x) - 4\\tanh(4x)\\operatorname{sech}^2(4x)$$",
        final: "Factor GCF $= 4\\tanh(4x)$:<br>$$y' = 4\\tanh(4x)\\big[1 - \\operatorname{sech}^2(4x)\\big] = 4\\tanh^3(4x)$$"
      },
      defaultTrap: "Missed inner derivative"
    },
    {
      id: "calc-m2-q8",
      course: "diffcal",
      module: "L'Hôpital's Rule — 1^∞ Exponential Form",
      moduleKey: "lhopital",
      yield: "Highest-Yield",
      type: "cold-solve",
      prompt: "Evaluate using L'Hôpital's Rule: $$\\lim_{x \\to \\infty} \\left(1 + \\frac{3}{x}\\right)^{2x}$$",
      rubric: [
        "Recognized indeterminate form $1^\\infty$ and took $\\ln L = \\lim_{x\\to\\infty} 2x\\ln(1 + 3/x)$",
        "Rewrote $0\\cdot\\infty$ as $\\frac{2\\ln(1 + 3/x)}{1/x}$ ($0/0$)",
        "Applied L'Hôpital carefully with inner derivative $-3/x^2$ to get $\\ln L = 6$",
        "Exponentiated back: $L = e^6$"
      ],
      solution: {
        cleanup: "Check form: $1^\\infty$. Let $L = \\lim_{x\\to\\infty}(1 + 3/x)^{2x}$, take $\\ln$, and push $x$ to denominator as $x^{-1}$:<br>$$\\ln L = \\lim_{x\\to\\infty} \\frac{2\\ln(1 + 3x^{-1})}{x^{-1}} \\longrightarrow \\frac{0}{0}$$",
        mapping: ["$f(x) = 2\\ln(1 + 3x^{-1})$", "$f'(x) = 2\\cdot\\frac{\\color{#ff4d6d}{-3x^{-2}}}{1 + 3x^{-1}}$", "$g(x) = x^{-1}$", "$g'(x) = -x^{-2}$"],
        diff: "Apply L'Hôpital (the $-x^{-2}$ cancels cleanly!):<br>$$\\ln L = \\lim_{x\\to\\infty} \\frac{2\\cdot\\frac{\\color{#ff4d6d}{-3x^{-2}}}{1 + 3/x}}{-x^{-2}} = \\lim_{x\\to\\infty} \\frac{6}{1 + 3/x} = 6$$",
        final: "Don't forget to exponentiate back! $$L = e^{\\ln L} = e^6$$"
      },
      defaultTrap: "L'Hopital not indeterminate"
    }
  ];

  // Two distinct 8-Question Cover-to-Cover Mock Exam Blueprints (Weighted)
  window.FSH.CALC_MOCK_SETS = [
    {
      id: "calc-mock-1",
      title: "8-Question DiffCal Mock #1 (Tue Morning Target)",
      durationMin: 90,
      questionIds: [
        "calc-ly-1",   // Q1: Low-Yield Domain
        "calc-alg-2",  // Q2: Product/General Power + GCF
        "calc-alg-4",  // Q3: Chain Rule Case A Parametric (1st & 2nd)
        "calc-alg-8",  // Q4: Differentials (Cube Root Approx)
        "calc-tr-1",   // Q5: Trig + Tangent/Normal Line
        "calc-tr-5",   // Q6: Variable Base/Exponent y = u^v
        "calc-tr-8",   // Q7: Hyperbolic Derivative + GCF
        "calc-lh-1"    // Q8: L'Hôpital ∞ - ∞ Fraction Combining
      ]
    },
    {
      id: "calc-mock-2",
      title: "8-Question DiffCal Final Mock #2 (Wed Night Target)",
      durationMin: 90,
      questionIds: [
        "calc-m2-q1",  // Q1: Low-Yield Trig Limit
        "calc-m2-q2",  // Q2: Quotient + General Power + GCF
        "calc-m2-q3",  // Q3: Implicit Differentiation + Tangent
        "calc-m2-q4",  // Q4: Differentials (Cube Root 65)
        "calc-m2-q5",  // Q5: Inverse Trig + Hyperbolic Pre-Cleanup
        "calc-m2-q6",  // Q6: Variable Base/Exponent u^v
        "calc-m2-q7",  // Q7: Hyperbolic + Identity GCF
        "calc-m2-q8"   // Q8: L'Hôpital 1^∞
      ]
    }
  ];
})();
