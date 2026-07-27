import { Topic } from "./types";

export const marketsTopics: Topic[] = [
  {
    id: "mk-7-1",
    number: "7.1",
    title: "Bonds",
    concept:
      "A bond is a loan in tradeable form — the issuer (a company or government) borrows a fixed sum and promises periodic interest (the coupon) plus repayment of principal at maturity. Bond prices move inversely to interest rates: when rates rise, existing bonds with lower fixed coupons become less attractive, so their price falls to compensate (and yield rises to match).\n\nFor a credit analyst, the part that matters most is credit spread — the extra yield a corporate bond offers over a government bond of the same maturity, which compensates investors for default risk. Spread movements are a real-time market signal of how the market's view of a borrower's credit quality is shifting.",
    interviewQuestions: [
      "Why do bond prices fall when interest rates rise?",
      "What is a credit spread and what does a widening spread signal?",
      "What's the difference between a bond's coupon and its yield?",
    ],
  },
  {
    id: "mk-7-2",
    number: "7.2",
    title: "Equities",
    concept:
      "Equities represent ownership — shareholders have a residual claim on a company's earnings and assets, after all debt holders are paid. This is why equity is riskier than debt (no fixed promise, last in line if things go wrong) but also why equity holders capture unlimited upside, while lenders only ever get their principal and interest back, no more.\n\nA credit analyst cares about equity mainly as a cushion: how much equity value stands between the company's assets and its debt obligations, and (for private bank lending) how much of a client's collateral value is equity-market-linked and therefore exposed to market volatility.",
    interviewQuestions: [
      "Why is equity riskier than debt from an investor's perspective?",
      "How does a company's equity cushion matter to a lender, even though lenders don't hold equity?",
      "Why might a credit analyst care about equity market volatility even when analysing a debt instrument?",
    ],
  },
  {
    id: "mk-7-3",
    number: "7.3",
    title: "Interest Rates & Inflation",
    concept:
      "Interest rates are the price of money — the return a lender demands for giving up the use of their capital for a period of time, adjusted for expected inflation and risk. Inflation erodes the real value of a fixed future payment, so lenders demand higher nominal rates when inflation expectations rise, to preserve their real return.\n\nFor credit analysts, rising rates matter in two ways: they increase borrowers' debt service costs directly (floating-rate debt gets more expensive to service), and they typically slow economic activity generally, which can hurt weaker borrowers' revenues at the same time their interest costs are climbing — a double squeeze.",
    interviewQuestions: [
      "How does inflation affect the interest rate a lender demands?",
      "Why does a rate hike hurt borrowers on two fronts simultaneously?",
      "How would rising rates change your view of a highly leveraged, floating-rate borrower?",
    ],
  },
  {
    id: "mk-7-4",
    number: "7.4",
    title: "RBI & the Fed",
    concept:
      "The Reserve Bank of India and the US Federal Reserve are central banks that set benchmark interest rates (the repo rate and the Fed funds rate respectively) to manage inflation and growth. When they raise rates, borrowing becomes more expensive across the whole economy; when they cut rates, borrowing becomes cheaper and credit tends to flow more freely.\n\nBoth institutions also influence credit conditions indirectly — through bank capital and liquidity requirements, and through the general risk appetite their policy stance signals to markets. A credit analyst tracking 'current affairs' for interview purposes should be able to explain, in plain terms, what the RBI's or the Fed's most recent policy move was and why it matters to a lender.",
    interviewQuestions: [
      "What tools does a central bank use to influence credit conditions?",
      "How does an RBI rate hike flow through to a corporate borrower's cost of debt?",
      "What's happening with RBI or Fed policy right now, and why does it matter to a credit analyst?",
    ],
  },
  {
    id: "mk-7-5",
    number: "7.5",
    title: "The Yield Curve",
    concept:
      "The yield curve plots interest rates across different maturities — normally upward sloping (longer-term debt pays more, to compensate for locking up money for longer and taking on more uncertainty). An inverted yield curve, where short-term rates exceed long-term rates, has historically been a leading signal of a coming economic slowdown, because it implies markets expect rates (and growth) to fall in the future.\n\nCredit analysts watch the yield curve as a macro backdrop indicator — a flattening or inverting curve is often an early cue to tighten credit standards or stress-test portfolios more conservatively ahead of a potential downturn.",
    interviewQuestions: [
      "What does a normal, upward-sloping yield curve tell you?",
      "Why is an inverted yield curve considered a recession signal?",
      "How might a credit analyst change their approach to underwriting if the yield curve inverts?",
    ],
  },
  {
    id: "mk-8-1",
    number: "8.1",
    title: "Excel — Financial Statement Analysis & Ratio Models",
    concept:
      "The core Excel skill for a credit analyst is building a clean, linked financial statement analysis: pulling multi-year income statement, balance sheet, and cash flow data into a single model, then calculating the standard ratio set (leverage, coverage, liquidity, margins) with formulas that update automatically as new data comes in, rather than hard-coded numbers.\n\nInterviewers (and real analysts) care about discipline as much as complexity: consistent formatting, clear labels, formulas that trace correctly, and a model that a colleague could open cold and understand in five minutes — not a black box only the builder can interpret.",
    interviewQuestions: [
      "How would you structure a ratio analysis tab so it updates automatically each quarter?",
      "What Excel habits make a financial model easy for someone else to review?",
      "Walk me through how you'd calculate Debt/EBITDA and interest coverage in Excel from raw financials.",
    ],
  },
  {
    id: "mk-8-2",
    number: "8.2",
    title: "Excel — Loan Schedules & Cash Flow Models",
    concept:
      "A loan amortisation schedule breaks down each payment into principal and interest components over the life of a facility, letting an analyst see the outstanding balance at any point in time — essential for structuring, covenant testing, and stress scenarios. A cash flow model projects a borrower's future free cash flow under different assumptions (revenue growth, margin, capex) to test whether it will cover the loan schedule comfortably, tightly, or not at all.\n\nBuilding these correctly requires being precise about timing (is interest paid monthly, quarterly, on a floating rate that resets?) — small structural errors here compound into materially wrong coverage ratios.",
    interviewQuestions: [
      "What does a loan amortisation schedule need to capture beyond just the payment amount?",
      "How would you build a downside cash flow scenario in Excel and link it to covenant testing?",
      "Why does the timing convention (monthly vs quarterly, fixed vs floating) matter so much in a loan schedule?",
    ],
  },
  {
    id: "mk-8-3",
    number: "8.3",
    title: "Excel — Pivot Tables & Credit Dashboards",
    concept:
      "At the portfolio level, credit teams use pivot tables to slice large datasets of exposures — by sector, geography, rating, or maturity — to spot concentrations and trends quickly. Credit dashboards (often built in Excel, sometimes in BI tools like Tableau or Power BI, which the PB JD explicitly flags as a plus) visualise this same data for senior stakeholders who need a fast read on portfolio health without digging through raw data.\n\nBoth JDs reference comfort with 'large datasets and business intelligence outputs' and 'analytical tools to organize information, identify trends and strengthen credit analysis' — this is a skill area where prior exposure (even from a non-finance context) to structuring and summarising large datasets is directly transferable.",
    bridge:
      "You've already built the underlying instinct here — tracking 4,000+ leads and multiple cohorts meant regularly summarising large, messy datasets into a clear view of what mattered. Pivot tables and dashboards are the formal tool for exactly that instinct.",
    interviewQuestions: [
      "How would you use a pivot table to identify sector concentration across a large loan portfolio?",
      "What makes a credit dashboard useful to a senior stakeholder who doesn't have time to read raw data?",
      "What analytical tools beyond Excel have you been exposed to, and how would you apply them to credit monitoring?",
    ],
  },
];
