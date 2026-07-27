export interface NavModule {
  slug: string;
  number: string;
  title: string;
  short: string;
  description: string;
}

export const modules: NavModule[] = [
  {
    slug: "",
    number: "00",
    title: "Overview",
    short: "Dashboard",
    description: "Your prep command centre",
  },
  {
    slug: "banking-credit",
    number: "01-02",
    title: "Understanding Banking & Credit",
    short: "Banking & Credit",
    description: "Financial system, banking types, why people borrow, why banks lend, credit lifecycle",
  },
  {
    slug: "credit-risk",
    number: "03",
    title: "Credit Risk Foundations",
    short: "Credit Risk Foundations",
    description: "5 Cs, borrower & industry analysis, credit appetite, rating, default, recovery, EL",
  },
  {
    slug: "corporate-finance",
    number: "04",
    title: "Corporate Finance for Credit Analysts",
    short: "Corporate Finance",
    description: "Financial statements, ratios, cash flow, leverage, covenants, credit decision",
  },
  {
    slug: "wholesale",
    number: "05",
    title: "Wholesale Credit Risk",
    short: "Wholesale Credit Risk",
    description: "Industry & company analysis to credit memo, approval, monitoring, watchlist, exit",
  },
  {
    slug: "private-bank",
    number: "06",
    title: "Private Bank Credit Risk",
    short: "Private Bank Credit Risk",
    description: "HNI/UHNI lending, securities-backed lending, concentrated stock, cross-border",
  },
  {
    slug: "markets",
    number: "07-08",
    title: "Financial Markets & Excel for Credit",
    short: "Markets & Excel",
    description: "Bonds, equities, rates, RBI/Fed, yield curve, plus Excel skills for credit analysts",
  },
  {
    slug: "resume",
    number: "09-10",
    title: "Resume Translation Guide",
    short: "Resume Guide",
    description: "Masai, T.I.M.E., NSS Camp bullets translated into credit-risk language",
  },
  {
    slug: "behavioural",
    number: "11",
    title: "Behavioural Question Bank",
    short: "Behavioural",
    description: "STAR-structured answers on leadership, sales targets, ethics, conflict, pressure",
  },
  {
    slug: "questions",
    number: "12",
    title: "Technical Question Bank",
    short: "Technical Q Bank",
    description: "Wholesale, Private Bank, Corporate Finance, Accounting, Banking, Current Affairs",
  },
  {
    slug: "study-plan",
    number: "13",
    title: "Study Plan",
    short: "Study Plan",
    description: "Day-by-day sequencing from fundamentals to mock assessment centre",
  },
];
