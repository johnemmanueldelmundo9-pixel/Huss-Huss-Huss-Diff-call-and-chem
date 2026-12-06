(function () {
  window.FSH = window.FSH || {};

  // Helper to wrap recall cells consistently
  function rc(html) {
    return '<div class="recall-cell" tabindex="0"><div class="recall-inner">' + html + '</div></div>';
  }

  window.FSH.CALC_SHEETS = [
    {
      id: "low-yield",
      tier: "low",
      badge: "LOW-YIELD QUICK CHECK · ~10–15% EXAM WEIGHT",
      title: "Foundations, Domain/Range, Limits & Continuity",
      subtitle: "Keep this tight — scan with Cover & Recall, don't sink hours here. Usually Q1 on an 8-Q exam.",
      collapsible: true,
      cards: [
        {
          title: "Functions, Vertical Line Test, Symmetry & Composites",
          headers: ["Concept", "Test / Formula (Click to Reveal)", "Exam Trap Alert"],
          rows: [
            ["Vertical Line Test", rc("A relation is a function iff every vertical line $x = c$ cuts the graph at <strong>most once</strong>."), "Circle $x^2 + y^2 = r^2$ fails (two $y$ per $x$)."],
            ["Even Function", rc("$f(-x) = f(x)$ — symmetric about the <strong>$y$-axis</strong> (e.g., $x^2, |x|, \\cos x, \\cosh x$)"), "Even $\\times$ Even = Even; Odd $\\times$ Odd = Even!"],
            ["Odd Function", rc("$f(-x) = -f(x)$ — symmetric about the <strong>origin</strong> (e.g., $x^3, \\sin x, \\tan x, \\sinh x$)"), "Even $\\times$ Odd = Odd; $f(x)+c$ breaks odd symmetry."],
            ["Composite $(f\\circ g)(x)$", rc("$f(g(x))$ — Domain requires $x \\in \\text{Dom}(g)$ <strong>AND</strong> $g(x) \\in \\text{Dom}(f)$"), "Never cancel before checking inner $g(x)$ restrictions!"]
          ]
        },
        {
          title: "Complete Domain & Range Matrix (All 10 Families)",
          headers: ["Function Family", "Domain (Cover & Recall)", "Range (Cover & Recall)"],
          rows: [
            ["Polynomial $P(x)$", rc("$(-\\infty, \\infty)$"), rc("Odd deg: $(-\\infty,\\infty)$; Even deg: bounded 1 side")],
            ["Rational $P(x)/Q(x)$", rc("$Q(x) \\ne 0$"), rc("Check horizontal asymptote / holes")],
            ["Radical $\\sqrt[n]{u}$", rc("Even $n$: $u \\ge 0$; Odd $n$: all $\\mathbb{R}$"), rc("Even $n$: $[0, \\infty)$; Odd $n$: $(-\\infty, \\infty)$")],
            ["Exponential $a^x$ ($a>0, a\\ne 1$)", rc("$(-\\infty, \\infty)$"), rc("$(0, \\infty)$ (strictly positive!)")],
            ["Logarithmic $\\log_a(u)$", rc("$u > 0$ (strictly positive — never $0$)"), rc("$(-\\infty, \\infty)$")],
            ["Trig $\\sin x, \\cos x$ / $\\tan x$", rc("$\\sin,\\cos$: $\\mathbb{R}$; $\\tan$: $x \\ne \\frac{\\pi}{2}+k\\pi$"), rc("$\\sin,\\cos$: $[-1,1]$; $\\tan$: $\\mathbb{R}$")],
            ["Inverse Trig $\\arcsin, \\arccos, \\arctan$", rc("$\\arcsin,\\arccos$: $[-1,1]$; $\\arctan$: $\\mathbb{R}$"), rc("$\\arcsin$: $[-\\frac{\\pi}{2},\\frac{\\pi}{2}]$; $\\arccos$: $[0,\\pi]$; $\\arctan$: $(-\\frac{\\pi}{2},\\frac{\\pi}{2})$")],
            ["Hyperbolic $\\sinh x, \\cosh x, \\tanh x$", rc("All $\\mathbb{R}$"), rc("$\\sinh$: $\\mathbb{R}$; $\\cosh$: $[1,\\infty)$; $\\tanh$: $(-1,1)$")],
            ["Absolute Value $|x|$", rc("$(-\\infty, \\infty)$"), rc("$[0, \\infty)$")],
            ["Piecewise $f(x)$", rc("Union of each piece's active interval"), rc("Check endpoint values & boundary jumps")]
          ]
        },
        {
          title: "Limits & 3-Part Continuity Test",
          headers: ["Topic", "Rule / Key Limit (Cover & Recall)", "Key Check"],
          rows: [
            ["One-Sided Limits", rc("$\\lim_{x\\to c} f(x) = L \\iff \\lim_{x\\to c^-} f(x) = \\lim_{x\\to c^+} f(x) = L$"), "Mandatory for piecewise, $|x|/x$, and vertical asymptotes."],
            ["Infinite Limits ($x\\to \\pm\\infty$)", rc("Divide by highest power of $x$ in denominator. Watch $\\sqrt{x^2} = |x| = -x$ when $x \\to -\\infty$!"), "Negative-infinity square-root sign flip is a classic trap."],
            ["Special Trig Limits", rc("$\\lim_{u\\to 0}\\frac{\\sin u}{u} = 1$, $\\quad \\lim_{u\\to 0}\\frac{1-\\cos u}{u} = 0$, $\\quad \\lim_{u\\to 0}\\frac{\\tan u}{u} = 1$"), "Match argument $u$: $\\frac{\\sin(5x)}{3x} = \\frac{5}{3}\\cdot\\frac{\\sin(5x)}{5x} \\to \\frac{5}{3}$."],
            ["3-Part Continuity at $x = c$", rc("1) $f(c)$ is defined &nbsp; 2) $\\lim_{x\\to c} f(x)$ exists &nbsp; 3) $\\lim_{x\\to c} f(x) = f(c)$"), "Fails (2) = Jump/Infinite; Fails (1) or (3) = Removable hole."]
          ]
        },
        {
          title: "Graphing Rational Functions $f(x) = P(x)/Q(x)$ — 5-Step Checklist",
          headers: ["Property", "Exact Rule (Cover & Recall)", "Graphing Trap Alert"],
          rows: [
            ["1. Domain &amp; Holes", rc("Factor $P(x)$ and $Q(x)$ FIRST. Domain: $Q(x) \\ne 0$. Cancelled common factors $(x-c)$ produce a <strong>removable hole</strong> at $x=c$."), "Always check domain BEFORE cancelling factors!"],
            ["2. Vertical Asymptotes (VA)", rc("Set the <strong>reduced</strong> denominator $Q_{\\text{red}}(x) = 0$. Graph never crosses a VA ($f(x)\\to \\pm\\infty$)."), "A cancelled factor is a HOLE, NOT a vertical asymptote!"],
            ["3. Horizontal Asymptote (HA) by Degree", rc("Let $n=\\deg P,\\; m=\\deg Q$:<br>• $n < m \\implies y = 0$<br>• $n = m \\implies y = \\dfrac{a_n}{b_m}$ (ratio of leading coeffs)<br>• $n > m \\implies$ <strong>No HA</strong> (if $n = m+1$, slant/oblique asymptote via polynomial division)"), "Graphs CAN cross a horizontal asymptote in the middle — HA only governs $x\\to\\pm\\infty$!"],
            ["4. $x$- &amp; $y$-Intercepts", rc("$x$-intercepts: set $P_{\\text{red}}(x) = 0$.<br>$y$-intercept: evaluate $f(0)$ (if $0 \\in \\text{Dom}$)."), "Plot intercepts immediately as anchor dots."],
            ["5. Interval Test Points", rc("Split the $x$-axis at all VAs and $x$-intercepts; pick 1 easy test point in each interval to check sign ($+$ above / $-$ below axis) &amp; branch direction."), "Test points prevent sketching a branch on the wrong side of the asymptote!"]
          ],
          trap: "<strong>Visual Sketcher Ready:</strong> Open <em>Interactive Visualizers &rarr; Rational &amp; Logarithmic Graph Sketcher</em> to see VAs, HAs, holes, and test points plotted live!"
        },
        {
          title: "Graphing Logarithmic Functions $\\log_a(g(x))$ &amp; $\\ln(g(x))$ — Property Card",
          headers: ["Property", "Exact Rule (Cover & Recall)", "Visual Cue / Trap Alert"],
          rows: [
            ["Domain &amp; Range", rc("<strong>Domain:</strong> Strictly $g(x) > 0$ (argument NEVER $\\le 0$!).<br><strong>Range:</strong> $(-\\infty, \\infty)$ always."), "Inequality sign flips if $g(x)$ has a negative $x$-coefficient (e.g., $4-x > 0 \\implies x < 4$)!"],
            ["Vertical Asymptote (VA)", rc("Set inner argument $g(x) = 0$ (for $y = \\log_a(x-h)+k$, VA is $x = h$)."), "Log graphs have a <strong>Vertical</strong> asymptote (never horizontal) — inverse of $a^x$!"],
            ["Increasing vs. Decreasing", rc("• Base $a > 1$ (e.g., $\\ln x, \\log_2 x, \\log_{10} x$): strictly <strong>INCREASING</strong> ($\\nearrow$)<br>• Base $0 < a < 1$ (e.g., $\\log_{1/2} x$): strictly <strong>DECREASING</strong> ($\\searrow$)"), "For $0 < a < 1$, the curve drops from $+\\infty$ near the VA down through $(1,0)$ to $-\\infty$!"],
            ["4 Key Anchor Points for $y = \\log_a(x)$", rc("$$\\left(\\frac{1}{a},\\; -1\\right), \\quad (1,\\; 0), \\quad (a,\\; 1), \\quad (a^2,\\; 2)$$"), "For $y = \\log_a(x - h) + k$, shift every $x$ by $+h$ and every $y$ by $+k$!"]
          ]
        }
      ]
    },
    {
      id: "high-yield",
      tier: "high",
      badge: "HIGH-YIELD ALGEBRAIC CORE · ~35–40% EXAM WEIGHT",
      title: "Increment Method, Differentiation Rules, Chain Rule (A/B/C), Implicit, Differentials & Rates",
      subtitle: "ALWAYS do algebraic pre-cleanup first, map u/v explicitly, highlight inner derivatives in RED, and factor the GCF.",
      collapsible: false,
      cards: [
        {
          title: "3-Step Increment Method & Core Algebraic Rules",
          headers: ["Rule", "Formula (Cover & Recall)", "Pre-Cleanup & Trap Check"],
          rows: [
            ["3-Step Increment Method", rc("Step 1: $\\Delta y = f(x+\\Delta x)-f(x)$<br>Step 2: Simplify $\\frac{\\Delta y}{\\Delta x}$ (cancel $\\Delta x$)<br>Step 3: $y' = \\lim_{\\Delta x\\to 0}\\frac{\\Delta y}{\\Delta x}$"), "Use LCD for fractions and conjugate for square roots."],
            ["Power Rule", rc("$\\frac{d}{dx}[x^n] = n x^{n-1}$"), "Rewrite $\\frac{1}{\\sqrt[3]{x^2}} = x^{-2/3}$ BEFORE differentiating!"],
            ["Product Rule", rc("$\\frac{d}{dx}[u\\cdot v] = u'v + u v'$"), "Factor out lowest negative/fractional power GCF afterward."],
            ["Quotient Rule", rc("$\\frac{d}{dx}\\left[\\frac{u}{v}\\right] = \\frac{u'v - u v'}{v^2}$"), "Order matters! Minus sign is on $u v'$. Constant on top? Rewrite as $c\\cdot v^{-1}$."],
            ["General Power Rule", rc("$\\frac{d}{dx}[u^n] = n u^{n-1} \\cdot \\color{#ff4d6d}{u'}$"), "Never drop the red chain-rule factor $\\color{#ff4d6d}{u'}$!"]
          ]
        },
        {
          title: "Chain Rule: Cases A, B, and C + Implicit & Higher-Order",
          headers: ["Technique", "Exact Formula (Cover & Recall)", "Exam Trap Alert"],
          rows: [
            ["Chain Rule Case A (Parametric)", rc("$\\frac{dy}{dx} = \\frac{dy/dt}{dx/dt}$<br>$\\frac{d^2y}{dx^2} = \\frac{\\frac{d}{dt}\\left(\\frac{dy}{dx}\\right)}{\\color{#ff4d6d}{dx/dt}}$"), "<strong>HUGE TRAP:</strong> $\\frac{d^2y}{dx^2} \\ne \\frac{d^2y/dt^2}{d^2x/dt^2}$! Must divide by $dx/dt$ again!"],
            ["Chain Rule Case B (Composite)", rc("$y = f(u),\\; u = g(x) \\implies \\frac{dy}{dx} = \\frac{dy}{du} \\cdot \\color{#ff4d6d}{\\frac{du}{dx}}$"), "Peel outer-to-inner; substitute $u$ back into $x$ at the end."],
            ["Chain Rule Case C (Inverse)", rc("$x = f(y) \\implies \\frac{dy}{dx} = \\frac{1}{dx/dy}$"), "Fastest method when $x$ is already isolated in terms of $y$."],
            ["Implicit Differentiation", rc("Differentiate both sides w.r.t. $x$; multiply every $y$-derivative by $\\color{#ff4d6d}{y'}$. Group $y'$ terms and solve."), "Product terms like $xy$ need Product Rule: $1\\cdot y + x\\color{#ff4d6d}{y'}$. For $y''$, sub $y'$ and original equation!"],
            ["Differentials & Linear Approx.", rc("$dy = f'(x)\\,dx$<br>$f(x_0 + \\Delta x) \\approx f(x_0) + f'(x_0)\\,dx$"), "For $\\sqrt[3]{26.7}$: pick nearest perfect cube $x_0 = 27$, $dx = -0.3$ (keep the minus sign!)."],
            ["Instantaneous Rates of Change", rc("Velocity $v = \\frac{ds}{dt}$, Accel $a = \\frac{dv}{dt}$. Related rates: differentiate geometric eq. w.r.t. $t$ attaching $\\color{#ff4d6d}{\\frac{dr}{dt}}, \\color{#ff4d6d}{\\frac{dh}{dt}}$."), "Plug numerical values ONLY AFTER differentiating!"]
          ],
          trap: "<strong>4-Stage Exam Workflow:</strong> (1) Algebraic Pre-Cleanup (negative/fractional exponents) &rarr; (2) Explicit $u, v, u', v'$ map &rarr; (3) Differentiate with <span class='inner-deriv'>red inner derivatives</span> &rarr; (4) Factor GCF cleanly."
        }
      ]
    },
    {
      id: "highest-yield",
      tier: "highest",
      badge: "HIGHEST-YIELD TRANSCENDENTALS & L'HÔPITAL · ~45–50% EXAM WEIGHT",
      title: "Trig, Inverse Trig, Exp/Log, y = u^v, Hyperbolic Parity & L'Hôpital's Rule",
      subtitle: "These dominate Q5–Q8 on the final. Drill with Cover & Recall until every sign and inner derivative is automatic.",
      collapsible: false,
      cards: [
        {
          title: "Trigonometric & Inverse Trigonometric Derivatives",
          headers: ["Function", "Derivative (Cover & Recall)", "Memory Hook / Sign Rule"],
          rows: [
            ["$\\sin u$", rc("$\\cos u \\cdot \\color{#ff4d6d}{u'}$"), "Co-functions ($\\cos, \\cot, \\csc$) ALWAYS get a <strong>minus sign</strong>!"],
            ["$\\cos u$", rc("$-\\sin u \\cdot \\color{#ff4d6d}{u'}$"), "Starts with 'co' &rarr; negative."],
            ["$\\tan u$", rc("$\\sec^2 u \\cdot \\color{#ff4d6d}{u'}$"), "Pair: $\\tan \\leftrightarrow \\sec$."],
            ["$\\cot u$", rc("$-\\csc^2 u \\cdot \\color{#ff4d6d}{u'}$"), "Co-pair: $\\cot \\leftrightarrow -\\csc$."],
            ["$\\sec u$", rc("$\\sec u \\tan u \\cdot \\color{#ff4d6d}{u'}$"), "Positive."],
            ["$\\csc u$", rc("$-\\csc u \\cot u \\cdot \\color{#ff4d6d}{u'}$"), "Co-function &rarr; negative."],
            ["$\\arcsin u$ / $\\arccos u$", rc("$\\pm \\dfrac{\\color{#ff4d6d}{u'}}{\\sqrt{1 - u^2}}$ &nbsp; ($+$ for $\\arcsin$, $-$ for $\\arccos$)"), "Inside root is $1 - u^2$."],
            ["$\\arctan u$ / $\\operatorname{arccot} u$", rc("$\\pm \\dfrac{\\color{#ff4d6d}{u'}}{1 + u^2}$ &nbsp; ($+$ for $\\arctan$, $-$ for $\\operatorname{arccot}$)"), "NO square root, PLUS sign!"],
            ["$\\operatorname{arcsec} u$ / $\\operatorname{arccsc} u$", rc("$\\pm \\dfrac{\\color{#ff4d6d}{u'}}{|u|\\sqrt{u^2 - 1}}$ &nbsp; ($+$ for $\\operatorname{arcsec}$, $-$ for $\\operatorname{arccsc}$)"), "Watch $|u|$ outside and $u^2 - 1$ inside!"]
          ],
          trap: "<strong>Tangent &amp; Normal Lines at $(x_0, y_0)$:</strong> Tangent slope $m_T = y'(x_0) \\implies y - y_0 = m_T(x - x_0)$. Normal slope $m_N = -\\frac{1}{m_T}$ (if $m_T = 0$, tangent is $y=y_0$ and normal is vertical $x=x_0$!)."
        },
        {
          title: "Exponential, Logarithmic & Variable Base/Exponent ($y = u^v$)",
          headers: ["Form", "Derivative / Method (Cover & Recall)", "Speed Hack / Trap"],
          rows: [
            ["$e^u$", rc("$e^u \\cdot \\color{#ff4d6d}{u'}$"), "Copy the exponential, multiply by red $\\color{#ff4d6d}{u'}$."],
            ["$a^u$ (constant base $a>0$)", rc("$a^u \\ln a \\cdot \\color{#ff4d6d}{u'}$"), "Don't forget $\\ln a$!"],
            ["$\\ln u$", rc("$\\dfrac{\\color{#ff4d6d}{u'}}{u}$"), "<strong>Log Expansion Hack:</strong> Expand $\\ln\\frac{A^p B^q}{C^r} = p\\ln A + q\\ln B - r\\ln C$ FIRST!"],
            ["$\\log_a u$", rc("$\\dfrac{\\color{#ff4d6d}{u'}}{u \\ln a}$"), "$\\ln a$ goes in the denominator."],
            ["Variable Base &amp; Exponent $y = u^v$", rc("Take $\\ln$ both sides: $\\ln y = v \\ln u$<br>$\\frac{y'}{y} = v'\\ln u + v\\frac{\\color{#ff4d6d}{u'}}{u} \\implies y' = u^v\\!\\left(v'\\ln u + \\frac{v\\color{#ff4d6d}{u'}}{u}\\right)$"), "<strong>TRAP:</strong> NEVER use Power Rule $v u^{v-1}$ or Exponential Rule $u^v\\ln u$ when BOTH base and exponent contain $x$!"]
          ]
        },
        {
          title: "Hyperbolic Derivatives & Odd/Even nth-Derivative Shortcut",
          headers: ["Function", "Derivative (Cover & Recall)", "Sign Pattern vs Trig"],
          rows: [
            ["$\\sinh u$", rc("$\\cosh u \\cdot \\color{#ff4d6d}{u'}$"), "<strong>BOTH</strong> $\\sinh$ and $\\cosh$ derivatives are <strong>POSITIVE</strong>!"],
            ["$\\cosh u$", rc("$+\\sinh u \\cdot \\color{#ff4d6d}{u'}$"), "NO minus sign here! (Unlike $\\cos x$)."],
            ["$\\tanh u$", rc("$\\operatorname{sech}^2 u \\cdot \\color{#ff4d6d}{u'}$"), "First 3 ($\\sinh, \\cosh, \\tanh$) are ALL $+$;"],
            ["$\\coth u$", rc("$-\\operatorname{csch}^2 u \\cdot \\color{#ff4d6d}{u'}$"), "Last 3 ($\\coth, \\operatorname{sech}, \\operatorname{csch}$) are ALL $-$!"],
            ["$\\operatorname{sech} u$", rc("$-\\operatorname{sech} u \\tanh u \\cdot \\color{#ff4d6d}{u'}$"), "Negative! (Unlike $+\\sec x\\tan x$)."],
            ["$\\operatorname{csch} u$", rc("$-\\operatorname{csch} u \\coth u \\cdot \\color{#ff4d6d}{u'}$"), "Negative."],
            ["Odd/Even $n$th Shortcut", rc("$\\frac{d^n}{dx^n}[\\sinh(kx)] = \\begin{cases} k^n\\sinh(kx) & n \\text{ even} \\\\ k^n\\cosh(kx) & n \\text{ odd} \\end{cases}$<br>$\\frac{d^n}{dx^n}[\\cosh(kx)] = \\begin{cases} k^n\\cosh(kx) & n \\text{ even} \\\\ k^n\\sinh(kx) & n \\text{ odd} \\end{cases}$"), "Zero sign oscillation! Just check $n$ even (stays same) vs odd (swaps), and multiply by $k^n$."]
          ]
        },
        {
          title: "L'Hôpital's Rule Playbook",
          headers: ["Indeterminate Form", "Required Algebraic Prep & Rule (Cover & Recall)", "Critical Trap Alert"],
          rows: [
            ["$\\dfrac{0}{0}$ or $\\dfrac{\\infty}{\\infty}$", rc("$\\lim_{x\\to c}\\frac{f(x)}{g(x)} = \\lim_{x\\to c}\\frac{f'(x)}{g'(x)}$ (differentiate top &amp; bottom <strong>separately</strong>)"), "NEVER use Quotient Rule! Re-verify form is STILL $0/0$ or $\\infty/\\infty$ before applying a 2nd time!"],
            ["$\\infty - \\infty$", rc("<strong>Combine into ONE fraction</strong> using LCD or conjugate (e.g., $\\frac{1}{\\ln x} - \\frac{1}{x-1} = \\frac{x-1-\\ln x}{(x-1)\\ln x}$) to get $\\frac{0}{0}$."), "You CANNOT apply L'Hôpital to two separate terms."],
            ["$0 \\cdot \\infty$", rc("Rewrite as $\\dfrac{f}{1/g}$ or $\\dfrac{g}{1/f}$ (keep $\\ln x$ on top, flip polynomials like $x^n$ to $x^{-n}$ on bottom!)."), "Flipping $\\ln x$ makes it uglier — keep $\\ln x$ in numerator."],
            ["$1^\\infty,\\; 0^0,\\; \\infty^0$", rc("Set $L = \\lim u^v \\implies \\ln L = \\lim v\\ln u$ (now $0\\cdot\\infty$). Solve for $\\ln L$, then final answer is $e^{\\ln L}$!"), "<strong>TRAP:</strong> Forgetting to exponentiate $e^{\\ln L}$ at the end!"]
          ]
        }
      ]
    }
  ];
})();
