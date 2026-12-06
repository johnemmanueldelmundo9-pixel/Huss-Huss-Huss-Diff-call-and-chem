(function () {
  window.FSH = window.FSH || {};

  function rc(html) {
    return '<div class="recall-cell" tabindex="0"><div class="recall-inner">' + html + '</div></div>';
  }

  // Crisp inline SVGs for all 11 Organic Functional Groups
  window.FSH.FUNCTIONAL_GROUPS = [
    {
      name: "Alcohol",
      formula: "$R-\\text{OH}$",
      suffix: "-ol (prefix: hydroxy-)",
      polarity: "Strong H-bonding (donor + acceptor)",
      example: "Ethanol ($\\text{CH}_3\\text{CH}_2\\text{OH}$)",
      svg: '<svg viewBox="0 0 130 52"><line x1="16" y1="36" x2="46" y2="18" stroke="#c5d0e3" stroke-width="2.5"/><line x1="46" y1="18" x2="78" y2="34" stroke="#34d399" stroke-width="2.5"/><text x="82" y="39" fill="#34d399" font-size="14" font-weight="700" font-family="monospace">OH</text><text x="8" y="42" fill="#8a99b5" font-size="12" font-family="monospace">R</text></svg>'
    },
    {
      name: "Ether",
      formula: "$R-\\text{O}-R'$",
      suffix: "alkoxyalkane / ... ether",
      polarity: "Polar (H-bond acceptor only; low BP)",
      example: "Diethyl ether ($\\text{CH}_3\\text{CH}_2\\text{OCH}_2\\text{CH}_3$)",
      svg: '<svg viewBox="0 0 130 52"><line x1="18" y1="36" x2="52" y2="18" stroke="#c5d0e3" stroke-width="2.5"/><line x1="78" y1="18" x2="110" y2="36" stroke="#c5d0e3" stroke-width="2.5"/><text x="58" y="23" fill="#38bdf8" font-size="15" font-weight="700" font-family="monospace">O</text><text x="8" y="42" fill="#8a99b5" font-size="12" font-family="monospace">R</text><text x="112" y="42" fill="#8a99b5" font-size="12" font-family="monospace">R\'</text></svg>'
    },
    {
      name: "Aldehyde",
      formula: "$R-\\text{CHO}$",
      suffix: "-al (always C-1 terminal!)",
      polarity: "Polar dipole-dipole (C=O)",
      example: "Propanal ($\\text{CH}_3\\text{CH}_2\\text{CHO}$)",
      svg: '<svg viewBox="0 0 130 52"><line x1="18" y1="38" x2="56" y2="26" stroke="#c5d0e3" stroke-width="2.5"/><line x1="53" y1="26" x2="53" y2="12" stroke="#fbbf24" stroke-width="2.2"/><line x1="59" y1="26" x2="59" y2="12" stroke="#fbbf24" stroke-width="2.2"/><line x1="56" y1="26" x2="90" y2="38" stroke="#c5d0e3" stroke-width="2.5"/><text x="51" y="10" fill="#fbbf24" font-size="12" font-weight="700" font-family="monospace">O</text><text x="93" y="43" fill="#fbbf24" font-size="13" font-weight="700" font-family="monospace">H</text><text x="8" y="43" fill="#8a99b5" font-size="12" font-family="monospace">R</text></svg>'
    },
    {
      name: "Ketone",
      formula: "$R-\\text{CO}-R'$",
      suffix: "-one (interior C=O)",
      polarity: "Polar dipole-dipole (C=O)",
      example: "Propanone / Acetone ($\\text{CH}_3\\text{COCH}_3$)",
      svg: '<svg viewBox="0 0 130 52"><line x1="20" y1="40" x2="62" y2="26" stroke="#c5d0e3" stroke-width="2.5"/><line x1="62" y1="26" x2="104" y2="40" stroke="#c5d0e3" stroke-width="2.5"/><line x1="59" y1="26" x2="59" y2="12" stroke="#fbbf24" stroke-width="2.2"/><line x1="65" y1="26" x2="65" y2="12" stroke="#fbbf24" stroke-width="2.2"/><text x="57" y="10" fill="#fbbf24" font-size="12" font-weight="700" font-family="monospace">O</text><text x="10" y="44" fill="#8a99b5" font-size="12" font-family="monospace">R</text><text x="108" y="44" fill="#8a99b5" font-size="12" font-family="monospace">R\'</text></svg>'
    },
    {
      name: "Carboxylic Acid",
      formula: "$R-\\text{COOH}$",
      suffix: "-oic acid (highest priority)",
      polarity: "Strongest H-bonding (dimers! Highest BP)",
      example: "Ethanoic / Acetic acid ($\\text{CH}_3\\text{COOH}$)",
      svg: '<svg viewBox="0 0 130 52"><line x1="16" y1="40" x2="52" y2="26" stroke="#c5d0e3" stroke-width="2.5"/><line x1="49" y1="26" x2="49" y2="12" stroke="#ff4d6d" stroke-width="2.2"/><line x1="55" y1="26" x2="55" y2="12" stroke="#ff4d6d" stroke-width="2.2"/><line x1="52" y1="26" x2="84" y2="38" stroke="#ff4d6d" stroke-width="2.5"/><text x="47" y="10" fill="#ff4d6d" font-size="12" font-weight="700" font-family="monospace">O</text><text x="87" y="43" fill="#ff4d6d" font-size="13" font-weight="700" font-family="monospace">OH</text><text x="6" y="44" fill="#8a99b5" font-size="12" font-family="monospace">R</text></svg>'
    },
    {
      name: "Ester",
      formula: "$R-\\text{COOR}'$",
      suffix: "alkyl ...-oate",
      polarity: "Polar (no O-H H-bond donor; fruity aroma)",
      example: "Ethyl ethanoate ($\\text{CH}_3\\text{COOCH}_2\\text{CH}_3$)",
      svg: '<svg viewBox="0 0 130 52"><line x1="14" y1="40" x2="46" y2="26" stroke="#c5d0e3" stroke-width="2.5"/><line x1="43" y1="26" x2="43" y2="12" stroke="#a78bfa" stroke-width="2.2"/><line x1="49" y1="26" x2="49" y2="12" stroke="#a78bfa" stroke-width="2.2"/><line x1="46" y1="26" x2="76" y2="38" stroke="#a78bfa" stroke-width="2.5"/><line x1="92" y1="36" x2="112" y2="26" stroke="#c5d0e3" stroke-width="2.5"/><text x="41" y="10" fill="#a78bfa" font-size="12" font-weight="700" font-family="monospace">O</text><text x="79" y="43" fill="#a78bfa" font-size="13" font-weight="700" font-family="monospace">O</text><text x="114" y="29" fill="#8a99b5" font-size="12" font-family="monospace">R\'</text><text x="5" y="44" fill="#8a99b5" font-size="12" font-family="monospace">R</text></svg>'
    },
    {
      name: "Amine",
      formula: "$R-\\text{NH}_2$ (1°/2°/3°)",
      suffix: "-amine (prefix: amino-)",
      polarity: "H-bonding (1° & 2°); weak base (lone pair on N)",
      example: "Ethanamine ($\\text{CH}_3\\text{CH}_2\\text{NH}_2$)",
      svg: '<svg viewBox="0 0 130 52"><line x1="18" y1="36" x2="50" y2="20" stroke="#c5d0e3" stroke-width="2.5"/><line x1="50" y1="20" x2="78" y2="34" stroke="#38bdf8" stroke-width="2.5"/><text x="82" y="39" fill="#38bdf8" font-size="13" font-weight="700" font-family="monospace">NH2</text><text x="8" y="41" fill="#8a99b5" font-size="12" font-family="monospace">R</text></svg>'
    },
    {
      name: "Amide",
      formula: "$R-\\text{CONH}_2$",
      suffix: "-amide (C=O directly bonded to N)",
      polarity: "Very strong H-bonding (high BP/MP)",
      example: "Ethanamide ($\\text{CH}_3\\text{CONH}_2$)",
      svg: '<svg viewBox="0 0 130 52"><line x1="14" y1="40" x2="48" y2="26" stroke="#c5d0e3" stroke-width="2.5"/><line x1="45" y1="26" x2="45" y2="12" stroke="#38bdf8" stroke-width="2.2"/><line x1="51" y1="26" x2="51" y2="12" stroke="#38bdf8" stroke-width="2.2"/><line x1="48" y1="26" x2="78" y2="38" stroke="#38bdf8" stroke-width="2.5"/><text x="43" y="10" fill="#38bdf8" font-size="12" font-weight="700" font-family="monospace">O</text><text x="81" y="43" fill="#38bdf8" font-size="13" font-weight="700" font-family="monospace">NH2</text><text x="5" y="44" fill="#8a99b5" font-size="12" font-family="monospace">R</text></svg>'
    },
    {
      name: "Nitrile",
      formula: "$R-\\text{C}\\equiv\\text{N}$",
      suffix: "-nitrile (linear $sp$ carbon, $180^\\circ$)",
      polarity: "Strong dipole-dipole (no H-bond donor)",
      example: "Propanenitrile ($\\text{CH}_3\\text{CH}_2\\text{CN}$)",
      svg: '<svg viewBox="0 0 130 52"><line x1="18" y1="28" x2="54" y2="28" stroke="#c5d0e3" stroke-width="2.5"/><line x1="56" y1="23" x2="94" y2="23" stroke="#34d399" stroke-width="2"/><line x1="56" y1="28" x2="94" y2="28" stroke="#34d399" stroke-width="2"/><line x1="56" y1="33" x2="94" y2="33" stroke="#34d399" stroke-width="2"/><text x="98" y="33" fill="#34d399" font-size="14" font-weight="700" font-family="monospace">N</text><text x="6" y="33" fill="#8a99b5" font-size="12" font-family="monospace">R</text></svg>'
    },
    {
      name: "Thiol",
      formula: "$R-\\text{SH}$",
      suffix: "-thiol (sulfur analog of alcohol)",
      polarity: "Weakly polar (very weak H-bonding; pungent odor)",
      example: "Ethanethiol ($\\text{CH}_3\\text{CH}_2\\text{SH}$)",
      svg: '<svg viewBox="0 0 130 52"><line x1="18" y1="36" x2="48" y2="18" stroke="#c5d0e3" stroke-width="2.5"/><line x1="48" y1="18" x2="78" y2="34" stroke="#fbbf24" stroke-width="2.5"/><text x="82" y="39" fill="#fbbf24" font-size="14" font-weight="700" font-family="monospace">SH</text><text x="8" y="42" fill="#8a99b5" font-size="12" font-family="monospace">R</text></svg>'
    },
    {
      name: "Haloalkane",
      formula: "$R-\\text{X}$ ($\\text{F, Cl, Br, I}$)",
      suffix: "prefix: fluoro-, chloro-, bromo-, iodo-",
      polarity: "Moderately polar C-X dipole (no H-bonding)",
      example: "2-chloropropane ($\\text{CH}_3\\text{CH(Cl)CH}_3$)",
      svg: '<svg viewBox="0 0 130 52"><line x1="18" y1="36" x2="54" y2="18" stroke="#c5d0e3" stroke-width="2.5"/><line x1="54" y1="18" x2="88" y2="36" stroke="#c5d0e3" stroke-width="2.5"/><line x1="54" y1="18" x2="54" y2="6" stroke="#ff4d6d" stroke-width="2.5"/><text x="60" y="13" fill="#ff4d6d" font-size="12" font-weight="700" font-family="monospace">Cl/Br</text></svg>'
    }
  ];

  window.FSH.CHEM_SHEETS = [
    {
      id: "mod-10",
      tier: "chem-m10",
      badge: "MODULE 10 · ACIDS & BASES",
      title: "Models, pH/pOH, Dilution, Ka/Kb 5% Rule, Dibasic x2 & Excess Mixing",
      subtitle: "Master the 3 silent killers: Strength != Concentration, x2 for Ca(OH)2 / Ba(OH)2 / H2SO4, and ALWAYS divide excess moles by V_total!",
      cards: [
        {
          title: "Acid-Base Models, Conjugates & Strong vs. Weak",
          headers: ["Topic", "Rule / Definition (Cover & Recall)", "Exam Trap Alert"],
          rows: [
            ["Arrhenius", rc("Acid produces $\\text{H}^+$ ($\\text{H}_3\\text{O}^+$); Base produces $\\text{OH}^-$ <strong>in water</strong>."), "Narrowest model — doesn't explain $\\text{NH}_3$ without $\\text{OH}^-$."],
            ["Brønsted-Lowry", rc("Acid = <strong>proton ($\\text{H}^+$) donor</strong>; Base = <strong>proton ($\\text{H}^+$) acceptor</strong>."), "Conjugate pairs differ by EXACTLY ONE $\\text{H}^+$ (e.g., $\\text{H}_2\\text{CO}_3 / \\text{HCO}_3^-$)."],
            ["Lewis", rc("Acid = <strong>electron-pair acceptor</strong> (e.g., $\\text{BF}_3, \\text{AlCl}_3, \\text{Fe}^{3+}$); Base = <strong>electron-pair donor</strong>."), "Broadest model — no proton needed!"],
            ["Amphiprotic Species", rc("Can both donate AND accept $\\text{H}^+$: $\\text{H}_2\\text{O}, \\text{HCO}_3^-, \\text{HSO}_4^-, \\text{H}_2\\text{PO}_4^-, \\text{HPO}_4^{2-}$."), "Must have an ionizable H AND a lone pair."],
            ["Strong vs. Weak", rc("<strong>Strong Acids (6):</strong> $\\text{HCl, HBr, HI, HNO}_3, \\text{HClO}_4, \\text{H}_2\\text{SO}_4$ (1st H)<br><strong>Strong Bases:</strong> Group 1 $\\text{OH}^-$ + $\\text{Ca(OH)}_2, \\text{Sr(OH)}_2, \\text{Ba(OH)}_2$"), "<strong>TRAP:</strong> Strength (% ionization) $\\ne$ Concentration ($M$)! $0.001\\text{ M HCl}$ is still STRONG; $10\\text{ M HF}$ is still WEAK."]
          ]
        },
        {
          title: "pH Calculations, Dilution, Weak Acid 5% Rule & Mixing",
          headers: ["Scenario", "Exact Formula / Stepper (Cover & Recall)", "Critical Trap Alert"],
          rows: [
            ["Core pH / $K_w$ ($25^\\circ\\text{C}$)", rc("$pH = -\\log[\\text{H}_3\\text{O}^+],\\; pOH = -\\log[\\text{OH}^-]$<br>$pH + pOH = 14.00,\\quad K_w = [\\text{H}_3\\text{O}^+][\\text{OH}^-] = 1.0\\times 10^{-14}$<br>$K_a \\cdot K_b = K_w$ (for a conjugate pair)"), "If given a strong base, find $pOH$ first, then subtract from $14$!"],
            ["Dilution BEFORE pH", rc("Compute $C_2 = \\dfrac{C_1 V_1}{V_2}$ FIRST, then compute $[\\text{H}^+]$ or $[\\text{OH}^-]$, then $pH$."), "Never dilute a pH directly — dilute molarity, then take $-\\log$."],
            ["Diprotic / Dibasic $\\times 2$", rc("$\\text{Ca(OH)}_2 \\to \\text{Ca}^{2+} + \\color{#ff4d6d}{2}\\,\\text{OH}^- \\implies [\\text{OH}^-] = 2 C_{\\text{Ca(OH)}_2}$<br>Same $\\times 2$ for $\\text{Ba(OH)}_2, \\text{Sr(OH)}_2$, and full neutralization of $\\text{H}_2\\text{SO}_4$."), "<strong>#1 Exam Trap:</strong> Forgetting $\\times 2$ shifts pH by $0.30$ and ruins neutralization volumes!"],
            ["Weak Acid/Base ($K_a/K_b$) 5% Check", rc("ICE shortcut: $x \\approx \\sqrt{K_a C_0}$ (or $\\sqrt{K_b C_0}$).<br><strong>5% Rule:</strong> Valid iff $\\dfrac{x}{C_0}\\times 100\\% < 5\\%$; else solve quadratic $x^2 + K_a x - K_a C_0 = 0$."), "Always write the % ionization check explicitly for full credit."],
            ["Excess-Reactant Mixing pH", rc("1) $n_{\\text{H}^+} = (\\text{coeff})M_a V_a$; $n_{\\text{OH}^-} = (\\text{coeff})M_b V_b$<br>2) Subtract smaller from larger &rarr; $n_{\\text{excess}}$<br>3) Divide by <strong>TOTAL VOLUME</strong> $V_{\\text{tot}} = V_a + V_b$ &rarr; $pH$"), "Forgetting $V_1 + V_2$ is the most frequent acid-base mixing error!"],
            ["Equivalence-Point pH Rules", rc("Strong Acid + Strong Base: $pH = 7$<br>Weak Acid + Strong Base: $pH > 7$ (basic conjugate salt)<br>Strong Acid + Weak Base: $pH < 7$ (acidic conjugate salt)"), "Strong partner always pulls the equivalence-point pH toward its side!"]
          ]
        }
      ]
    },
    {
      id: "mod-11",
      tier: "chem-m11",
      badge: "MODULE 11 · SOLID STATE CHEMISTRY",
      title: "Crystalline Types, Cubic Unit Cells (SC/BCC/FCC/NaCl) & Density Unit Traps",
      subtitle: "Memorize z, CN, a(r), APF%, NaCl z = 4, and ALWAYS convert pm / nm / Å to cm BEFORE cubing a!",
      cards: [
        {
          title: "Crystalline vs. Amorphous & 4 Crystalline Solid Types",
          headers: ["Solid Type", "Lattice Particles & Forces (Cover & Recall)", "Properties & Exceptions"],
          rows: [
            ["Crystalline vs. Amorphous", rc("<strong>Crystalline:</strong> Long-range 3D periodic order, sharp melting point.<br><strong>Amorphous:</strong> Short-range order only (glass, rubber), softens over a range."), "Sharp MP = crystalline; gradual softening = amorphous."],
            ["Ionic Solids ($\\text{NaCl, MgO}$)", rc("Cations + anions held by strong <strong>electrostatic attraction</strong>."), "High MP, hard &amp; brittle; conduct ONLY when <strong>molten or aqueous</strong> (ions free to move), NOT solid!"],
            ["Covalent Network ($\\text{Diamond, SiO}_2$)", rc("Atoms linked by continuous 3D <strong>covalent bonds</strong>."), "Extremely high MP, very hard, insulator — <strong>GRAPHITE EXCEPTION:</strong> layered $sp^2$ sheets conduct electricity via delocalized $\\pi$ electrons &amp; feel slippery!"],
            ["Metallic Solids ($\\text{Cu, Fe, Al}$)", rc("Metal cations in a <strong>sea of delocalized valence electrons</strong>."), "Malleable, ductile, high thermal &amp; electrical conductivity in solid state."],
            ["Molecular Solids ($\\text{Ice, CO}_2, \\text{I}_2$)", rc("Discrete molecules held by weak <strong>IMFs</strong> (LDF, dipole-dipole, H-bonds)."), "Low MP, soft, poor electrical conductors."]
          ]
        },
        {
          title: "Cubic Unit Cells Matrix & Cubic Density Formula",
          headers: ["Cell", "$z$ &amp; $CN$ (Cover & Recall)", "Edge–Radius $a(r)$ &amp; APF% (Cover & Recall)"],
          rows: [
            ["Simple Cubic (SC)", rc("$z = 8(\\frac{1}{8}) = \\mathbf{1}$, &nbsp; $CN = \\mathbf{6}$"), rc("$a = 2r$ (touch along edge), &nbsp; $\\text{APF} = \\mathbf{52.4\\%}$")],
            ["Body-Centered (BCC)", rc("$z = 8(\\frac{1}{8}) + 1 = \\mathbf{2}$, &nbsp; $CN = \\mathbf{8}$"), rc("$a = \\dfrac{4r}{\\sqrt{3}}$ (touch along body diagonal $\\sqrt{3}a=4r$), &nbsp; $\\text{APF} = \\mathbf{68.0\\%}$")],
            ["Face-Centered (FCC)", rc("$z = 8(\\frac{1}{8}) + 6(\\frac{1}{2}) = \\mathbf{4}$, &nbsp; $CN = \\mathbf{12}$"), rc("$a = 2\\sqrt{2}\\,r = \\dfrac{4r}{\\sqrt{2}}$ (face diagonal $\\sqrt{2}a=4r$), &nbsp; $\\text{APF} = \\mathbf{74.0\\%}$")],
            ["Ionic $\\text{NaCl}$ (Rock Salt)", rc("$\\text{Cl}^-$: FCC ($4$); $\\text{Na}^+$: 12 edges($\\frac{1}{4}$)+1 body $= 4$<br><strong>$z = 4$ formula units</strong>, &nbsp; $CN = 6:6$"), rc("$a = 2(r_+ + r_-)$ &nbsp;(cation &amp; anion touch along edge!)")],
            ["Cubic Density $\\rho$", rc("$$\\rho = \\frac{z \\cdot M}{N_A \\cdot a^3}$$ ($N_A = 6.022 \\times 10^{23}\\text{ mol}^{-1}$)"), rc("<strong>Atom Sharing:</strong> Corner $\\frac{1}{8}$, Edge $\\frac{1}{4}$, Face $\\frac{1}{2}$, Body $1$")]
          ],
          trap: "<strong>UNIT CONVERSION TRAP (pm / nm / Å &rarr; cm):</strong> Density is in $\\text{g/cm}^3$, so convert $a$ to <strong>cm BEFORE cubing</strong>!<br>$1\\text{ pm} = 10^{-10}\\text{ cm}$ &nbsp;|&nbsp; $1\\text{ \\AA} = 10^{-8}\\text{ cm}$ &nbsp;|&nbsp; $1\\text{ nm} = 10^{-7}\\text{ cm}$"
        }
      ]
    },
    {
      id: "unit-4",
      tier: "chem-u4",
      badge: "UNIT 4 · NUCLEAR CHEMISTRY",
      title: "Decay Equations, Band of Stability, Binding Energy, Kinetics (Bq), Reactors & Dosimetry",
      subtitle: "Watch the #1 kinetics trap: Activity in Bq (decays/sec) REQUIRES converting half-life to SECONDS first!",
      cards: [
        {
          title: "Nuclide Notation, Decay Modes & Band of Stability",
          headers: ["Decay Mode", "Emitted / Captured Particle (Cover & Recall)", "Effect on $A$, $Z$, and $N/Z$"],
          rows: [
            ["Alpha ($\\alpha$)", rc("Product: ${}^4_2\\text{He}$"), "Heavy nuclei ($Z > 83$): $A \\to A-4$, $Z \\to Z-2$."],
            ["Beta-minus ($\\beta^-$)", rc("Product: ${}^0_{-1}e$ (neutron $\\to$ proton + $e^-$)"), "<strong>Above</strong> Band of Stability (too many neutrons): $A$ unchanged, $Z \\to Z+1$ (lowers $N/Z$)."],
            ["Positron ($\\beta^+$)", rc("Product: ${}^0_{+1}e$ (proton $\\to$ neutron + $e^+$)"), "<strong>Below</strong> Band of Stability (too many protons): $A$ unchanged, $Z \\to Z-1$ (raises $N/Z$)."],
            ["Electron Capture (EC)", rc("<strong>REACTANT side:</strong> $+\\,{}^0_{-1}e$ (inner orbital $e^-$ captured)"), "Below Band of Stability: same daughter as $\\beta^+$ ($Z \\to Z-1$, $A$ unchanged)!"],
            ["Gamma ($\\gamma$)", rc("Product: ${}^0_0\\gamma$ (high-energy photon)"), "No change in $A$ or $Z$; de-excites metastable isomer (e.g., ${}^{99\\text{m}}\\text{Tc} \\to {}^{99}\\text{Tc} + \\gamma$)."],
            ["Band of Stability ($N/Z$)", rc("Light ($Z \\le 20$): stable at $N/Z \\approx 1.0$.<br>Heavy ($Z \\approx 82$): stable up to $N/Z \\approx 1.5$. All $Z > 83$ are radioactive."), "Conservation check: $\\sum A_{\\text{left}} = \\sum A_{\\text{right}}$ AND $\\sum Z_{\\text{left}} = \\sum Z_{\\text{right}}$."]
          ]
        },
        {
          title: "Mass Defect, First-Order Decay Kinetics, Reactors, Isotopes & Dose",
          headers: ["Topic", "Formula / Fact (Cover & Recall)", "Trap Alert & Applications"],
          rows: [
            ["Mass Defect &amp; Binding Energy", rc("$\\Delta m = [Z m_p + (A-Z)m_n] - m_{\\text{nuc}}$<br>$E_b = \\Delta m \\times \\mathbf{931.5\\text{ MeV/u}}$; &nbsp; Stability peak at ${}^{56}\\text{Fe}$ ($\\text{BE}/A$)"), "Subtract nuclear mass from total nucleon mass; watch $m_p$ vs $m_n$ vs atomic mass."],
            ["Decay, Half-Life &amp; Activity", rc("$\\ln\\!\\left(\\dfrac{N_0}{N}\\right) = \\lambda t$, &nbsp; $t_{1/2} = \\dfrac{\\ln 2}{\\lambda}$, &nbsp; $A = \\lambda N\\text{ (Bq = s}^{-1}\\text{)}$"), "<strong>TRAP:</strong> For $A$ in Bq, convert $t_{1/2}$ to <strong>SECONDS</strong> ($\\times 3600$ for hr, $\\times 86400$ for day, $\\times 3.156\\times 10^7$ for yr)!"],
            ["Radiocarbon Dating", rc("${}^{14}\\text{C}$ ($t_{1/2} = 5730\\text{ yr}$): $t = \\dfrac{t_{1/2}}{\\ln 2}\\ln\\!\\left(\\dfrac{A_0}{A}\\right)$"), "Only works for once-living organic material up to ~50,000 years."],
            ["Fission, Fusion &amp; Reactor Parts", rc("<strong>Fission:</strong> Heavy nucleus splits ($^{235}\\text{U}+n$). <strong>Fusion:</strong> Light nuclei merge ($^2\\text{H}+^3\\text{H}$).<br><strong>Reactor:</strong> Fuel rods, Moderator (slows $n$), Control rods (B/Cd absorb $n$), Coolant, Containment."), "<strong>Decay Heat Trap:</strong> Even AFTER control rods stop fission (SCRAM), radioactive fission products keep generating heat — cooling MUST continue!"],
            ["Artificial Radioactivity &amp; Isotopes", rc("Transmutation: ${}^A_Z X(a,b){}^{A'}_{Z'}Y$.<br><strong>Tc-99m:</strong> SPECT ($6\\text{ h }\\gamma$) | <strong>F-18:</strong> PET ($\\beta^+$) | <strong>I-131:</strong> Thyroid ($\\beta^-/\\gamma$) | <strong>C-14:</strong> Dating"), "Know particle &amp; clinical role of each of these 4 isotopes!"],
            ["Dosimetry &amp; Protection", rc("<strong>Bq:</strong> decays/s (source) | <strong>Gy:</strong> absorbed dose $= \\mathbf{\\text{J/kg}}$ | <strong>Sv:</strong> biological dose $= \\text{Gy}\\times W_R$.<br><strong>External:</strong> Time, Distance ($1/d^2$), Shielding. <strong>Internal:</strong> Containment (gloves, fume hood, PPE)."), "<strong>TRAP:</strong> Don't confuse external shielding with internal containment (ingested/inhaled $\\alpha$ has $W_R = 20$!)."]
          ]
        }
      ]
    },
    {
      id: "mod-13",
      tier: "chem-m13",
      badge: "MODULE 13 · ORGANIC CHEMISTRY",
      title: "Hybridization, Hydrocarbons, IUPAC Naming, Isomers, 11 Functional Groups, BP & Reactions",
      subtitle: "Count bonds to spot hybridization instantly, nail isopropyl vs sec-butyl alphabetization, and master the 11-group visual grid.",
      cards: [
        {
          title: "Carbon Hybridization, Hydrocarbon Formulas & Isomers",
          headers: ["Concept", "Exact Rule / Formula (Cover & Recall)", "Exam Trap Alert"],
          rows: [
            ["Carbon Hybridization", rc("<strong>$sp^3$:</strong> 4 single ($4\\sigma$), tetrahedral, $109.5^\\circ$<br><strong>$sp^2$:</strong> 1 double + 2 single ($3\\sigma, 1\\pi$), trigonal planar, $120^\\circ$<br><strong>$sp$:</strong> 1 triple or 2 double ($2\\sigma, 2\\pi$), linear, $180^\\circ$"), "Count steric groups (atoms bonded to C): 4 &rarr; $sp^3$, 3 &rarr; $sp^2$, 2 &rarr; $sp$."],
            ["Hydrocarbon Formulas", rc("Alkane: $C_n H_{2n+2}$ | Alkene / Cycloalkane: $C_n H_{2n}$ | Alkyne: $C_n H_{2n-2}$ | Benzene: $C_6 H_6$ (aromatic ring, $sp^2$)"), "Each ring OR $\\pi$-bond removes 2 H's (1 Degree of Unsaturation)."],
            ["IUPAC Naming &amp; Substituents", rc("1) Longest continuous chain (with principal group)<br>2) Number for lowest locant of functional group &rarr; double/triple bond &rarr; substituents<br>3) Alphabetize: <strong>isopropyl</strong> under <strong>i</strong>; <strong>sec-butyl / tert-butyl</strong> under <strong>b</strong>!"), "<strong>TRAP:</strong> Ignore hyphenated prefixes (<em>sec-</em>, <em>tert-</em>, <em>di-</em>, <em>tri-</em>) when alphabetizing, but INCLUDE <em>iso-</em> and <em>cyclo-</em>!"],
            ["Constitutional vs. cis/trans Isomers", rc("<strong>Constitutional:</strong> Same formula, different connectivity.<br><strong>cis/trans (Geometric):</strong> Restricted rotation ($C=C$ or ring) + <strong>each</strong> C must bear <strong>2 different groups</strong>."), "If either $C=C$ carbon has two identical groups (e.g., $=\\text{CH}_2$ or $=\\text{C(CH}_3)_2$), <strong>NO cis/trans</strong> isomerism!"],
            ["Boiling Point &amp; Polarity Trends", rc("Similar MW BP order: <strong>Carboxylic Acid &gt; Amide &gt; Alcohol &gt; Amine &gt; Ketone/Aldehyde/Ester/Nitrile &gt; Ether &gt; Alkane</strong>.<br>Longer chain &rarr; higher BP; More branching &rarr; <strong>lower</strong> BP."), "Carboxylic acids form 2 H-bonds (dimers), beating alcohols of similar mass!"],
            ["Core Organic Reactions", rc("<strong>Combustion:</strong> $C_x H_y + O_2 \\to x\\text{CO}_2 + \\frac{y}{2}\\text{H}_2\\text{O}$<br><strong>Hydrogenation:</strong> Alkene/Alkyne $+ H_2 \\xrightarrow{\\text{Pt/Pd/Ni}}$ Alkane<br><strong>Addition Polymerization:</strong> $n(\\text{CH}_2=\\text{CHX}) \\to -[-\\text{CH}_2-\\text{CHX}-]_n-$"), "Benzene resists simple addition (prefers substitution) to preserve aromaticity!"]
          ]
        }
      ],
      includeFunctionalGroupsGrid: true
    }
  ];
})();
