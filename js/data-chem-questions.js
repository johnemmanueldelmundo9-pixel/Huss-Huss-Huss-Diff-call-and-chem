(function () {
  window.FSH = window.FSH || {};

  // Reusable skeletal SVGs embedded inside Organic Chemistry questions
  var SVG_SEC_BUTYL_CYCLO = '<div class="svg-stage" style="max-width:300px;margin:10px 0;"><svg viewBox="0 0 260 120"><polygon points="60,40 102,22 144,40 144,82 102,100 60,82" fill="none" stroke="#c5d0e3" stroke-width="2.8"/><line x1="102" y1="22" x2="102" y2="4" stroke="#38bdf8" stroke-width="2.8"/><line x1="144" y1="82" x2="176" y2="96" stroke="#34d399" stroke-width="2.8"/><line x1="176" y1="96" x2="208" y2="82" stroke="#34d399" stroke-width="2.8"/><line x1="208" y1="82" x2="238" y2="96" stroke="#34d399" stroke-width="2.8"/><line x1="176" y1="96" x2="176" y2="116" stroke="#34d399" stroke-width="2.8"/><text x="110" y="16" fill="#38bdf8" font-size="11" font-family="monospace">CH3</text><text x="184" y="114" fill="#34d399" font-size="11" font-family="monospace">sec-butyl</text></svg></div>';

  var SVG_ISOPROPYL_HEPTANE = '<div class="svg-stage" style="max-width:340px;margin:10px 0;"><svg viewBox="0 0 320 110"><polyline points="20,70 60,45 100,70 140,45 180,70 220,45 260,70" fill="none" stroke="#c5d0e3" stroke-width="2.8"/><line x1="60" y1="45" x2="60" y2="15" stroke="#38bdf8" stroke-width="2.8"/><line x1="140" y1="45" x2="140" y2="18" stroke="#fbbf24" stroke-width="2.8"/><line x1="140" y1="18" x2="118" y2="6" stroke="#fbbf24" stroke-width="2.8"/><line x1="140" y1="18" x2="162" y2="6" stroke="#fbbf24" stroke-width="2.8"/><circle cx="20" cy="70" r="2.5" fill="#8a99b5"/><circle cx="260" cy="70" r="2.5" fill="#8a99b5"/><text x="14" y="88" fill="#8a99b5" font-size="10" font-family="monospace">C1</text><text x="54" y="88" fill="#8a99b5" font-size="10" font-family="monospace">C2</text><text x="134" y="88" fill="#8a99b5" font-size="10" font-family="monospace">C4</text><text x="252" y="88" fill="#8a99b5" font-size="10" font-family="monospace">C7</text></svg></div>';

  var SVG_CIS_TRANS = '<div class="svg-stage" style="max-width:300px;margin:10px 0;"><svg viewBox="0 0 260 95"><line x1="95" y1="46" x2="165" y2="46" stroke="#c5d0e3" stroke-width="2.8"/><line x1="95" y1="53" x2="165" y2="53" stroke="#c5d0e3" stroke-width="2.8"/><line x1="95" y1="49" x2="55" y2="20" stroke="#34d399" stroke-width="2.8"/><line x1="95" y1="49" x2="55" y2="78" stroke="#8a99b5" stroke-width="2.2"/><line x1="165" y1="49" x2="205" y2="78" stroke="#34d399" stroke-width="2.8"/><line x1="165" y1="49" x2="205" y2="20" stroke="#8a99b5" stroke-width="2.2"/><text x="22" y="23" fill="#34d399" font-size="12" font-family="monospace">CH3</text><text x="40" y="83" fill="#8a99b5" font-size="12" font-family="monospace">H</text><text x="209" y="83" fill="#34d399" font-size="12" font-family="monospace">CH3</text><text x="210" y="23" fill="#8a99b5" font-size="12" font-family="monospace">H</text></svg></div>';

  var SVG_ESTER_VS_ACID = '<div class="svg-stage" style="max-width:300px;margin:10px 0;"><svg viewBox="0 0 260 95"><polyline points="20,66 60,42 100,66 140,42" fill="none" stroke="#c5d0e3" stroke-width="2.8"/><line x1="137" y1="42" x2="137" y2="16" stroke="#a78bfa" stroke-width="2.4"/><line x1="143" y1="42" x2="143" y2="16" stroke="#a78bfa" stroke-width="2.4"/><line x1="140" y1="42" x2="174" y2="62" stroke="#a78bfa" stroke-width="2.8"/><line x1="192" y1="62" x2="228" y2="42" stroke="#c5d0e3" stroke-width="2.8"/><text x="135" y="13" fill="#a78bfa" font-size="13" font-weight="700" font-family="monospace">O</text><text x="177" y="70" fill="#a78bfa" font-size="14" font-weight="700" font-family="monospace">O</text></svg></div>';

  window.FSH.CHEM_QUESTIONS = [
    // ================= MODULE 10: ACIDS & BASES =================
    {
      id: "chem-m10-1",
      course: "chem",
      module: "Mod 10 — Acids & Bases",
      moduleKey: "mod10",
      yield: "High-Yield",
      type: "cold-solve",
      prompt: "<strong>Dilution + Dibasic Trap:</strong> $25.0\\text{ mL}$ of $0.080\\text{ M }\\text{Ca(OH)}_2$ is diluted with water to a final volume of $200.0\\text{ mL}$. Calculate the pH of the resulting solution at $25^\\circ\\text{C}$.",
      rubric: [
        "Diluted FIRST using $C_1 V_1 = C_2 V_2 \\implies C_2 = 0.010\\text{ M }\\text{Ca(OH)}_2$",
        "Multiplied by 2 for dibasic hydroxide: $[\\text{OH}^-] = 2(0.010) = 0.020\\text{ M}$",
        "Found $pOH = -\\log(0.020) = 1.70$",
        "Subtracted from 14: $pH = 14.00 - 1.70 = 12.30$"
      ],
      solution: {
        cleanup: "<strong>Step 1 — Dilute BEFORE pH:</strong> $C_2 = \\dfrac{C_1 V_1}{V_2} = \\dfrac{(0.080\\text{ M})(25.0\\text{ mL})}{200.0\\text{ mL}} = 0.010\\text{ M }\\text{Ca(OH)}_2$.",
        mapping: ["$C_{\\text{Ca(OH)}_2} = 0.010\\text{ M}$", "Strong dibasic: $\\color{#ff4d6d}{2\\text{ OH}^-}$ per unit", "$pH + pOH = 14.00$"],
        diff: "<strong>Step 2 — Ionization ($\\times 2$ trap!):</strong> $\\text{Ca(OH)}_2 \\to \\text{Ca}^{2+} + \\color{#ff4d6d}{2}\\,\\text{OH}^-$<br>$$[\\text{OH}^-] = \\color{#ff4d6d}{2}(0.010\\text{ M}) = 0.020\\text{ M}$$<br>$$pOH = -\\log_{10}(0.020) = 1.70$$",
        final: "$$pH = 14.00 - 1.70 = 12.30$$"
      },
      defaultTrap: "Forgot x2 for Ca(OH)2"
    },
    {
      id: "chem-m10-2",
      course: "chem",
      module: "Mod 10 — Acids & Bases",
      moduleKey: "mod10",
      yield: "High-Yield",
      type: "cold-solve",
      prompt: "<strong>Excess-Reactant Mixing:</strong> $40.0\\text{ mL}$ of $0.25\\text{ M }\\text{HCl}$ is mixed with $60.0\\text{ mL}$ of $0.10\\text{ M }\\text{Ba(OH)}_2$. Calculate the final pH of the mixture at $25^\\circ\\text{C}$.",
      rubric: [
        "Computed $n_{\\text{H}^+} = (0.0400\\text{ L})(0.25\\text{ M}) = 0.0100\\text{ mol}$",
        "Multiplied by 2 for $\\text{Ba(OH)}_2$: $n_{\\text{OH}^-} = 2(0.0600\\text{ L})(0.10\\text{ M}) = 0.0120\\text{ mol}$",
        "Subtracted to get excess $n_{\\text{OH}^-} = 0.0020\\text{ mol}$ AND divided by $V_{\\text{tot}} = 0.1000\\text{ L}$",
        "Found $[\\text{OH}^-] = 0.020\\text{ M} \\implies pOH = 1.70 \\implies pH = 12.30$"
      ],
      solution: {
        cleanup: "Convert volumes to Liters and track BOTH stoichiometry ($\\times 2$ for $\\text{Ba(OH)}_2$) and total volume $V_{\\text{tot}} = 40.0 + 60.0 = 100.0\\text{ mL} = 0.1000\\text{ L}$.",
        mapping: ["$n_{\\text{H}^+} = 0.0100\\text{ mol}$", "$n_{\\text{OH}^-} = \\color{#ff4d6d}{2}(0.0060) = 0.0120\\text{ mol}$", "$V_{\\text{tot}} = 0.1000\\text{ L}$"],
        diff: "Excess reactant is $\\text{OH}^-$:<br>$$n_{\\text{OH}^-,\\text{excess}} = 0.0120 - 0.0100 = 0.0020\\text{ mol}$$<br>Divide by <strong>TOTAL VOLUME</strong>:<br>$$[\\text{OH}^-] = \\frac{0.0020\\text{ mol}}{\\color{#ff4d6d}{0.1000\\text{ L}}} = 0.020\\text{ M} \\implies pOH = -\\log(0.020) = 1.70$$",
        final: "$$pH = 14.00 - 1.70 = 12.30$$"
      },
      defaultTrap: "Forgot total volume (V1 + V2)"
    },
    {
      id: "chem-m10-3",
      course: "chem",
      module: "Mod 10 — Acids & Bases",
      moduleKey: "mod10",
      yield: "High-Yield",
      type: "cold-solve",
      prompt: "<strong>Weak Acid $K_a$ + 5% Rule:</strong> Calculate the pH of a $0.20\\text{ M}$ acetic acid ($\\text{CH}_3\\text{COOH}$, $K_a = 1.8 \\times 10^{-5}$) solution and explicitly verify whether the 5% approximation holds.",
      rubric: [
        "Set up $K_a = \\frac{x^2}{C_0 - x} \\approx \\frac{x^2}{0.20}$",
        "Solved $x = \\sqrt{(1.8\\times 10^{-5})(0.20)} = 1.90 \\times 10^{-3}\\text{ M}$",
        "Verified 5% rule: $\\frac{1.90\\times 10^{-3}}{0.20}\\times 100\\% = 0.95\\% < 5\\%$ (valid!)",
        "Computed $pH = -\\log(1.90 \\times 10^{-3}) = 2.72$"
      ],
      solution: {
        cleanup: "Acetic acid is a weak acid ($K_a \\ll 1$), so set up ICE: $[\\text{H}_3\\text{O}^+] = x$, $[\\text{CH}_3\\text{COOH}] = 0.20 - x$.",
        mapping: ["$C_0 = 0.20\\text{ M}$", "$K_a = 1.8\\times 10^{-5}$", "$x \\approx \\sqrt{K_a C_0}$"],
        diff: "$$x \\approx \\sqrt{(1.8\\times 10^{-5})(0.20)} = \\sqrt{3.6\\times 10^{-6}} = 1.90\\times 10^{-3}\\text{ M}$$<br><strong>5% Check:</strong> $\\dfrac{1.90\\times 10^{-3}}{0.20}\\times 100\\% = 0.95\\% < 5\\%$ &rarr; Approximation is <strong>VALID</strong>!",
        final: "$$pH = -\\log_{10}(1.90\\times 10^{-3}) = 2.72$$"
      },
      defaultTrap: "5% weak-acid check ignored"
    },
    {
      id: "chem-m10-4",
      course: "chem",
      module: "Mod 10 — Acids & Bases",
      moduleKey: "mod10",
      yield: "High-Yield",
      type: "trap-mcq",
      prompt: "<strong>Trap-Detector:</strong> Which statement about acids, bases, and titrations is <strong>TRUE</strong>?",
      options: [
        "Titrating weak acid $\\text{CH}_3\\text{COOH}$ with strong base $\\text{NaOH}$ gives an equivalence point at $pH > 7$, and $\\text{HCO}_3^-$ is amphiprotic.",
        "A $6.0\\text{ M}$ solution of $\\text{HF}$ is a stronger acid than a $0.001\\text{ M}$ solution of $\\text{HCl}$ because it is more concentrated.",
        "For $0.010\\text{ M }\\text{HF}$ ($K_a = 6.8\\times 10^{-4}$), the 5% shortcut $x = \\sqrt{K_a C_0}$ is valid because $K_a < 10^{-3}$.",
        "In the reaction $\\text{BF}_3 + \\text{NH}_3 \\to \\text{F}_3\\text{B-NH}_3$, $\\text{BF}_3$ acts as a Brønsted-Lowry acid."
      ],
      answerIndex: 0,
      solution: {
        cleanup: "Audit each option against the 4 core conceptual traps in Module 10.",
        mapping: ["Weak Acid + Strong Base &rarr; $pH_{\\text{eq}} > 7$", "Strength $\\ne$ Concentration", "$\\text{HF}$ 5% check $= 26.1\\% > 5\\%$ (FAIL!)", "$\\text{BF}_3$ = Lewis acid (no $\\text{H}^+$!)"],
        diff: "Option A is completely correct: at equivalence only conjugate base $\\text{CH}_3\\text{COO}^-$ remains (hydrolyzes to make $\\text{OH}^-$, so $pH > 7$), and $\\text{HCO}_3^-$ can donate $\\text{H}^+$ ($\\to \\text{CO}_3^{2-}$) or accept $\\text{H}^+$ ($\\to \\text{H}_2\\text{CO}_3$).",
        final: "Correct Answer: <strong>A</strong>."
      },
      defaultTrap: "5% weak-acid check ignored"
    },
    {
      id: "chem-m10-5",
      course: "chem",
      module: "Mod 10 — Acids & Bases",
      moduleKey: "mod10",
      yield: "High-Yield",
      type: "rule-spotter",
      prompt: "<strong>Neutralization Stoichiometry:</strong> What volume of $0.200\\text{ M }\\text{NaOH}$ is required to completely neutralize $30.0\\text{ mL}$ of diprotic $0.150\\text{ M }\\text{H}_2\\text{SO}_4$?",
      options: ["$45.0\\text{ mL}$", "$22.5\\text{ mL}$", "$11.25\\text{ mL}$", "$90.0\\text{ mL}$"],
      answerIndex: 0,
      solution: {
        cleanup: "Write balanced equation: $\\text{H}_2\\text{SO}_4 + \\color{#ff4d6d}{2}\\,\\text{NaOH} \\to \\text{Na}_2\\text{SO}_4 + 2\\text{H}_2\\text{O}$.",
        mapping: ["$n_{\\text{H}^+} = \\color{#ff4d6d}{2} M_a V_a$", "$n_{\\text{OH}^-} = 1\\cdot M_b V_b$", "$n_{\\text{H}^+} = n_{\\text{OH}^-}$"],
        diff: "$$n_{\\text{H}^+} = \\color{#ff4d6d}{2}(0.150\\text{ M})(30.0\\text{ mL}) = 9.00\\text{ mmol}$$<br>$$V_{\\text{NaOH}} = \\frac{9.00\\text{ mmol}}{0.200\\text{ M}} = 45.0\\text{ mL}$$",
        final: "$$V_{\\text{NaOH}} = 45.0\\text{ mL}$$ (Forgetting the $\\times 2$ factor traps you into $22.5\\text{ mL}$!)"
      },
      defaultTrap: "Forgot x2 for Ca(OH)2"
    },

    // ================= MODULE 11: SOLID STATE CHEMISTRY =================
    {
      id: "chem-m11-1",
      course: "chem",
      module: "Mod 11 — Solid State Chemistry",
      moduleKey: "mod11",
      yield: "High-Yield",
      type: "cold-solve",
      prompt: "<strong>FCC Density + pm &rarr; cm Trap:</strong> Copper ($M = 63.55\\text{ g/mol}$) crystallizes in a <strong>Face-Centered Cubic (FCC)</strong> lattice with atomic radius $r = 128\\text{ pm}$. Calculate its theoretical density $\\rho$ in $\\text{g/cm}^3$.",
      rubric: [
        "Used $z = 4$ for FCC and $a = 2\\sqrt{2}\\,r = 362.0\\text{ pm}$",
        "Converted pm to cm BEFORE cubing: $a = 362.0 \\times 10^{-10}\\text{ cm} = 3.620 \\times 10^{-8}\\text{ cm}$",
        "Cubed to get $a^3 = 4.745 \\times 10^{-23}\\text{ cm}^3$",
        "Plugged into $\\rho = \\frac{zM}{N_A a^3}$ to get $8.90\\text{ g/cm}^3$"
      ],
      solution: {
        cleanup: "<strong>Step 1 — Edge from Radius (FCC):</strong> Atoms touch along the face diagonal ($\\sqrt{2}a = 4r$), so $a = 2\\sqrt{2}\\,r = 2(1.4142)(128\\text{ pm}) = 362.04\\text{ pm}$.",
        mapping: ["FCC: $z = 4$", "$1\\text{ pm} = \\color{#ff4d6d}{10^{-10}\\text{ cm}}$", "$a = 3.6204\\times 10^{-8}\\text{ cm}$", "$N_A = 6.022\\times 10^{23}$"],
        diff: "<strong>Step 2 — Convert BEFORE cubing:</strong><br>$$a^3 = (3.6204 \\times 10^{-8}\\text{ cm})^3 = 4.745 \\times 10^{-23}\\text{ cm}^3$$<br><strong>Step 3 — Density:</strong> $$\\rho = \\frac{4 \\times 63.55\\text{ g/mol}}{(6.022\\times 10^{23}\\text{ mol}^{-1})(4.745\\times 10^{-23}\\text{ cm}^3)} = \\frac{254.20}{28.58}$$",
        final: "$$\\rho = 8.90\\text{ g/cm}^3$$"
      },
      defaultTrap: "Forgot pm -> cm"
    },
    {
      id: "chem-m11-2",
      course: "chem",
      module: "Mod 11 — Solid State Chemistry",
      moduleKey: "mod11",
      yield: "High-Yield",
      type: "cold-solve",
      prompt: "<strong>BCC Density + Å &rarr; cm Trap:</strong> $\\alpha$-Iron ($M = 55.85\\text{ g/mol}$) has a <strong>BCC</strong> unit cell with edge length $a = 2.866\\text{ \\AA}$. Calculate (a) its density $\\rho$ in $\\text{g/cm}^3$, and (b) the atomic radius $r$ of Fe in pm.",
      rubric: [
        "Used $z = 2$ for BCC",
        "Converted $\\text{\\AA} \\to \\text{cm}$: $a = 2.866 \\times 10^{-8}\\text{ cm}$ ($1\\text{ \\AA} = 10^{-8}\\text{ cm}$)",
        "Computed $\\rho = \\frac{2(55.85)}{(6.022\\times 10^{23})(2.354\\times 10^{-23})} = 7.88\\text{ g/cm}^3$",
        "Used BCC body diagonal $r = \\frac{\\sqrt{3}}{4}a = 124.1\\text{ pm}$"
      ],
      solution: {
        cleanup: "Convert Å to cm immediately: $1\\text{ \\AA} = \\color{#ff4d6d}{10^{-8}\\text{ cm}}$ (and $1\\text{ \\AA} = 100\\text{ pm}$, so $a = 286.6\\text{ pm}$).",
        mapping: ["BCC: $z = 2$", "$a = 2.866\\times 10^{-8}\\text{ cm}$", "$a^3 = 2.354\\times 10^{-23}\\text{ cm}^3$", "BCC: $\\sqrt{3}a = 4r$"],
        diff: "$$\\rho = \\frac{2 \\times 55.85}{(6.022\\times 10^{23})(2.354\\times 10^{-23})} = \\frac{111.70}{14.176} = 7.88\\text{ g/cm}^3$$<br>$$r = \\frac{\\sqrt{3}}{4}a = \\frac{1.7321}{4}(286.6\\text{ pm}) = 124.1\\text{ pm}$$",
        final: "$$\\rho = 7.88\\text{ g/cm}^3, \\qquad r = 124.1\\text{ pm}$$"
      },
      defaultTrap: "Forgot pm -> cm"
    },
    {
      id: "chem-m11-3",
      course: "chem",
      module: "Mod 11 — Solid State Chemistry",
      moduleKey: "mod11",
      yield: "High-Yield",
      type: "step-reveal",
      prompt: "<strong>Ionic NaCl Cell + nm &rarr; cm Trap:</strong> Sodium chloride ($M = 58.44\\text{ g/mol}$) forms the rock-salt unit cell with edge length $a = 0.564\\text{ nm}$. Determine $z$ (formula units per cell) and calculate $\\rho$ in $\\text{g/cm}^3$.",
      rubric: [
        "Counted $\\text{Cl}^-$ ($8\\times\\frac{1}{8}+6\\times\\frac{1}{2}=4$) and $\\text{Na}^+$ ($12\\times\\frac{1}{4}+1=4$) $\\implies z = 4$ formula units",
        "Converted nm to cm: $1\\text{ nm} = 10^{-7}\\text{ cm} \\implies a = 5.64 \\times 10^{-8}\\text{ cm}$",
        "Computed $\\rho = 2.16\\text{ g/cm}^3$"
      ],
      solution: {
        cleanup: "Convert nm to cm FIRST: $1\\text{ nm} = \\color{#ff4d6d}{10^{-7}\\text{ cm}}$, so $a = 0.564 \\times 10^{-7}\\text{ cm} = 5.64 \\times 10^{-8}\\text{ cm}$.",
        mapping: ["$\\text{Cl}^- = 4$, $\\text{Na}^+ = 4$", "$z = 4$ formula units", "$a^3 = 1.794\\times 10^{-22}\\text{ cm}^3$"],
        diff: "$$\\rho = \\frac{4 \\times 58.44\\text{ g/mol}}{(6.022\\times 10^{23})(1.794\\times 10^{-22}\\text{ cm}^3)} = \\frac{233.76}{108.04}$$",
        final: "$$z = 4\\text{ formula units}, \\qquad \\rho = 2.16\\text{ g/cm}^3$$"
      },
      defaultTrap: "Forgot pm -> cm"
    },
    {
      id: "chem-m11-4",
      course: "chem",
      module: "Mod 11 — Solid State Chemistry",
      moduleKey: "mod11",
      yield: "High-Yield",
      type: "trap-mcq",
      prompt: "<strong>Trap-Detector:</strong> Which pairing of crystalline solid type and property is <strong>CORRECT</strong>?",
      options: [
        "Graphite is a covalent-network solid that conducts electricity via delocalized $\\pi$ electrons between $sp^2$ sheets.",
        "Solid $\\text{NaCl}$ conducts electricity well because it consists of positively and negatively charged ions.",
        "Body-Centered Cubic (BCC) has $CN = 12$ and packing efficiency $74.0\\%$.",
        "Amorphous solids like window glass exhibit a sharp, single melting point."
      ],
      answerIndex: 0,
      solution: {
        cleanup: "Check each classic Solid State misconception carefully.",
        mapping: ["Graphite = covalent network CONDUCTOR exception!", "Solid NaCl = insulator (ions locked in lattice!)", "BCC: $z=2, CN=8, 68\\%$; FCC: $z=4, CN=12, 74\\%$", "Amorphous = softens over a T range"],
        diff: "Option A nails the famous Graphite exception. Option B is false because ionic solids ONLY conduct when molten or dissolved. Option C confuses BCC with FCC. Option D reverses crystalline vs amorphous.",
        final: "Correct Answer: <strong>A</strong>."
      },
      defaultTrap: "Wrong rule chosen"
    },

    // ================= UNIT 4: NUCLEAR CHEMISTRY =================
    {
      id: "chem-u4-1",
      course: "chem",
      module: "Unit 4 — Nuclear Chemistry",
      moduleKey: "unit4",
      yield: "High-Yield",
      type: "cold-solve",
      prompt: "<strong>Activity in Bq (Time &rarr; Seconds Trap!):</strong> A hospital generator contains $1.00 \\times 10^{15}$ nuclei of ${}^{99\\text{m}}\\text{Tc}$ ($t_{1/2} = 6.00\\text{ hours}$). Calculate its activity $A$ in Becquerels (Bq), and state its clinical imaging use.",
      rubric: [
        "Converted $t_{1/2}$ from hours to SECONDS: $6.00\\text{ h} \\times 3600 = 21{,}600\\text{ s}$",
        "Calculated $\\lambda = \\frac{\\ln 2}{21{,}600\\text{ s}} = 3.209 \\times 10^{-5}\\text{ s}^{-1}$",
        "Computed $A = \\lambda N = 3.21 \\times 10^{10}\\text{ Bq}$",
        "Identified ${}^{99\\text{m}}\\text{Tc}$ as a $\\gamma$-emitter used in SPECT diagnostic imaging"
      ],
      solution: {
        cleanup: "<strong>TIME-TO-SECONDS TRAP:</strong> $1\\text{ Bq} = 1\\text{ decay/second}$, so you MUST convert $6.00\\text{ h}$ into seconds BEFORE finding $\\lambda$!",
        mapping: ["$t_{1/2} = 6.00\\times 3600 = \\color{#ff4d6d}{21{,}600\\text{ s}}$", "$\\lambda = \\frac{\\ln 2}{t_{1/2}}$", "$N = 1.00\\times 10^{15}$"],
        diff: "$$\\lambda = \\frac{0.69315}{21{,}600\\text{ s}} = 3.209 \\times 10^{-5}\\text{ s}^{-1}$$<br>$$A = \\lambda N = (3.209\\times 10^{-5}\\text{ s}^{-1})(1.00\\times 10^{15}) = 3.21\\times 10^{10}\\text{ s}^{-1}$$",
        final: "$$A = 3.21 \\times 10^{10}\\text{ Bq} = 32.1\\text{ GBq}$$ &nbsp; Uses: <strong>SPECT diagnostic imaging</strong> (pure $\\gamma$ emitter, short 6 h half-life)."
      },
      defaultTrap: "Time not in seconds (Bq)"
    },
    {
      id: "chem-u4-2",
      course: "chem",
      module: "Unit 4 — Nuclear Chemistry",
      moduleKey: "unit4",
      yield: "High-Yield",
      type: "cold-solve",
      prompt: "<strong>Mass Defect &amp; Binding Energy:</strong> Calculate $\\Delta m$, total binding energy $E_b$ (in MeV), and binding energy per nucleon ($E_b/A$) for ${}^4_2\\text{He}$ given $m_p = 1.007276\\text{ u}$, $m_n = 1.008665\\text{ u}$, and $m({}^4_2\\text{He}) = 4.001506\\text{ u}$.",
      rubric: [
        "Counted $Z = 2$ protons and $N = 2$ neutrons",
        "Computed $\\Delta m = [2(1.007276) + 2(1.008665)] - 4.001506 = 0.030376\\text{ u}$",
        "Multiplied by $931.5\\text{ MeV/u}$ to get $E_b = 28.30\\text{ MeV}$",
        "Divided by $A = 4$ to get $7.07\\text{ MeV/nucleon}$"
      ],
      solution: {
        cleanup: "Sum the masses of separate protons and neutrons FIRST, then subtract the actual bound nuclear mass.",
        mapping: ["$Z = 2,\\; N = 4 - 2 = 2$", "$2m_p + 2m_n = 4.031882\\text{ u}$", "$1\\text{ u} = 931.5\\text{ MeV}$"],
        diff: "$$\\Delta m = 4.031882 - 4.001506 = 0.030376\\text{ u}$$<br>$$E_b = 0.030376\\text{ u} \\times 931.5\\text{ MeV/u} = 28.30\\text{ MeV}$$<br>$$\\frac{E_b}{A} = \\frac{28.30\\text{ MeV}}{4\\text{ nucleons}} = 7.07\\text{ MeV/nucleon}$$",
        final: "$$\\Delta m = 0.030376\\text{ u}, \\quad E_b = 28.30\\text{ MeV}, \\quad E_b/A = 7.07\\text{ MeV/nucleon}$$"
      },
      defaultTrap: "Wrong rule chosen"
    },
    {
      id: "chem-u4-3",
      course: "chem",
      module: "Unit 4 — Nuclear Chemistry",
      moduleKey: "unit4",
      yield: "High-Yield",
      type: "cold-solve",
      prompt: "<strong>Radiocarbon Dating:</strong> An ancient wooden beam shows a ${}^{14}\\text{C}$ activity equal to $35.0\\%$ of modern living wood ($t_{1/2} = 5730\\text{ yr}$). Estimate the age of the beam in years.",
      rubric: [
        "Found $\\lambda = \\frac{\\ln 2}{5730\\text{ yr}} = 1.2097 \\times 10^{-4}\\text{ yr}^{-1}$ (years OK here since no Bq!)",
        "Used $\\ln(A_0/A) = \\ln(1/0.350) = 1.0498$",
        "Solved $t = \\frac{1.0498}{1.2097\\times 10^{-4}} = 8678\\text{ yr} \\approx 8.68 \\times 10^3\\text{ yr}$"
      ],
      solution: {
        cleanup: "Since $A/A_0 = 0.350$ is a dimensionless ratio and we want age in years, keep $t_{1/2}$ in years!",
        mapping: ["$t_{1/2} = 5730\\text{ yr}$", "$A_0/A = 1/0.350 = 2.857$", "$\\ln(A_0/A) = \\lambda t$"],
        diff: "$$\\lambda = \\frac{0.69315}{5730\\text{ yr}} = 1.2097 \\times 10^{-4}\\text{ yr}^{-1}$$<br>$$t = \\frac{\\ln(1/0.350)}{1.2097\\times 10^{-4}\\text{ yr}^{-1}} = \\frac{1.0498}{1.2097\\times 10^{-4}}$$",
        final: "$$t \\approx 8680\\text{ years} \\; (8.68\\times 10^3\\text{ yr})$$"
      },
      defaultTrap: "Sign flip"
    },
    {
      id: "chem-u4-4",
      course: "chem",
      module: "Unit 4 — Nuclear Chemistry",
      moduleKey: "unit4",
      yield: "High-Yield",
      type: "rule-spotter",
      prompt: "<strong>Balancing Decay + Band of Stability:</strong> Identify the missing nuclide $X$ in electron capture ${}^{40}_{19}\\text{K} + {}^0_{-1}e \\to X$, AND predict the decay mode for neutron-rich ${}^{14}_6\\text{C}$ (above the Band of Stability).",
      options: [
        "$X = {}^{40}_{18}\\text{Ar}$; ${}^{14}_6\\text{C}$ undergoes <strong>$\\beta^-$ decay</strong> (lowers $N/Z$)",
        "$X = {}^{40}_{20}\\text{Ca}$; ${}^{14}_6\\text{C}$ undergoes <strong>$\\beta^+$ decay</strong>",
        "$X = {}^{39}_{18}\\text{Ar}$; ${}^{14}_6\\text{C}$ undergoes <strong>$\\alpha$ decay</strong>",
        "$X = {}^{40}_{18}\\text{Ar}$; ${}^{14}_6\\text{C}$ undergoes <strong>electron capture</strong>"
      ],
      answerIndex: 0,
      solution: {
        cleanup: "Balance top ($A$) and bottom ($Z$) numbers separately! Remember electron capture puts ${}^0_{-1}e$ on the <strong>REACTANT</strong> side.",
        mapping: ["Top $A$: $40 + 0 = 40$", "Bottom $Z$: $19 + (-1) = 18$ (Ar)", "${}^{14}_6\\text{C}$: $N=8, Z=6 \\implies N/Z = 1.33 > 1$"],
        diff: "Electron capture reduces $Z$ by 1 ($19 - 1 = 18 \\implies \\text{Ar}$) with $A = 40$.<br>For light ${}^{14}_6\\text{C}$, $N/Z = 1.33$ lies ABOVE the stability line ($N/Z = 1$), so a neutron converts to a proton via <strong>$\\beta^-$ decay</strong>: ${}^{14}_6\\text{C} \\to {}^{14}_7\\text{N} + {}^0_{-1}e$.",
        final: "$X = {}^{40}_{18}\\text{Ar}$ and ${}^{14}_6\\text{C}$ decays by <strong>$\\beta^-$ emission</strong>."
      },
      defaultTrap: "Sign flip"
    },
    {
      id: "chem-u4-5",
      course: "chem",
      module: "Unit 4 — Nuclear Chemistry",
      moduleKey: "unit4",
      yield: "High-Yield",
      type: "trap-mcq",
      prompt: "<strong>Dosimetry, Reactors &amp; Isotopes Trap-Detector:</strong> A $70.0\\text{ kg}$ worker absorbs $0.0070\\text{ J}$ of internal $\\alpha$-radiation ($W_R = 20$). Which statement is completely <strong>TRUE</strong>?",
      options: [
        "Absorbed dose $= 0.10\\text{ mGy}$, equivalent dose $= 2.0\\text{ mSv}$; internal hazard requires <strong>Containment</strong>, and reactor cooling is still needed post-SCRAM due to <strong>decay heat</strong>.",
        "Absorbed dose $= 2.0\\text{ mGy}$, equivalent dose $= 0.10\\text{ mSv}$; external lead shielding prevents internal contamination.",
        "Inserting boron control rods immediately drops reactor thermal output to $0\\text{ W}$ because fission stops.",
        "F-18 is a $\\beta^-$ emitter used for thyroid ablation, while I-131 is used for PET scans."
      ],
      answerIndex: 0,
      solution: {
        cleanup: "Check units: $1\\text{ Gy} = 1\\text{ J/kg}$ and $\\text{Sv} = \\text{Gy}\\times W_R$. Verify reactor decay heat &amp; medical isotopes!",
        mapping: ["$D = \\frac{0.0070\\text{ J}}{70.0\\text{ kg}} = 1.0\\times 10^{-4}\\text{ Gy} = 0.10\\text{ mGy}$", "$H = 0.10\\text{ mGy} \\times 20 = 2.0\\text{ mSv}$", "F-18 = PET ($\\beta^+$); I-131 = Thyroid ($\\beta^-/\\gamma$)"],
        diff: "Option A correctly distinguishes Gy vs Sv, notes that Time/Distance/Shielding handles external exposure whereas Containment handles internal contamination, and identifies post-shutdown fission-product decay heat!",
        final: "Correct Answer: <strong>A</strong>."
      },
      defaultTrap: "Wrong rule chosen"
    },

    // ================= MODULE 13: ORGANIC CHEMISTRY =================
    {
      id: "chem-m13-1",
      course: "chem",
      module: "Mod 13 — Organic Chemistry",
      moduleKey: "mod13",
      yield: "High-Yield",
      type: "rule-spotter",
      prompt: "<strong>IUPAC + Branched Substituents (Skeletal):</strong> Name this disubstituted cycloalkane (watch alphabetization of <em>sec-butyl</em> vs <em>methyl</em>!):" + SVG_SEC_BUTYL_CYCLO,
      options: [
        "1-<em>sec</em>-butyl-3-methylcyclohexane",
        "1-methyl-3-<em>sec</em>-butylcyclohexane",
        "1-<em>sec</em>-butyl-5-methylcyclohexane",
        "3-methyl-1-isopropylcyclohexane"
      ],
      answerIndex: 0,
      solution: {
        cleanup: "Identify the ring (6 carbons = cyclohexane) and two substituents: a 1-C methyl and a 4-C <em>sec</em>-butyl (attached at C-2 of a 4-carbon chain).",
        mapping: ["Locants: 1,3 (beats 1,5!)", "<em>sec</em>-butyl alphabetizes under <strong>b</strong>!", "methyl alphabetizes under <strong>m</strong>"],
        diff: "When a disubstituted ring has symmetrical locants (1,3 either way), assign C-1 to the substituent that comes FIRST alphabetically. Ignore hyphenated <em>sec-</em> &rarr; compare <strong>b</strong>utyl vs <strong>m</strong>ethyl &rarr; <em>sec</em>-butyl gets C-1!",
        final: "<strong>1-<em>sec</em>-butyl-3-methylcyclohexane</strong> (also IUPAC systematic: 1-(butan-2-yl)-3-methylcyclohexane)."
      },
      defaultTrap: "Wrong IUPAC numbering / chain"
    },
    {
      id: "chem-m13-2",
      course: "chem",
      module: "Mod 13 — Organic Chemistry",
      moduleKey: "mod13",
      yield: "High-Yield",
      type: "rule-spotter",
      prompt: "<strong>IUPAC + Isopropyl Alphabetization:</strong> Give the correct IUPAC name for this skeletal alkane:" + SVG_ISOPROPYL_HEPTANE,
      options: [
        "4-isopropyl-2-methylheptane",
        "2-methyl-4-isopropylheptane",
        "4-isopropyl-6-methylheptane",
        "4-<em>sec</em>-butyl-2-methylheptane"
      ],
      answerIndex: 0,
      solution: {
        cleanup: "Count longest continuous chain: 7 carbons (heptane). Number left-to-right to get locants (2, 4) instead of right-to-left (4, 6).",
        mapping: ["C-2: methyl ($\\text{-CH}_3$)", "C-4: isopropyl ($\\text{-CH(CH}_3)_2$)", "<strong>i</strong>sopropyl comes BEFORE <strong>m</strong>ethyl!"],
        diff: "<strong>Alphabetization Trap:</strong> Unlike <em>sec-</em> and <em>tert-</em>, the prefix <strong>iso-</strong> is NOT hyphenated and IS alphabetized under <strong>i</strong>! Since <strong>i</strong> precedes <strong>m</strong>, write 4-isopropyl before 2-methyl.",
        final: "<strong>4-isopropyl-2-methylheptane</strong>."
      },
      defaultTrap: "Wrong IUPAC numbering / chain"
    },
    {
      id: "chem-m13-3",
      course: "chem",
      module: "Mod 13 — Organic Chemistry",
      moduleKey: "mod13",
      yield: "High-Yield",
      type: "trap-mcq",
      prompt: "<strong>Isomerism &amp; cis/trans Trap:</strong> Identify the stereochemistry of the alkene shown below, AND select which molecule CANNOT form cis/trans isomers:" + SVG_CIS_TRANS,
      options: [
        "Shown: <strong><em>trans</em>-2-butene</strong>; <strong>2-methyl-2-butene</strong> CANNOT have cis/trans isomers.",
        "Shown: <strong><em>cis</em>-2-butene</strong>; <strong>2-pentene</strong> CANNOT have cis/trans isomers.",
        "Shown: <strong><em>trans</em>-2-butene</strong>; <strong>1,2-dichloroethene</strong> CANNOT have cis/trans isomers.",
        "Shown: <strong><em>cis</em>-2-butene</strong>; <strong>2-methyl-2-butene</strong> CANNOT have cis/trans isomers."
      ],
      answerIndex: 0,
      solution: {
        cleanup: "Check across the $C=C$ axis: the two $-\\text{CH}_3$ groups are on OPPOSITE sides &rarr; <strong><em>trans</em>-2-butene</strong>.",
        mapping: ["Opposite sides = <em>trans</em>", "Same side = <em>cis</em>", "Rule: BOTH double-bond C's must have 2 DIFFERENT groups"],
        diff: "In 2-methyl-2-butene, $(\\text{CH}_3)_2\\text{C}=\\text{CHCH}_3$, the left alkene carbon carries TWO identical $-\\text{CH}_3$ groups, so swapping them produces the exact same molecule (no cis/trans!).",
        final: "<strong><em>trans</em>-2-butene</strong>; <strong>2-methyl-2-butene</strong> cannot exhibit geometric isomerism."
      },
      defaultTrap: "Wrong rule chosen"
    },
    {
      id: "chem-m13-4",
      course: "chem",
      module: "Mod 13 — Organic Chemistry",
      moduleKey: "mod13",
      yield: "High-Yield",
      type: "cold-solve",
      prompt: "<strong>Functional Group + Hybridization + Boiling Point Ranking:</strong><br>(a) Identify the functional group in this skeletal structure and count its $sp^2$ vs $sp^3$ carbons:" + SVG_ESTER_VS_ACID + "<br>(b) Rank these similar-molar-mass compounds from <strong>HIGHEST to LOWEST</strong> boiling point: pentane, butanal, 1-butanol, propanoic acid.",
      rubric: [
        "Identified the functional group as an <strong>Ester</strong> (specifically ethyl butanoate, $R-\\text{COOR}'$)",
        "Counted <strong>1 $sp^2$ carbon</strong> (the carbonyl $C=O$) and <strong>5 $sp^3$ carbons</strong> (3 on left chain + 2 on ethyl group)",
        "Ranked BP correctly: Propanoic acid > 1-butanol > butanal > pentane",
        "Explained IMF order: H-bonding dimers (acid) > H-bonding (alcohol) > dipole-dipole (aldehyde) > LDF only (alkane)"
      ],
      solution: {
        cleanup: "Inspect the heteroatom linkage carefully: $-\\text{C}(=\\text{O})-\\text{O}-\\text{C}-$ (carbonyl bonded to $-\\text{OR}'$) = <strong>Ester</strong> (NOT carboxylic acid, NOT ketone + ether!).",
        mapping: ["Carbonyl C ($C=O$): $1\\; sp^2$ carbon ($120^\\circ$)", "Remaining 5 single-bonded C's: $5\\; sp^3$ carbons ($109.5^\\circ$)", "BP driven by strongest IMF"],
        diff: "(a) Functional group: <strong>Ester</strong> (ethyl butanoate, $\\text{CH}_3\\text{CH}_2\\text{CH}_2\\text{COOCH}_2\\text{CH}_3$). Hybridization: $1\\; sp^2$ carbon, $5\\; sp^3$ carbons.<br>(b) Boiling point order: <strong>Propanoic acid</strong> (H-bond dimers, ~141°C) &gt; <strong>1-butanol</strong> (H-bonding, ~118°C) &gt; <strong>butanal</strong> (polar dipole-dipole, ~75°C) &gt; <strong>pentane</strong> (nonpolar LDF only, ~36°C).",
        final: "(a) <strong>Ester</strong> ($1\\; sp^2,\\; 5\\; sp^3$); &nbsp; (b) <strong>Propanoic acid &gt; 1-butanol &gt; butanal &gt; pentane</strong>."
      },
      defaultTrap: "Wrong rule chosen"
    },
    {
      id: "chem-m13-5",
      course: "chem",
      module: "Mod 13 — Organic Chemistry",
      moduleKey: "mod13",
      yield: "High-Yield",
      type: "step-reveal",
      prompt: "<strong>Core Organic Reactions &amp; Hybridization:</strong><br>(a) Balance the complete combustion of propane ($\\text{C}_3\\text{H}_8$).<br>(b) What product forms when propene ($\\text{CH}_3\\text{CH}=\\text{CH}_2$) undergoes catalytic hydrogenation ($+\\text{H}_2 / \\text{Pt}$), and how does hybridization change?<br>(c) Write the repeating unit for the addition polymerization of vinyl chloride ($\\text{CH}_2=\\text{CHCl}$).",
      rubric: [
        "Balanced combustion: $\\text{C}_3\\text{H}_8 + 5\\text{O}_2 \\to 3\\text{CO}_2 + 4\\text{H}_2\\text{O}$",
        "Hydrogenation product: propane ($\\text{CH}_3\\text{CH}_2\\text{CH}_3$); alkene carbons change from $sp^2 \\to sp^3$",
        "Polymer repeating unit: $-[-\\text{CH}_2-\\text{CHCl}-]_n-$ (PVC, double bond opens into single bonds)"
      ],
      solution: {
        cleanup: "Balance combustion in C &rarr; H &rarr; O order. For addition reactions, break the $\\pi$ bond of $C=C$ so both carbons convert from $sp^2$ to $sp^3$.",
        mapping: ["Combustion: C=3, H=8 &rarr; 3 CO2, 4 H2O", "O needed: $3(2)+4(1) = 10 \\implies 5\\text{O}_2$", "Addition opens $C=C$ $\\pi$-bond"],
        diff: "(a) $\\text{C}_3\\text{H}_8 + 5\\text{O}_2 \\to 3\\text{CO}_2 + 4\\text{H}_2\\text{O}$<br>(b) $\\text{CH}_3\\text{CH}=\\text{CH}_2 + \\text{H}_2 \\xrightarrow{\\text{Pt}} \\text{CH}_3\\text{CH}_2\\text{CH}_3$ (Propane; the two alkene carbons rehybridize $sp^2 \\to sp^3$).<br>(c) $n(\\text{CH}_2=\\text{CHCl}) \\to -[-\\text{CH}_2-\\text{CHCl}-]_n-$ (Polyvinyl chloride, PVC).",
        final: "All 3 reaction patterns verified: Combustion, Hydrogenation ($sp^2 \\to sp^3$), and Addition Polymerization."
      },
      defaultTrap: "Wrong rule chosen"
    }
  ];

  // Comprehensive Chem Mock Exam Blueprint (12 questions — 3 from each of the 4 modules)
  window.FSH.CHEM_MOCK_SETS = [
    {
      id: "chem-mock-1",
      title: "Chemistry for Engineers Comprehensive Mock (12 Questions · All 4 Modules)",
      durationMin: 75,
      questionIds: [
        "chem-m10-1", "chem-m10-2", "chem-m10-3",
        "chem-m11-1", "chem-m11-2", "chem-m11-4",
        "chem-u4-1", "chem-u4-2", "chem-u4-4",
        "chem-m13-1", "chem-m13-3", "chem-m13-4"
      ]
    },
    {
      id: "chem-mock-2",
      title: "Chemistry Sprint Trap-Check Mock (8 High-Trap Questions · 2 per Module)",
      durationMin: 45,
      questionIds: [
        "chem-m10-4", "chem-m10-5",
        "chem-m11-3", "chem-m11-1",
        "chem-u4-3", "chem-u4-5",
        "chem-m13-2", "chem-m13-5"
      ]
    }
  ];
})();
