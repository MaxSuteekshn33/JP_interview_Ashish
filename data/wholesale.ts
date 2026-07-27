import { Topic } from "./types";

export const wholesaleTopics: Topic[] = [
  {
    id: "wcr-5-1",
    number: "5.1",
    title: "Industry Analysis",
    concept:
      "Wholesale Credit Risk (WCR) at J.P. Morgan covers business partners across Global Corporate Bank, Debt Capital Markets, M&A, Markets, Treasury Services, and Trade Finance — a broad sector and client base. The JD's first responsibility is to 'develop a strong working knowledge of allocated sectors and track sector/client developments on an on-going basis.' In practice this means owning a handful of industries (say, cement, pharma, auto components) and becoming the analyst who knows their demand drivers, cost structures, regulatory exposure, and key players cold.\n\nBusiness example: a steel producer's creditworthiness moves with global steel prices, Chinese export dumping, and domestic infrastructure spend — none of which show up in last quarter's balance sheet, but all of which the analyst needs to be tracking in real time. JPM example: WCR analysts maintain sector primers and attend quarterly sector deep-dives so that when a new credit request lands on their desk, they aren't starting industry research from zero.",
    bridge:
      "You already own a 'sector' in this sense — you built structural knowledge of the Northeast India education market (which cities, which competitors, which seasonal admission cycles) deeply enough to scale a centre and train 20,000+ students under a state programme. WCR asks for the same sustained, proactive sector ownership, just for a different vertical.",
    interviewQuestions: [
      "How would you build sector knowledge for an industry you've never covered before?",
      "Why does a credit analyst need to track sector developments continuously, not just at renewal time?",
      "Give an example of a macro or sector trend that could change your view of a borrower without any change in their own financials.",
    ],
  },
  {
    id: "wcr-5-2",
    number: "5.2",
    title: "Company Analysis",
    concept:
      "Company analysis takes the sector lens and applies it to one specific borrower: its competitive position within the industry, its ownership and management, its historical financial trajectory, and its strategic direction. The goal is to answer, specifically, why this company will or won't be a reliable borrower relative to its peers in the same sector.\n\nBusiness example: two cement companies in the same state face the same input costs and demand cycle, but one has long-term contracts with government infrastructure projects (stable, contracted revenue) while the other sells purely on the spot market (volatile pricing) — company analysis is what surfaces that difference and translates it into a different credit view for each.",
    interviewQuestions: [
      "What's the difference between industry analysis and company analysis, and how do they combine?",
      "How would you assess a company's competitive position within its sector?",
      "What company-specific factors would make you more cautious than the sector average suggests?",
    ],
  },
  {
    id: "wcr-5-3",
    number: "5.3",
    title: "Financial Modelling for Credit",
    concept:
      "Credit financial models are different from equity valuation models — the goal isn't to estimate a share price, it's to project whether cash flow will cover debt service across a range of scenarios (base case, downside, stress case). A typical credit model builds a 3-statement projection, calculates leverage and coverage ratios under each scenario, and tests covenant headroom.\n\nJPM example: the WCR JD explicitly lists 'building and reviewing financial models' as a core Summer Analyst task — this is hands-on Excel work, not abstract theory, and interviewers will probe whether you understand what drives each line, not just whether you can build a model mechanically.",
    interviewQuestions: [
      "What's different about a credit model compared to an equity valuation model?",
      "How would you build a downside scenario into a credit model?",
      "What ratios would you output from a credit model, and what would you do with them?",
    ],
  },
  {
    id: "wcr-5-4",
    number: "5.4",
    title: "The Credit Memo",
    concept:
      "The credit memo is the single document that captures the entire underwriting judgement — borrower background, industry context, financial analysis, proposed structure, key risks and mitigants, and a clear recommendation on rating, appetite, and approval. It's written for a credit committee that may know nothing about this specific borrower going in, and it has to be clear enough that someone senior can make a fast, confident decision from it.\n\nThe skill being tested isn't just analytical — it's the ability to write persuasively and precisely under uncertainty, weighing conflicting signals into one coherent recommendation. This is exactly the kind of structured, high-stakes written communication the JD is looking for when it asks for someone who can 'present clear recommendations... supported by robust quantitative and qualitative analysis.'",
    bridge:
      "Every enrolment recommendation you made to a hesitant parent was a compressed version of this — synthesising a lead's financial situation, motivation, and fit into a clear, confident recommendation they could act on. A credit memo is the same discipline, formalised and written down for a committee instead of spoken to one family.",
    interviewQuestions: [
      "What are the essential sections of a credit memo?",
      "How would you write a recommendation when the quantitative and qualitative signals conflict?",
      "Why does the credit memo need to be understandable to someone unfamiliar with the specific borrower?",
    ],
  },
  {
    id: "wcr-5-5",
    number: "5.5",
    title: "Due Diligence",
    concept:
      "Due diligence is the fact-finding process behind the memo: reviewing audited financials, checking for litigation or regulatory issues, verifying collateral ownership and valuation, cross-checking management's story against independent data (rating agency reports, industry data, news), and — where possible — speaking directly with management. The JD calls this 'in-depth due diligence and risk assessments, including business, industry, and financial analysis and modelling.'\n\nGood due diligence isn't just collecting documents — it's knowing which claims need independent verification and which follow-up questions expose gaps in a borrower's story before the bank commits capital.",
    interviewQuestions: [
      "What does due diligence involve beyond reading the financial statements?",
      "How would you verify a claim made by management that you couldn't independently confirm?",
      "What red flags during due diligence would make you escalate before proceeding?",
    ],
  },
  {
    id: "wcr-5-6",
    number: "5.6",
    title: "Transaction Structure",
    concept:
      "Structuring is deciding the specific terms of the facility: type (term loan, revolver, guarantee), tenor, pricing, seniority, covenants, and collateral package — calibrated to the borrower's risk profile and the purpose of the loan. The same borrower might get a clean, lightly-covenanted facility if it's investment-grade and the purpose is routine working capital, or a heavily structured, closely-monitored facility if it's funding something riskier like a leveraged acquisition.\n\nStructuring is where credit risk analysts add negotiating value — proposing terms that make a marginal deal acceptable (tighter covenants, more collateral, a shorter tenor) rather than simply approving or declining outright.",
    interviewQuestions: [
      "What levers can you pull to make a risky deal acceptable through structuring?",
      "How would tenor and pricing change for a riskier vs a safer borrower?",
      "Why might a bank prefer more covenants over more collateral, or vice versa?",
    ],
  },
  {
    id: "wcr-5-7",
    number: "5.7",
    title: "The Approval Process",
    concept:
      "Once the memo and structure are finalised, the deal goes through an approval process calibrated to its size and risk: smaller, lower-risk deals may be approved under delegated authority by a senior credit officer; larger or higher-risk deals go to a credit committee where the analyst (or their manager) presents the recommendation and answers challenge questions live.\n\nThe JD's emphasis on working 'closely with Corporate Banking, Investment Banking, Debt Capital Markets, M&A, Markets, Treasury Services, Credit Executives, and other internal stakeholders' reflects how much of this process is about coordinating and defending a view across multiple internal parties who each have their own priorities.",
    bridge:
      "Presenting and defending a recommendation to internal stakeholders is a skill you've already built — training new hires and pitching course value to sceptical audiences, live, under scrutiny, is the same muscle as defending a credit view in front of a committee that will push back.",
    interviewQuestions: [
      "What determines whether a deal needs full credit committee approval versus delegated authority?",
      "How would you handle a committee member who challenges your recommendation?",
      "Why does the approval process involve so many internal stakeholders beyond the credit team?",
    ],
  },
  {
    id: "wcr-5-8",
    number: "5.8",
    title: "Ongoing Monitoring",
    concept:
      "Approval isn't the end — the JD is explicit that summer analysts 'continuously track and monitor client, industry, and credit-related developments, updating senior executives on key changes and emerging risks.' Monitoring means re-running the credit model against actual quarterly results, watching covenant compliance, tracking news and rating agency actions, and flagging deterioration early rather than waiting for the annual review.\n\nThis is arguably the highest-volume, most day-to-day part of the WCR analyst role — and it rewards exactly the kind of consistent, disciplined follow-up habit that comes from managing a large, ongoing pipeline rather than a one-off pitch.",
    bridge:
      "Continuous monitoring is precisely what you did managing 4,000+ engaged leads across a 10-minute average call cycle — you didn't just pitch once and move on, you tracked each lead's status and re-engaged before it went cold. Portfolio monitoring is that same discipline applied to borrowers instead of leads.",
    interviewQuestions: [
      "What would trigger you to review a credit outside the normal annual cycle?",
      "How do you monitor a large portfolio of borrowers efficiently without missing early warning signs?",
      "What's the difference between routine monitoring and an escalation?",
    ],
  },
  {
    id: "wcr-5-9",
    number: "5.9",
    title: "Portfolio Review",
    concept:
      "Beyond individual borrowers, credit teams periodically step back and review the whole portfolio: concentration by sector, geography, and single name; ratings migration trends (are more borrowers moving down than up?); and overall exposure against credit appetite limits. Portfolio review catches risks that are invisible at the single-borrower level — like an entire sector quietly building up excess exposure across many small, individually-fine deals.\n\nThis portfolio lens is why the JD asks for people who can 'collaborate with teams globally to innovate new processes, approaches, models and products' — portfolio-level insight often drives changes to how the bank underwrites an entire sector going forward, not just one deal.",
    interviewQuestions: [
      "What is a portfolio review looking for that individual credit reviews might miss?",
      "How would you identify emerging concentration risk across a portfolio?",
      "Why might a bank tighten appetite for an entire sector based on portfolio-level trends?",
    ],
  },
  {
    id: "wcr-5-10",
    number: "5.10",
    title: "Watchlist Management",
    concept:
      "When a borrower shows signs of deterioration — a covenant breach, a ratings downgrade, a sharp drop in earnings — it moves onto a watchlist for heightened monitoring: more frequent reviews, tighter reporting requirements, and closer engagement with the client and internal stakeholders. Watchlist status is a formal escalation, not a punishment — it's designed to give the bank maximum time to react before a full default.\n\nGood watchlist management often prevents a loss entirely: early engagement can lead to a covenant waiver with tightened terms, a partial paydown, or additional collateral — all of which are far better outcomes than waiting until the borrower is already in default.",
    interviewQuestions: [
      "What typically triggers a borrower being placed on a watchlist?",
      "What changes about how a bank manages a watchlisted credit versus a healthy one?",
      "How can early watchlist action prevent an eventual default?",
    ],
  },
  {
    id: "wcr-5-11",
    number: "5.11",
    title: "Exit",
    concept:
      "Every credit exposure eventually ends — through scheduled repayment, refinancing, early prepayment, sale of the loan, or (in a stressed case) restructuring or recovery through collateral enforcement. Even a 'clean' exit is monitored: the credit team confirms the exposure is fully repaid and released before closing the file. A stressed exit involves negotiating the best achievable recovery — sometimes accepting a partial loss now to avoid a larger loss later.\n\nUnderstanding exit paths matters even for a healthy credit, because the exit strategy is part of what an analyst assesses upfront: does this borrower have a credible path to repaying or refinancing this facility when it matures?",
    interviewQuestions: [
      "What are the different ways a credit exposure can be 'exited'?",
      "Why would a lender assess exit strategy even for a currently healthy borrower?",
      "In a stressed exit, how does a bank decide between restructuring and enforcing collateral?",
    ],
  },
];
