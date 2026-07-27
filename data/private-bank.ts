import { Topic } from "./types";

export const privateBankTopics: Topic[] = [
  {
    id: "pb-6-1",
    number: "6.1",
    title: "Who Are HNIs, UHNIs & Family Offices",
    concept:
      "High-Net-Worth Individuals (HNIs) typically hold investable assets above roughly $1 million; Ultra-High-Net-Worth Individuals (UHNIs) hold significantly more, often $30 million+, and usually have complex, multi-generational wealth spanning operating businesses, real estate, and diversified portfolios. Family offices are dedicated organisations — sometimes just a few people, sometimes large teams — set up to manage a single wealthy family's investments, tax planning, succession, and lending needs.\n\nThe JD notes PB serves 'some of the firm's most sophisticated clients' — this sophistication cuts both ways: clients understand markets and leverage well (they're often demanding, informed counterparties), but their wealth structures (trusts, holding companies, multiple jurisdictions) also make credit analysis more complex than a simple personal loan.",
    interviewQuestions: [
      "What distinguishes a UHNI client from a standard HNI client?",
      "Why does a family office need dedicated credit and investment infrastructure?",
      "How does client sophistication change the way a bank approaches a lending conversation?",
    ],
  },
  {
    id: "pb-6-2",
    number: "6.2",
    title: "The Private Bank Lending Model",
    concept:
      "Private Bank Credit Risk (PB Credit Risk), part of J.P. Morgan's Asset & Wealth Management division, evaluates, approves, and monitors credit exposures from PB's lending and financing activities. Unlike wholesale lending, where the borrower is a company with audited financials and predictable operating cash flow, PB lending is secured primarily against a client's personal wealth — marketable securities, real estate, private fund interests, and other sophisticated asset classes.\n\nThe commercial rationale for the client is usually to access liquidity without disturbing their investment strategy: rather than selling appreciated securities (triggering capital gains tax) or a piece of real estate (illiquid, slow), the client borrows against those assets while keeping them invested.",
    bridge:
      "This is a relationship-and-judgement-led business layered on top of technical rigor — exactly matching the JD's ask for people who can 'combine financial analysis, commercial judgement, problem-solving and portfolio risk insight.' Your two years of reading what a client actually needs before proposing a solution is direct preparation for this client-first lending model.",
    interviewQuestions: [
      "Why would a wealthy client borrow rather than simply sell an asset to raise cash?",
      "How is PB Credit Risk different in mandate from Wholesale Credit Risk?",
      "What makes a private banking client's credit profile more complex than a standard retail borrower's?",
    ],
  },
  {
    id: "pb-6-3",
    number: "6.3",
    title: "Collateral in Private Bank Lending",
    concept:
      "PB loans are almost always secured, and the quality of the collateral drives everything — how much can be lent (the Loan-to-Value ratio), what happens if markets move against the client, and how quickly the bank can act if it needs to. Good collateral is liquid, transparent in value, and not overly concentrated in a single name or asset. The credit team's job is to translate collateral quality into an appropriate LTV and margin-call framework.\n\nCollateral valuation isn't static — daily or periodic mark-to-market monitoring is standard, especially for securities-backed facilities, because collateral value can move materially in a single trading day.",
    interviewQuestions: [
      "What makes a piece of collateral 'good' from a private bank's perspective?",
      "How does Loan-to-Value work, and why does it vary by collateral type?",
      "Why does collateral in PB lending need to be monitored more frequently than in a typical corporate loan?",
    ],
  },
  {
    id: "pb-6-4",
    number: "6.4",
    title: "Securities-Backed Lending (SBL)",
    concept:
      "Securities-Backed Lending is a facility where a client borrows against a portfolio of stocks, bonds, or funds, without needing to sell them. The bank sets an LTV based on the portfolio's diversification, liquidity, and volatility — a diversified basket of blue-chip equities supports a higher LTV than a concentrated, volatile, or illiquid portfolio. If the portfolio's value drops below a maintenance threshold, the client faces a margin call: post more collateral or repay part of the loan.\n\nSBL is one of the most common PB lending products precisely because it lets clients access liquidity almost instantly against assets they already hold, with minimal friction compared to a traditional loan application.",
    interviewQuestions: [
      "How does Securities-Backed Lending work end to end?",
      "What happens when a client's pledged portfolio drops in value below the maintenance LTV?",
      "Why would a diversified portfolio support a higher LTV than a concentrated one?",
    ],
  },
  {
    id: "pb-6-5",
    number: "6.5",
    title: "Real Estate Lending",
    concept:
      "Real estate lending in the private bank context finances residential or commercial properties for UHNI clients — a primary residence, a vacation property, or an investment property. Unlike securities, real estate is illiquid and slow to value and sell, so the credit analysis leans more heavily on independent appraisals, loan-to-value discipline, and the client's broader liquidity (can they service the loan from other income or assets, not just the property itself).\n\nCross-border real estate lending — financing a property in one country for a client based in another — adds legal, tax, and enforceability complexity on top of the standard valuation and LTV work.",
    interviewQuestions: [
      "How does real estate collateral differ from securities collateral in a credit assessment?",
      "What complicates a cross-border real estate lending transaction?",
      "Why might a bank want to see a client's broader liquidity, not just the property's value, before approving a real estate loan?",
    ],
  },
  {
    id: "pb-6-6",
    number: "6.6",
    title: "Alternative Investments as Collateral",
    concept:
      "Alternative investments — private equity fund interests, hedge fund stakes, venture capital commitments — are harder to use as collateral than public securities because they're illiquid, infrequently priced (often just quarterly NAV updates), and subject to transfer restrictions. Lending against them requires deep due diligence on the underlying fund, its redemption terms, and realistic recovery timelines if the bank ever needed to enforce.\n\nBecause valuation is infrequent and less transparent, banks typically apply much lower LTVs to alternative investment collateral than to listed securities, and build in wider margin-call buffers to compensate for the valuation lag.",
    interviewQuestions: [
      "Why is a private equity fund interest harder to lend against than a public stock portfolio?",
      "How would infrequent NAV pricing affect how a bank monitors this type of collateral?",
      "What would you want to understand about a fund's redemption terms before accepting it as collateral?",
    ],
  },
  {
    id: "pb-6-7",
    number: "6.7",
    title: "Concentrated Stock Lending",
    concept:
      "Concentrated stock positions arise when a client's wealth is heavily weighted in a single stock — often from a founder's equity stake, an executive's vested shares, or an inherited holding. Lending against a concentrated position is riskier than against a diversified portfolio because a single company's bad news can crater the collateral value all at once, with the client possibly restricted (by insider trading rules or lock-ups) from selling to reduce risk even if they wanted to.\n\nBanks manage this with lower LTVs, tighter margin-call triggers, and sometimes contractual restrictions requiring the client to diversify or hedge as a condition of the loan.",
    interviewQuestions: [
      "Why is lending against a single concentrated stock riskier than against a diversified portfolio?",
      "What extra restrictions might a client face if their collateral is a concentrated position in their own company's stock?",
      "How would you structure a facility differently for concentrated stock collateral versus a diversified portfolio?",
    ],
  },
  {
    id: "pb-6-8",
    number: "6.8",
    title: "Portfolio Monitoring & Analytics",
    concept:
      "The JD calls for 'portfolio-level risk analysis to identify emerging concentrations, industry trends, market movements and deteriorating credit conditions.' In PB, this means aggregating exposure across many individual client facilities to spot patterns invisible at the single-loan level — for instance, many clients across the book pledging shares of the same volatile stock, creating a hidden correlated risk across otherwise unrelated loans.\n\nModern PB portfolio monitoring increasingly uses dashboards and analytical tools to flag these concentrations automatically, which is exactly why the JD lists comfort with 'large datasets and business intelligence outputs' as a desired skill.",
    bridge:
      "You've run portfolio-level monitoring before, just over a lead pipeline instead of a loan book — tracking conversion rates across cohorts to spot which segments were underperforming before the batch closed. The instinct to look at the aggregate, not just one deal, transfers directly.",
    interviewQuestions: [
      "What is portfolio-level monitoring trying to catch that single-loan monitoring might miss?",
      "Give an example of a hidden concentration risk that could exist across many unrelated PB loans.",
      "Why are dashboards and BI tools increasingly important for PB portfolio monitoring?",
    ],
  },
  {
    id: "pb-6-9",
    number: "6.9",
    title: "Stress Testing",
    concept:
      "Stress testing asks: if markets fell sharply, or a specific stock crashed, or interest rates spiked, would this loan (or the whole portfolio) still hold up? The JD asks analysts to 'perform scenario analysis and stress testing under adverse market, macroeconomic and borrower-specific conditions.' For SBL, this might mean modelling a 30% market drawdown and checking how many client accounts would breach their maintenance LTV simultaneously.\n\nStress testing matters more in PB than it might first appear because market-linked collateral can deteriorate very quickly — unlike a company's slow-moving fundamentals, a stock portfolio can lose a third of its value in days, and the bank needs to know in advance how it would respond.",
    interviewQuestions: [
      "What is stress testing trying to answer that normal monitoring doesn't?",
      "How would you design a stress test for a book of securities-backed loans?",
      "Why does collateral volatility make stress testing especially important in private banking?",
    ],
  },
  {
    id: "pb-6-10",
    number: "6.10",
    title: "Client Structures & Cross-Border Lending",
    concept:
      "UHNI wealth is rarely held in a simple personal name — trusts, holding companies, foundations, and multi-jurisdiction entities are common, each with different legal ownership, tax treatment, and enforceability implications for a lender. The JD explicitly calls for the ability to 'understand and articulate geopolitical, legal and jurisdictional issues that may impact domestic and cross-border clients' — because a loan secured by an asset held in one country, for a client resident in another, involves layered legal and regulatory considerations that a purely domestic loan never touches.\n\nCross-border lending adds questions like: which country's courts have jurisdiction if the bank needs to enforce; are there currency or capital-control restrictions; does the client structure create tax or reporting complications that could affect the bank's ability to act quickly.",
    interviewQuestions: [
      "Why do complex client structures like trusts and holding companies complicate a lending decision?",
      "What legal and jurisdictional questions matter most in cross-border private banking loans?",
      "How would you approach due diligence differently for a client whose assets sit in multiple countries?",
    ],
  },
];
