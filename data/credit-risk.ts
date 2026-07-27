import { Topic } from "./types";

export const creditRiskTopics: Topic[] = [
  {
    id: "cr-3-1",
    number: "3.1",
    title: "The Five Cs of Credit",
    concept:
      "Every credit decision, however sophisticated the model behind it, reduces to five questions: Character (does this borrower have a track record of honouring obligations?), Capacity (can their cash flow service the debt?), Capital (how much of their own money is at stake, i.e. skin in the game?), Collateral (what can the bank fall back on if things go wrong?), and Conditions (what's happening in the industry and economy that could help or hurt them?).\n\n• Character — repayment history, management integrity, past defaults or delays\n• Capacity — free cash flow relative to debt service obligations\n• Capital — owner's equity cushion, leverage relative to net worth\n• Collateral — security available and its realisable value\n• Conditions — industry cycle, macro environment, purpose of the loan",
    bridge:
      "You've been assessing '5 Cs' in a sales context without naming it that way — profiling a lead's genuine intent (character), their financial ability to pay course fees (capacity), how much they were personally invested in the outcome (capital), what backup options existed if they dropped out (collateral, loosely), and the broader admissions season conditions. The framework is the same; only the asset class changes.",
    interviewQuestions: [
      "Walk me through the Five Cs of Credit with an example for each.",
      "Which of the Five Cs is hardest to assess and why?",
      "Can a borrower fail on Character but pass on Capacity? What does that mean for the lending decision?",
    ],
  },
  {
    id: "cr-3-2",
    number: "3.2",
    title: "Borrower Analysis",
    concept:
      "Borrower analysis asks: who is this counterparty, and can I trust their numbers and their intentions? It starts with ownership structure and management track record, then moves into operating history, past credit behaviour (has this borrower defaulted or restructured before?), and the quality and independence of their financial reporting.\n\nFor a company, this means understanding who actually makes decisions, how long the management team has worked together, and whether incentives (ownership stakes, bonus structures) align management's interests with the lender's. A brilliant balance sheet run by an untrustworthy or inexperienced management team is still a red flag.",
    interviewQuestions: [
      "What would you look at first when assessing a new borrower you know nothing about?",
      "How do you evaluate management quality without meeting management in person?",
      "Why does ownership structure matter to a credit analyst?",
    ],
  },
  {
    id: "cr-3-3",
    number: "3.3",
    title: "Industry Analysis",
    concept:
      "No borrower exists in isolation — its ability to repay is shaped by the industry it operates in. Industry analysis looks at growth trends, cyclicality (does demand swing with the economy?), competitive intensity, regulatory exposure, input cost volatility, and barriers to entry. A structurally declining or highly cyclical industry raises the bar on how strong the borrower's individual fundamentals need to be.\n\nCredit analysts typically benchmark a borrower against industry peers on margins, leverage, and growth to judge whether it's a market leader with pricing power or a marginal player vulnerable to the next downturn.",
    bridge:
      "You did structural industry-level analysis at T.I.M.E when you diagnosed why Northeast India was underserved by ed-tech and coaching brands, then built a go-to-market around that gap. That's industry analysis — reading a market's structure before acting inside it — applied to competitive strategy rather than lending.",
    interviewQuestions: [
      "What factors would you analyse when assessing an industry's credit risk?",
      "How does industry cyclicality affect how you structure a loan?",
      "How would you benchmark a borrower against its industry peers?",
    ],
  },
  {
    id: "cr-3-4",
    number: "3.4",
    title: "Business Risk",
    concept:
      "Business risk is the uncertainty in a company's operating cash flows — driven by its competitive position, customer concentration, supplier dependency, cost structure, and operational execution. A company with a diversified customer base, low fixed costs, and strong market position has lower business risk than one dependent on a handful of customers or a single product line.\n\nCredit analysts separate business risk from financial risk deliberately: a company can have a strong business (durable, diversified, well-run) but weak financials (over-levered from a past acquisition), or the reverse (conservative balance sheet but a fragile, concentrated business). The credit decision has to weigh both.",
    interviewQuestions: [
      "What is business risk and how is it different from financial risk?",
      "How would customer concentration affect your view of a borrower's business risk?",
      "Can a company have low financial risk but high business risk? Give an example.",
    ],
  },
  {
    id: "cr-3-5",
    number: "3.5",
    title: "Financial Risk",
    concept:
      "Financial risk is the risk introduced by how a company is funded — its leverage, liquidity, and debt structure. Two companies with identical operating businesses can have very different financial risk if one funds itself conservatively and the other is loaded with debt. Key questions: how much debt relative to earnings (leverage), how easily can near-term obligations be met (liquidity), and how is the debt structured (fixed vs floating rate, maturity profile, covenants)?\n\nFinancial risk is usually the more quantifiable half of credit risk — it shows up directly in ratios like Debt/EBITDA and interest coverage — which is why it dominates the technical, modelling-heavy part of a credit analyst's day-to-day work.",
    interviewQuestions: [
      "What is financial risk and what metrics would you use to measure it?",
      "How would a floating-rate debt structure change your view of a borrower's financial risk?",
      "Why do credit analysts care about the maturity profile of a borrower's debt, not just the total amount?",
    ],
  },
  {
    id: "cr-3-6",
    number: "3.6",
    title: "Management Quality",
    concept:
      "Management quality assesses whether the people running the business can be trusted to execute the plan and to communicate honestly when things go wrong. Credit analysts look at track record through past cycles, capital allocation discipline (do they over-expand in good times and get caught out in bad ones?), transparency in reporting, and how they've handled prior stress.\n\nThis is one of the more qualitative parts of underwriting, and it's exactly where communication skills matter — a credit analyst who can ask the right question in a management call, read between the lines of a vague answer, and document that judgement clearly, adds real value beyond the spreadsheet.",
    bridge:
      "Assessing 'management quality' at the counterparty is functionally identical to what you did training new hires and judging which centre managers could scale operations reliably under your BDM role — you were constantly forming judgements about whether a person's stated plan matched their actual execution discipline.",
    interviewQuestions: [
      "How do you assess management quality as a credit analyst?",
      "What would be a red flag in how a management team communicates during a downturn?",
      "Why does management quality matter even when the financials look strong?",
    ],
  },
  {
    id: "cr-3-7",
    number: "3.7",
    title: "Credit Appetite",
    concept:
      "Credit appetite is the amount and type of risk a bank has decided it is willing to take — set by senior risk committees and expressed through sector limits, single-name exposure caps, minimum rating thresholds, and geography restrictions. Individual credit decisions must fit within this pre-defined appetite; a good deal that falls outside appetite still gets declined or escalated.\n\nAppetite isn't static — it flexes with the economic cycle and the bank's own risk capacity. Part of a credit analyst's job is knowing where the current appetite boundaries sit for their sector and flagging early when a request approaches them.",
    interviewQuestions: [
      "What is credit appetite and who sets it?",
      "Why might a bank decline a deal even if the borrower looks creditworthy?",
      "How does credit appetite change over an economic cycle?",
    ],
  },
  {
    id: "cr-3-8",
    number: "3.8",
    title: "Internal Rating",
    concept:
      "Banks assign every borrower an internal credit rating — a standardised score (often mapped loosely to external agency scales like AAA to D) that summarises the analyst's view of default probability. The rating drives capital charges, pricing, approval authority (higher-risk deals need more senior sign-off), and portfolio reporting.\n\nDeriving a rating combines quantitative inputs (financial ratios run through a scorecard model) with qualitative overlay (analyst judgement on management, industry, and structure) — which is why the JD explicitly asks for people who can 'synthesize quantitative and qualitative inputs into clear credit views,' not just run a model.",
    interviewQuestions: [
      "What is an internal credit rating and what does it drive inside the bank?",
      "How is an internal rating different from an external agency rating like S&P's?",
      "Why does an internal rating need qualitative judgement on top of a quantitative model?",
    ],
  },
  {
    id: "cr-3-9",
    number: "3.9",
    title: "Default",
    concept:
      "Default occurs when a borrower fails to meet its contractual obligations — commonly defined as a missed payment beyond a grace period (often 90 days), a covenant breach that isn't cured, or a formal restructuring/bankruptcy filing. Default doesn't always mean total loss — many defaulted borrowers still repay a meaningful portion of what they owe, just not on the original terms.\n\nCredit analysts distinguish 'probability of default' (will this borrower fail to pay?) from 'loss given default' (if they do fail, how much will the bank actually lose?) — the two combine to produce expected loss, the number that ultimately drives pricing and provisioning.",
    interviewQuestions: [
      "How is default typically defined in a loan agreement?",
      "Does default always mean the bank loses all its money? Why or why not?",
      "What's the difference between probability of default and loss given default?",
    ],
  },
  {
    id: "cr-3-10",
    number: "3.10",
    title: "Recovery & Expected Loss",
    concept:
      "Recovery is how much of the exposure a bank gets back after a default — through collateral liquidation, restructuring, or legal proceedings — usually expressed as a recovery rate (the inverse of loss given default). Recovery depends heavily on collateral quality, seniority in the capital structure, and how quickly the bank can act.\n\nExpected Loss (EL) is the single number that ties the whole framework together: EL = Probability of Default × Loss Given Default × Exposure at Default. It's the credit risk equivalent of an expected-value calculation — the bank prices every facility to earn enough spread to cover its EL across the portfolio, plus a margin for the risk it's taking on top of the average outcome.",
    bridge:
      "This is the same logic as an expected-value sales forecast — multiplying a lead's conversion probability by its ticket value to decide where to focus effort. Expected Loss is that exact calculation, run in reverse, to decide how much risk a loan is worth taking.",
    interviewQuestions: [
      "How do you calculate Expected Loss?",
      "What factors drive the recovery rate on a defaulted loan?",
      "Why does seniority in the capital structure matter for recovery?",
    ],
  },
];
