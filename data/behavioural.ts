import { BehaviouralQuestion } from "./types";

export const starFramework: Record<string, string> = {
  Situation: "Set the scene in one or two sentences — where, when, what was at stake.",
  Task: "State your specific responsibility or the goal you were accountable for.",
  Action: "Describe the concrete steps you took — the part interviewers actually weigh most heavily.",
  Result: "Quantify the outcome, and add what you'd repeat or do differently next time.",
};

export const behaviouralQuestions: BehaviouralQuestion[] = [
  {
    id: "bh-1",
    category: "Leadership",
    question: "Tell me about a time you led a team through a difficult period.",
    anchor: "T.I.M.E. — Silchar to 5 centres",
    guidance:
      "Use STAR: the situation (rapid multi-centre expansion), the specific leadership action you took (how you coordinated staff, vendors, and branding across locations), and a quantified result. Close with what you'd apply to leading a credit team's workload during a busy deal cycle.",
  },
  {
    id: "bh-2",
    category: "Leadership",
    question: "Describe a time you had to motivate an underperforming team member.",
    anchor: "Masai — training new hires",
    guidance:
      "Show that you diagnosed the specific gap (skill vs motivation vs process) before intervening, rather than generic encouragement — this diagnostic instinct is exactly what a credit analyst applies to a deteriorating borrower.",
  },
  {
    id: "bh-3",
    category: "Leadership",
    question: "How do you delegate, and how do you decide what not to delegate?",
    guidance:
      "Talk about which decisions you kept ownership of (final enrolment calls, credit-sensitive judgement calls in your world) versus what you handed to trained staff — mirrors how a credit team delegates routine monitoring but keeps escalation judgement centralised.",
  },
  {
    id: "bh-4",
    category: "Failure",
    question: "Tell me about a time you failed to hit a target.",
    guidance:
      "Pick a specific, real shortfall (not a disguised success story). Be honest about the root cause, what you changed afterward, and the measurable improvement that followed — interviewers weight the recovery more than the failure itself.",
  },
  {
    id: "bh-5",
    category: "Failure",
    question: "Describe a decision you made that, in hindsight, was wrong.",
    guidance:
      "Own the decision fully — don't reframe it as someone else's fault. Explain what information you'd have gathered differently, which maps to how a credit analyst revisits a bad rating decision after the fact.",
  },
  {
    id: "bh-6",
    category: "Failure",
    question: "How do you handle being told your work isn't good enough?",
    guidance:
      "Show you separate the feedback from your ego — describe a concrete instance where critical feedback (from a manager, a client, a parent) changed your approach, not just your feelings.",
  },
  {
    id: "bh-7",
    category: "Ethics",
    question: "Tell me about a time you were pressured to do something you weren't comfortable with.",
    guidance:
      "Credit interviews probe this hard because credit analysts sometimes face pressure from bankers wanting a deal approved. Use any real example of resisting pressure to cut a corner (overselling a course that wasn't a good fit, for instance) and hold the line professionally.",
  },
  {
    id: "bh-8",
    category: "Ethics",
    question: "Would you ever push back on your manager's decision? Give an example.",
    guidance:
      "Show respectful disagreement backed by evidence, and a resolution — not blind compliance, not insubordination. This is a core signal for someone who'll challenge assumptions in a credit committee.",
  },
  {
    id: "bh-9",
    category: "Ethics",
    question: "How would you handle discovering a colleague misrepresented data to hit a target?",
    guidance:
      "State clearly that you'd escalate through the right channel rather than ignore it or handle it informally — data integrity is foundational to credit risk, where a misstated number can mean a bad lending decision.",
  },
  {
    id: "bh-10",
    category: "Conflict",
    question: "Tell me about a conflict with a colleague and how you resolved it.",
    guidance:
      "Focus on the resolution process — did you address it directly, seek to understand their view first, find a compromise grounded in shared goals? Avoid one-sided framing where the other person is simply wrong.",
  },
  {
    id: "bh-11",
    category: "Conflict",
    question: "Describe a time you disagreed with a client or customer.",
    anchor: "Masai — resistant parent/student",
    guidance:
      "Show you listened to their objection, addressed it with facts rather than pressure, and reached a resolution — the exact posture needed when a banker or client pushes back on a credit team's structure.",
  },
  {
    id: "bh-12",
    category: "Conflict",
    question: "How do you handle a disagreement with someone more senior than you?",
    guidance:
      "Emphasise evidence-based pushback delivered respectfully and privately where possible — this is what's expected when a junior credit analyst disagrees with a senior banker's view on a deal.",
  },
  {
    id: "bh-13",
    category: "Pressure",
    question: "Tell me about a time you had to deliver under a tight deadline.",
    anchor: "NSS Camp — Namgaon",
    guidance:
      "Walk through how you sequenced priorities and communicated status to stakeholders as the deadline approached — analysts under committee deadlines need to show the same composure.",
  },
  {
    id: "bh-14",
    category: "Pressure",
    question: "How do you prioritise when you have multiple urgent tasks at once?",
    anchor: "Masai — 4,000+ leads",
    guidance:
      "Describe a concrete prioritisation framework you actually used (urgency vs likelihood of conversion) rather than a vague 'I make a to-do list' answer.",
  },
  {
    id: "bh-15",
    category: "Pressure",
    question: "Describe the highest-pressure moment in your career so far.",
    guidance:
      "Choose one specific, vivid moment (not a general period) and be honest about what it felt like, then pivot to what concrete action resolved it.",
  },
  {
    id: "bh-16",
    category: "Teamwork",
    question: "Tell me about a time you had to rely on a team you didn't fully trust yet.",
    anchor: "T.I.M.E. — sales team lead",
    guidance:
      "Show how you built trust through process (clear expectations, regular check-ins) rather than simply hoping it would work out — credit teams work cross-functionally with people they don't choose.",
  },
  {
    id: "bh-17",
    category: "Teamwork",
    question: "How do you build rapport with people from very different backgrounds than you?",
    anchor: "Assam & Meghalaya program",
    guidance:
      "This maps directly to the JD's 'partner with Bankers, Lenders, Credit Officers, Risk Support teams' across geographies — use a real example of adapting your communication style to a different audience.",
  },
  {
    id: "bh-18",
    category: "Teamwork",
    question: "Describe a project where you weren't the leader but still had significant impact.",
    anchor: "New Life Ministries",
    guidance:
      "Show you can add value without formal authority — an important signal since summer analysts are junior and need to influence without a title.",
  },
  {
    id: "bh-19",
    category: "Sales Targets",
    question: "Tell me about the toughest sales target you were given, and how you approached it.",
    guidance:
      "Be specific about the number, the timeframe, and your actual method — not just effort, but the structural change you made (e.g. persona-based prioritisation) that moved the number.",
  },
  {
    id: "bh-20",
    category: "Sales Targets",
    question: "How do you handle a quarter where you're clearly going to miss target?",
    guidance:
      "Show early detection (tracking leading indicators, not waiting until the deadline) and a course-correction — the same instinct credit risk requires when a covenant test looks likely to be breached.",
  },
  {
    id: "bh-21",
    category: "Sales Targets",
    question: "What's the difference between hitting a target and doing it the right way?",
    guidance:
      "This tests integrity under target pressure — use an example where you resisted a shortcut (overselling, misrepresenting a course) even though it would have helped the number short-term.",
  },
  {
    id: "bh-22",
    category: "Difficult Customer",
    question: "Tell me about the most difficult client or customer you've dealt with.",
    guidance:
      "Focus on de-escalation and problem diagnosis — what were they actually upset about beneath the surface complaint, and how did you address the real issue.",
  },
  {
    id: "bh-23",
    category: "Difficult Customer",
    question: "Describe a time you had to say no to a client's request.",
    guidance:
      "Show you delivered the 'no' with a clear reason and, where possible, an alternative — this is the exact posture a credit analyst needs when declining or restructuring a client's request.",
  },
  {
    id: "bh-24",
    category: "Decision Making",
    question: "Walk me through your decision-making process when you don't have all the information you'd like.",
    guidance:
      "Give a structured answer: what you'd try to find out first, how you'd weigh the gap in information against the cost of delay, and how you'd document the judgement call you ultimately made — directly relevant to underwriting with imperfect borrower disclosure.",
  },
  {
    id: "bh-25",
    category: "Decision Making",
    question: "Tell me about a decision you made that others disagreed with.",
    guidance:
      "Show your reasoning process, not just the outcome — interviewers want to see how you form a view, not whether you were proven right by luck.",
  },
  {
    id: "bh-26",
    category: "Decision Making",
    question: "How do you balance speed and accuracy when making a decision?",
    guidance:
      "Acknowledge that both matter and give a real example of when you slowed down deliberately because the stakes justified it, versus when you moved fast because the cost of delay was higher than the cost of a minor error.",
  },
  {
    id: "bh-27",
    category: "Motivation & Fit",
    question: "Why credit risk, specifically, rather than another part of banking?",
    guidance:
      "Ground this in the judgement-plus-structure argument from the Resume Translation Guide's 'why BD to credit risk' model — you're drawn to a role where reading people and situations (your existing strength) combines with rigorous financial analysis (what you're building).",
  },
  {
    id: "bh-28",
    category: "Motivation & Fit",
    question: "Why J.P. Morgan specifically?",
    guidance:
      "Be specific and current — reference the scale of J.P. Morgan's Wholesale and Private Bank credit franchises, the breadth of business partners (GCB, DCM, M&A, Markets, Treasury Services) you'd be exposed to, and the calibre of training in a Global Risk & Compliance Program.",
  },
  {
    id: "bh-29",
    category: "Motivation & Fit",
    question: "Where do you see yourself professionally in five years?",
    guidance:
      "Anchor it in a believable, risk-function career path (credit analyst to senior credit officer, or a specialisation in a sector or in private bank lending) rather than a vague 'leadership' answer.",
  },
  {
    id: "bh-30",
    category: "Motivation & Fit",
    question: "What's a question you have for us?",
    guidance:
      "Prepare two or three genuine questions — e.g. how the WCR or PB Credit Risk team structures sector coverage for analysts, or what a typical week looks like balancing new underwriting against portfolio monitoring. Avoid questions answerable from the JD itself.",
  },
];
