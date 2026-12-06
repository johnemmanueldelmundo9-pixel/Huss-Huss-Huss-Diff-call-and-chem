(function () {
  window.FSH = window.FSH || {};

  window.FSH.TRAP_TAGS = [
    "Missed inner derivative",
    "Sign flip",
    "Forgot pm -> cm",
    "Forgot x2 for Ca(OH)2",
    "Forgot total volume (V1 + V2)",
    "Time not in seconds (Bq)",
    "Used power rule on u^v",
    "L'Hopital not indeterminate",
    "Used quotient rule on L'Hopital",
    "Skipped algebraic pre-cleanup",
    "Wrong IUPAC numbering / chain",
    "Wrong rule chosen",
    "5% weak-acid check ignored",
    "Second derivative parametric dx/dt trap"
  ];

  window.FSH.SCHEDULE_BLOCKS = [
    {
      id: "sun-night",
      day: "Sunday",
      window: "9:00 – 11:30 PM",
      duration: "2.5 hrs (3–4 sprints)",
      available: true,
      title: "DiffCal Foundations/Algebraic Core + Chem Mod 11 (Solid State)",
      sprintsTarget: 4,
      teachPrompt: "In 60 seconds out loud (no notes!): Explain (1) how to spot a removable hole vs a VA in a rational function, (2) why parametric d²y/dx² divides by dx/dt AGAIN, and (3) the exact pm/nm/Å → cm trap in cubic density ρ = zM / (N_A a³).",
      tasks: [
        "Quick-scan DiffCal Low-Yield Check (15 min max)",
        "Drill DiffCal Algebraic Core: 3-Step, Chain Rule Cases A/B/C, Implicit",
        "Master Chem Mod 11 Cubic Cells (SC/BCC/FCC/NaCl) + pm/nm/A -> cm density traps"
      ],
      quickLinks: [
        { label: "DiffCal Sheets", tab: "diffcal", sub: "calc-sheets" },
        { label: "Chem Solid State SVG", tab: "chem", sub: "chem-viz" }
      ]
    },
    {
      id: "mon-day",
      day: "Monday",
      window: "Daytime",
      duration: "Blocked",
      available: false,
      title: "UNAVAILABLE",
      sprintsTarget: 0,
      tasks: ["Off-schedule window — protect focus for Monday night sprint."],
      quickLinks: []
    },
    {
      id: "mon-night",
      day: "Monday Night",
      window: "7:30 – 11:30 PM",
      duration: "4.0 hrs (5–6 sprints)",
      available: true,
      title: "DiffCal Transcendentals + Chem Mod 10 (Acids & Bases)",
      sprintsTarget: 6,
      teachPrompt: "In 60 seconds out loud: Explain why you MUST use logarithmic differentiation on y = u^v (never power rule), how the log-expansion hack skips messy Quotient Rules, and why Ca(OH)₂ / Ba(OH)₂ require ×2 before pOH while excess mixing divides by V_total.",
      tasks: [
        "Cover & Recall Trig, Inverse Trig, Exp/Log, y = u^v, Hyperbolic parity shortcuts",
        "Use SVG Unit Circle & Tangent/Normal visualizer",
        "Master Chem Mod 10: Dilution -> pH, Ka/Kb 5% check, Ca(OH)2 x2 & excess mixing"
      ],
      quickLinks: [
        { label: "Unit Circle & Calc Viz", tab: "diffcal", sub: "calc-viz" },
        { label: "Chem Mod 10 Drills", tab: "chem", sub: "chem-drills" }
      ]
    },
    {
      id: "tue-morning",
      day: "Tuesday Morning",
      window: "8:30 AM – 12:00 PM",
      duration: "3.5 hrs (5 sprints)",
      available: true,
      title: "DiffCal L'Hôpital, Differentials, Rates + 8-Q Mock #1",
      sprintsTarget: 5,
      teachPrompt: "In 60 seconds out loud: Explain the 3 checks before applying L'Hôpital (including how to combine ∞ − ∞ into one 0/0 fraction), and walk through estimating a cube root like ∛26.7 using dy = f'(x₀)dx without a calculator.",
      tasks: [
        "Drill L'Hôpital (0/0, inf/inf, inf - inf fraction combining)",
        "Drill Differentials (cube root linear approximation) & Instantaneous Rates",
        "Run Closed-Notes 8-Question DiffCal Mock Exam #1 & tag every mistake"
      ],
      quickLinks: [
        { label: "DiffCal Drills", tab: "diffcal", sub: "calc-drills" },
        { label: "Launch 8-Q Mock #1", tab: "diffcal", sub: "calc-mock" }
      ]
    },
    {
      id: "tue-afternoon",
      day: "Tuesday Afternoon",
      window: "2:00 – 5:30 PM",
      duration: "3.5 hrs (5 sprints)",
      available: true,
      title: "Chem Nuclear (Unit 4) + Mod 13 Organic Part 1",
      sprintsTarget: 5,
      teachPrompt: "In 60 seconds out loud: Explain how the Band of Stability predicts β⁻ vs β⁺/EC vs α decay, why Activity A = λN in Bq requires converting half-life to SECONDS, why reactors still need cooling after SCRAM (decay heat), and how to spot sp³ / sp² / sp carbons instantly.",
      tasks: [
        "Unit 4: Decay balancing, Band of Stability, Mass Defect (931.5 MeV/u), Activity in Bq",
        "Unit 4: Isotopes (Tc-99m, F-18, I-131, C-14), Gy vs Bq/Sv, Reactor Decay Heat",
        "Mod 13 Part 1: Hybridization (sp3/sp2/sp), Skeletal SVG translation, Alkanes/Alkenes/Alkynes"
      ],
      quickLinks: [
        { label: "Chem Sheets (Unit 4 & 13)", tab: "chem", sub: "chem-sheets" },
        { label: "Chem SVG Steppers", tab: "chem", sub: "chem-viz" }
      ]
    },
    {
      id: "tue-night",
      day: "Tuesday Night",
      window: "7:30 – 10:30 PM",
      duration: "3.0 hrs (4 sprints)",
      available: true,
      title: "Chem Mod 13 Organic Part 2 + Interleaved Mixed Drills",
      sprintsTarget: 4,
      teachPrompt: "In 60 seconds out loud: Explain why 'isopropyl' alphabetizes under i while 'sec-butyl' alphabetizes under b, the exact 2-different-groups rule for cis/trans isomerism, and why carboxylic acids beat alcohols and esters of similar molar mass in boiling point.",
      tasks: [
        "Mod 13 Part 2: IUPAC (isopropyl, sec-butyl, cycloalkanes), cis/trans, 11 Functional Groups",
        "Boiling-point trends & Combustion/Hydrogenation/Polymerization",
        "Run 12-Q Blind-Topic Interleaved Mix across DiffCal + Chem"
      ],
      quickLinks: [
        { label: "Organic Drills", tab: "chem", sub: "chem-drills" },
        { label: "Launch Interleaved Mix", tab: "interleaved", sub: null }
      ]
    },
    {
      id: "wed-morning",
      day: "Wednesday",
      window: "Morning – Midday",
      duration: "Blocked",
      available: false,
      title: "UNAVAILABLE",
      sprintsTarget: 0,
      tasks: ["Off-schedule window — diffuse rest before Weak-Spot Surgery."],
      quickLinks: []
    },
    {
      id: "wed-afternoon",
      day: "Wednesday Afternoon",
      window: "1:30 – 4:30 PM",
      duration: "3.0 hrs (4 sprints)",
      available: true,
      title: "Weak-Spot Surgery from Error Log",
      sprintsTarget: 4,
      teachPrompt: "In 60 seconds out loud: Pick your #1 most frequent trap tag from the Live Error Log and teach your Thursday exam-day self the 1-line check that guarantees you never fall for it.",
      tasks: [
        "Review Top Trap Tags in Live Error Log",
        "Run 'Re-Drill Error Log' until active mistakes drop to zero",
        "Cover & Recall speed-check on every High-Yield formula table"
      ],
      quickLinks: [
        { label: "Open Live Error Log", tab: "errorlog", sub: null },
        { label: "Blind Interleaved Mix", tab: "interleaved", sub: null }
      ]
    },
    {
      id: "wed-night",
      day: "Wednesday Night",
      window: "7:30 – 10:30 PM",
      duration: "3.0 hrs (4 sprints)",
      available: true,
      title: "Final Closed-Notes Mock Exams (DiffCal 8-Q + Chem Comprehensive)",
      sprintsTarget: 4,
      teachPrompt: "In 60 seconds out loud: Recite your complete exam checklist — 4-stage DiffCal flow (Pre-Cleanup → u/v Map → Red Inner Derivative → GCF) and Chem's Top 4 Trap Checks (×2, V_total, pm→cm, time→s). Then close the laptop and lock in full sleep!",
      tasks: [
        "Closed-Notes DiffCal 8-Question Final Mock #2 (strict grading)",
        "Closed-Notes Chem Comprehensive 12-Question Mock Exam",
        "Light 10-min Error Log review then sleep early for Thursday Finals!"
      ],
      quickLinks: [
        { label: "DiffCal 8-Q Mock", tab: "diffcal", sub: "calc-mock" },
        { label: "Chem Comprehensive Mock", tab: "chem", sub: "chem-mock" }
      ]
    }
  ];
})();
