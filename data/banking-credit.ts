import { Topic } from "./types";

export const bankingCreditTopics: Topic[] = [
  {
    id: "bc-1-1",
    number: "1.1",
    title: "The Financial System",
    concept:
      "The financial system is the plumbing that moves money from people and institutions who have surplus cash (savers, investors) to those who need it (borrowers, businesses, governments). It has three moving parts: institutions (banks, NBFCs, insurers, mutual funds), markets (money market, bond market, equity market), and instruments (loans, bonds, shares, derivatives). Its single most important job is intermediation — turning short-term, small, safe deposits into long-term, large, riskier loans and investments.\n\nWithout this system, a small business that needs ₹5 crore for three years would have to find one person willing to lock up that exact amount for that exact period. Banks solve this by pooling thousands of small deposits and re-lending them at scale, absorbing the mismatch in size, timing, and risk in between.",
    bridge:
      "You've already run a version of this at Masai and T.I.M.E — pooling many small leads (4,000+ engaged, 400+ converted) and converting that pool into a predictable enrolment outcome. A bank does the same thing with money instead of leads: it pools capital and converts it into predictable lending outcomes.",
    interviewQuestions: [
      "What is financial intermediation and why does it matter?",
      "Why can't borrowers and savers just deal with each other directly?",
      "What are the three components of a financial system?",
    ],
  },
  {
    id: "bc-1-2",
    number: "1.2",
    title: "The Banking System & the RBI",
    concept:
      "India's banking system sits under the Reserve Bank of India (RBI), which sets the rules banks must follow: how much capital they must hold (capital adequacy), how much cash they must keep aside (CRR, SLR), and what interest rate regime prevails (repo rate). Below the RBI sit public sector banks, private banks, foreign banks, small finance banks, and NBFCs — each licensed for a different scope of activity.\n\nBanks make money on the spread between what they pay depositors and what they charge borrowers, plus fee income from services like trade finance, treasury, and advisory. Credit risk exists because that spread only works if borrowers actually repay — every loan is, at its core, a bet that the interest earned will exceed the losses from the borrowers who default.",
    bridge:
      "At T.I.M.E you managed centre-level P&L logic implicitly — revenue per cohort against cost of running seminars and staff. A bank's net interest margin is the same idea scaled to an entire loan book: income from performing loans minus losses from non-performing ones.",
    interviewQuestions: [
      "How does the RBI regulate the amount of lending banks can do?",
      "What is net interest margin and why is it central to a bank's profitability?",
      "What is the difference between a public sector bank and an NBFC?",
    ],
  },
  {
    id: "bc-1-3",
    number: "1.3",
    title: "Commercial Banking & Corporate Banking",
    concept:
      "Commercial banking serves individuals and small businesses — savings accounts, retail loans, credit cards. Corporate banking serves large companies — working capital lines, term loans, trade finance, cash management — and is usually organised around relationship managers who own the client and coordinate specialist product teams (treasury, DCM, trade finance) behind the scenes.\n\nThe corporate banker's job is commercial: understand what the client needs, structure a solution, and keep the relationship healthy over years. Credit risk's job is to make sure that solution doesn't expose the bank to a loss the client can't repay. The two functions are in constant, healthy tension — one grows the business, the other protects the balance sheet.",
    bridge:
      "This relationship-manager-plus-specialist model is exactly the structure you ran at T.I.M.E's Silchar centre — you (relationship owner) coordinated corporate seminars, campus outreach, and enrolment counsellors (specialists) around a single client relationship: the student and their family.",
    interviewQuestions: [
      "What is the difference between commercial banking and corporate banking?",
      "Who owns the client relationship in corporate banking, and who owns the risk decision?",
      "Why do banks separate the 'relationship' function from the 'risk' function?",
    ],
  },
  {
    id: "bc-1-4",
    number: "1.4",
    title: "Investment Banking",
    concept:
      "Investment banks help companies and governments raise capital (equity and debt issuance), advise on mergers and acquisitions, and make markets in securities. Unlike commercial banks, they typically don't hold large loan books funded by deposits — they earn advisory and underwriting fees, and take market risk on trading books.\n\nWithin J.P. Morgan's Corporate & Investment Bank (CIB), Wholesale Credit Risk sits alongside — not inside — the investment banking coverage teams. When a client wants a bridge loan ahead of a bond issuance, or a revolving credit facility alongside an M&A deal, Credit Risk is the function that decides whether the bank can extend that credit and on what terms.",
    interviewQuestions: [
      "How does an investment bank make money if it isn't taking deposits?",
      "Where does Credit Risk sit relative to the deal teams in CIB?",
      "Give an example of a credit product that supports an M&A transaction.",
    ],
  },
  {
    id: "bc-1-5",
    number: "1.5",
    title: "Private Banking",
    concept:
      "Private banking serves high-net-worth (HNI) and ultra-high-net-worth (UHNI) individuals and families — not companies. Instead of lending against a company's cash flows, private banks lend against a client's personal balance sheet: securities portfolios, real estate, private business interests, and other investable assets.\n\nThe commercial logic is different from wholesale lending too. A private bank client isn't usually borrowing to fund working capital — they're borrowing against liquid or semi-liquid wealth to avoid selling assets (and triggering tax or losing upside), to bridge a large purchase, or to fund a business venture without disturbing an investment portfolio.",
    bridge:
      "Private Bank Credit Risk is fundamentally a client-relationship business — the JD explicitly asks for people who can 'engage stakeholders across geographies' and 'negotiate loan structure and terms.' That is your strongest natural fit: you've spent two years building trust with individual clients (students and parents) before ever discussing product.",
    interviewQuestions: [
      "How is lending to a private banking client different from lending to a company?",
      "Why would a wealthy individual borrow instead of simply selling an asset?",
      "What kind of collateral does a private bank typically lend against?",
    ],
  },
  {
    id: "bc-1-6",
    number: "1.6",
    title: "Credit Markets & Capital Markets",
    concept:
      "Capital markets are where companies and governments raise long-term funding by issuing securities — equity (shares) or debt (bonds) — directly to investors, without a bank sitting on the loan itself. Credit markets are the subset dealing specifically in debt: bonds, loans, and credit derivatives, and the pricing of credit risk across borrowers of different quality.\n\nCredit spreads — the extra yield investors demand over a risk-free government bond — are the market's real-time verdict on a borrower's creditworthiness. When a company's credit spread widens, the market is saying: 'we think this borrower is riskier than we thought yesterday.' Credit risk analysts watch these signals the same way a salesperson watches conversion rates — as a leading indicator of a shift they need to investigate.",
    interviewQuestions: [
      "What is a credit spread and what does it tell you?",
      "What's the difference between the capital markets and the credit markets?",
      "If a borrower's bond spread widens sharply, what would you want to investigate?",
    ],
  },
  {
    id: "bc-2-1",
    number: "2.1",
    title: "Why People Borrow",
    concept:
      "Borrowers take on debt for one of a few reasons: to bridge a timing gap (revenue comes in later than expenses go out — working capital), to fund growth faster than retained profits allow (capex, expansion), to acquire something large relative to their cash on hand (a company, a property, a stock position), or to optimise their capital structure (debt is often cheaper than equity because interest is tax-deductible and lenders don't dilute ownership).\n\nUnderstanding *why* a borrower needs money is the first diagnostic question a credit analyst asks — because the reason for borrowing should match the type of facility. A company borrowing for permanent working capital growth should get a different structure than one borrowing to bridge a one-off receivable delay.",
    bridge:
      "You've effectively diagnosed 'why' before prescribing a solution thousands of times — profiling lead personas at Masai to recommend the right course, rather than pushing a generic pitch. Credit underwriting starts with the same discipline: understand the need before you structure the answer.",
    interviewQuestions: [
      "Why do companies borrow instead of just using their own cash?",
      "Why might a profitable company still need debt?",
      "How does the reason for borrowing affect what type of loan is appropriate?",
    ],
  },
  {
    id: "bc-2-2",
    number: "2.2",
    title: "Why Banks Lend",
    concept:
      "Banks lend because interest income is their core business — but only if the expected return compensates for the expected risk. A bank prices every loan so that, across its whole portfolio, the interest collected from performing borrowers covers the losses from the ones who default, plus the cost of funds, plus a margin. This is why credit risk isn't a 'no' function — it's the function that makes sure the 'yes' is priced and structured correctly.\n\nBanks also lend to deepen relationships — a credit facility is often the anchor product that brings in transaction banking, trade finance, treasury, and advisory fees. This is exactly why Wholesale Credit Risk sits so close to the deal teams: the credit decision often unlocks a much larger, more profitable relationship.",
    interviewQuestions: [
      "Why would a bank ever lend to a risky borrower?",
      "How does a bank make sure lending is profitable across its whole portfolio, not just one loan?",
      "Why might a bank price a loan below what the standalone risk would suggest?",
    ],
  },
  {
    id: "bc-2-3",
    number: "2.3",
    title: "What Is Credit",
    concept:
      "Credit is trust extended over time, with money as the mechanism. When a bank extends credit, it is making a forward-looking judgement: this borrower will be able and willing to repay, on these terms, even though the future is uncertain. Every credit product — a loan, a bond, a credit card, a guarantee — is a variation on this same promise.\n\nCredit has two dimensions that must both hold: capacity (can the borrower generate enough cash to repay) and willingness (will they choose to repay, given other calls on that cash). A borrower can have plenty of capacity and still default because of poor willingness (fraud, mismanagement, changed priorities) — which is why credit analysis is never purely a financial-statement exercise.",
    bridge:
      "This 'capacity and willingness' framework maps directly onto how you qualified leads in sales — could this prospect afford the course (capacity), and were they actually motivated to enrol and stay engaged (willingness)? Judging both dimensions, not just one, is exactly the skill credit underwriting asks for.",
    interviewQuestions: [
      "What are the two core dimensions of credit risk?",
      "Can a financially strong borrower still default? How?",
      "How would you assess a borrower's 'willingness' to repay, not just their ability?",
    ],
  },
  {
    id: "bc-2-4",
    number: "2.4",
    title: "Types of Borrowers & Types of Loans",
    concept:
      "Borrowers range from sovereigns and large corporates to mid-market companies, small businesses, and individuals — each with different information availability, negotiating power, and risk profile. Loans are structured to match: revolving credit facilities for working capital, term loans for capex, bridge loans for short-term gaps ahead of a permanent financing, and asset-based or securities-backed loans where the loan is sized off a specific collateral pool rather than the whole balance sheet.\n\nThe distinction that matters most for your two target roles: Wholesale Credit Risk lends against a company's operating cash flows and balance sheet strength. Private Bank Credit Risk lends against a specific pool of personal or family assets — securities, real estate, or business interests — even when the borrower's income statement looks nothing like a company's.",
    interviewQuestions: [
      "What's the difference between a revolving credit facility and a term loan?",
      "What is a bridge loan, and why would a company need one?",
      "How does lending to a company differ structurally from lending to an individual?",
    ],
  },
  {
    id: "bc-2-5",
    number: "2.5",
    title: "The Credit Lifecycle",
    concept:
      "Every credit exposure moves through the same stages: origination (a banker or lender identifies a client need), underwriting (the credit team analyses the request and recommends terms), approval (a credit committee or delegated authority signs off), documentation (legal terms are drafted and executed), disbursement, monitoring (ongoing tracking of the borrower's health), and eventually renewal, repayment, or — if things go wrong — restructuring, watchlist, and recovery.\n\nMost of the JD responsibilities you'll be evaluated on map onto a single stage of this lifecycle: 'conduct due diligence' is underwriting, 'track client and industry developments' is monitoring, 'present recommendations on internal ratings' is the analytical output that feeds approval. Thinking in lifecycle terms lets you place any interview question about 'what does a credit analyst do' into the right stage instantly.",
    interviewQuestions: [
      "Walk me through the credit lifecycle from origination to repayment.",
      "At what stage does a credit analyst spend most of their time day-to-day?",
      "What happens when a borrower's health deteriorates mid-lifecycle?",
    ],
  },
  {
    id: "bc-2-6",
    number: "2.6",
    title: "Credit Risk & Risk Mitigation",
    concept:
      "Credit risk is the possibility that a borrower fails to meet its obligations — in full or on time. Banks don't eliminate this risk; they manage it, using a toolkit: collateral (an asset the bank can claim if the borrower defaults), covenants (contractual promises that trigger early warning or default if breached), guarantees (a third party promises to pay if the borrower doesn't), diversification (not concentrating exposure in one borrower, sector, or geography), and pricing (charging more for riskier borrowers so the return compensates for expected losses).\n\nNo single mitigant is perfect — collateral can lose value, covenants can be waived, guarantors can also fail — which is why credit risk professionals layer multiple mitigants and continuously re-test whether they still hold.",
    interviewQuestions: [
      "Name four ways a bank mitigates credit risk on a loan.",
      "Why isn't collateral alone a sufficient risk mitigant?",
      "What's the difference between a covenant and a guarantee?",
    ],
  },
];
