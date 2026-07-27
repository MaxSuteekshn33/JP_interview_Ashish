import { StudyDay } from "./types";

export const studyPlan: StudyDay[] = [
  {
    day: "Day 1",
    focus: "Banking Fundamentals → How Banks Make Money → Why Banks Lend",
    tasks: [
      "Read Understanding Banking & Credit fully, once — don't memorise, focus on the logic chain from financial system to credit lifecycle.",
      "Be able to explain net interest margin and why credit risk exists in your own words, unscripted.",
      "Note every place a topic bridges to your BD/sales background — those are your strongest interview anchors.",
    ],
  },
  {
    day: "Day 2",
    focus: "Credit Fundamentals → Accounting",
    tasks: [
      "Read Credit Risk Foundations fully — the Five Cs, borrower/industry analysis, rating, default, recovery, expected loss.",
      "Drill the Accounting section of the Technical Question Bank — cover each question, answer out loud, then check.",
      "Flag any accounting question you froze on; revisit it again before Day 7.",
    ],
  },
  {
    day: "Day 3",
    focus: "Financial Statement Analysis → Corporate Finance",
    tasks: [
      "Read Corporate Finance for Credit Analysts fully.",
      "Drill the Corporate Finance section of the Technical Question Bank.",
      "Practice explaining Debt/EBITDA, DSCR, and covenant headroom without looking at notes.",
    ],
  },
  {
    day: "Day 4",
    focus: "Credit Underwriting → Wholesale Credit Risk",
    tasks: [
      "Read the Wholesale Credit Risk module fully — this maps directly to the Investment Bank Credit Risk JD.",
      "Drill the Wholesale Credit Risk section of the Technical Question Bank.",
      "Rehearse the credit memo and due diligence topics out loud — these are the two most likely deep-dive areas.",
    ],
  },
  {
    day: "Day 5",
    focus: "Private Bank Credit Risk → Portfolio Monitoring",
    tasks: [
      "Read the Private Bank Credit Risk module fully — this maps directly to the PB Credit Risk JD.",
      "Drill the Private Bank Credit Risk section of the Technical Question Bank.",
      "Make sure you can explain SBL, LTV, and margin calls confidently — these come up in almost every PB interview.",
    ],
  },
  {
    day: "Day 6",
    focus: "Financial Markets → Resume Translation",
    tasks: [
      "Read the Financial Markets & Excel module — enough to hold your own on bonds, rates, RBI/Fed, and the yield curve.",
      "Rehearse every item in the Resume Translation Guide out loud, timed to 90 seconds each.",
      "Practice the 'why business development to credit risk' model answer until it sounds natural, not memorised.",
    ],
  },
  {
    day: "Day 7",
    focus: "Behavioural Interviews",
    tasks: [
      "Rehearse Behavioural Question Bank answers using the STAR framework, category by category.",
      "Prioritise Leadership, Sales Targets, and Decision Making — your strongest, most authentic categories.",
      "Time each answer to 60-90 seconds; don't let any single story run long.",
    ],
  },
  {
    day: "Day 8",
    focus: "Technical Interviews — full drill",
    tasks: [
      "Run the full Technical Question Bank once, filtering by each category in turn.",
      "For Banking and Current Affairs, refresh any specific figures with a live search the same day — don't rely on memorised numbers from this dashboard.",
      "Re-drill any category you flagged as weak on Days 2-6.",
    ],
  },
  {
    day: "Day 9",
    focus: "Mock Assessment Centre",
    tasks: [
      "Run a full mock interview — ideally with someone else playing interviewer — covering one behavioural round and one technical round for each of Wholesale and Private Bank.",
      "Practice a two-minute resume walkthrough and a 'why this role' answer cold, without notes.",
      "Do a final pass on anything that still felt shaky in the mock.",
    ],
  },
  {
    day: "Day 10",
    focus: "Final review & rest",
    tasks: [
      "Light review only — skim the Resume Translation Guide and your flagged weak spots from earlier days.",
      "Re-read both job descriptions once more and match two or three of your prepared stories to specific JD bullet points.",
      "Prioritise rest over cramming — confidence and clarity matter more than one extra fact on interview day.",
    ],
  },
];

export const glossary = [
  { term: "WCR", definition: "Wholesale Credit Risk" },
  { term: "PB", definition: "Private Bank" },
  { term: "AWM", definition: "Asset & Wealth Management" },
  { term: "CIB", definition: "Corporate & Investment Bank" },
  { term: "GCB", definition: "Global Corporate Bank" },
  { term: "DCM", definition: "Debt Capital Markets" },
  { term: "M&A", definition: "Mergers & Acquisitions" },
  { term: "SBL", definition: "Securities-Backed Lending" },
  { term: "LTV", definition: "Loan-to-Value" },
  { term: "DSCR", definition: "Debt Service Coverage Ratio" },
  { term: "EBITDA", definition: "Earnings Before Interest, Tax, Depreciation and Amortization" },
  { term: "EL", definition: "Expected Loss (= PD × LGD × EAD)" },
  { term: "PD", definition: "Probability of Default" },
  { term: "LGD", definition: "Loss Given Default" },
  { term: "EAD", definition: "Exposure at Default" },
  { term: "NPA", definition: "Non-Performing Asset" },
  { term: "CRR / SLR", definition: "Cash Reserve Ratio / Statutory Liquidity Ratio" },
  { term: "CAR", definition: "Capital Adequacy Ratio" },
  { term: "RWA", definition: "Risk-Weighted Assets" },
  { term: "UHNI", definition: "Ultra-High-Net-Worth Individual" },
  { term: "HNI", definition: "High-Net-Worth Individual" },
  { term: "KYC / AML", definition: "Know Your Customer / Anti-Money Laundering" },
  { term: "DSO", definition: "Days Sales Outstanding" },
];
