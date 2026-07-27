import { ResumeItem } from "./types";

export const firstPrinciple =
  "Ashish is not competing as a quantitative engineer. His strongest themes are business development, sales, client relationship management, communication, team leadership, lead conversion, operations, and stakeholder management. Every answer in this guide should ultimately help answer one question convincingly: how do I transition from business development to credit risk? The honest answer is that credit risk is a judgement discipline wrapped around a technical toolkit — the judgement (assessing people, prioritising under uncertainty, managing stakeholders, communicating a recommendation persuasively) is what two years of BD experience already built. The technical toolkit (ratios, models, covenants) is what this guide's earlier sections exist to add.";

export const twoMinuteWalkthrough =
  "I did my B.Com at Gauhati University, then spent close to two years in business development and sales leadership — first as a Sales Intern, then as a Business Development Manager scaling a coaching centre in Silchar into a five-centre operation, and running a state government youth training program that reached over 20,000 students. In parallel I worked as an Academic Counselor converting a high-volume B2C lead pipeline, which is where I first started thinking formally about qualification, prioritisation, and risk — you're constantly deciding which prospects deserve your limited time and judgement, based on incomplete information. I'm now doing my MBA in International Business at IIFT Kolkata, and I want to move that judgement discipline into credit risk, where the same skills — reading a counterparty, prioritising under uncertainty, and communicating a clear recommendation to stakeholders — apply to lending decisions instead of enrolment decisions.";

export const whyBDToCreditRiskModel =
  "Credit risk is often assumed to be a purely quantitative discipline, but both these J.P. Morgan job descriptions explicitly ask for people who can synthesise quantitative and qualitative inputs, communicate clearly, and work across stakeholders — not just build models. My background gave me two years of practising exactly that: reading a counterparty's real intent and capacity under incomplete information, prioritising a large pool of opportunities with limited time, and defending a recommendation to sceptical stakeholders, whether that was a parent deciding on a course or a government body evaluating a training program. What I'm actively building — through structured preparation — is the technical layer: financial statement analysis, ratio interpretation, and credit structuring. I see this internship as the place I put both halves together for the first time.";

export const whyHireYouModel =
  "You should hire me because I bring a genuinely different lens to this credit desk than a typical quant-track candidate: I've spent two years making real-time judgement calls about people and risk at scale — training new hires, managing conversion pipelines, and running operations across five centres and a state program — which is the same muscle credit underwriting asks for, just applied to money instead of enrolments. I've paired that with deliberate, structured preparation on the technical side, so I'm not asking you to trust an unproven instinct — I'm showing up with both the judgement and the groundwork to build the modelling skill quickly on the job.";

export const resumeItems: ResumeItem[] = [
  {
    id: "res-masai",
    title: "Academic Counselor — Masai School",
    role: "Jan 2026 – Jun 2026",
    claim:
      "Achieved 80% of working days at daily target enrolments; pitched 17+ courses across 5 languages and cross-sold; trained new hires on CRM tooling, sales pitch, and lead hygiene; converted 400+ B2C leads (top 20 salesperson); maintained a 10-minute average conversation time across 4,000+ engaged leads; achieved 10%+ funnel conversion through lead persona profiling.",
    translation:
      "This role was a daily exercise in evaluating counterparty requirements under time pressure, identifying behavioural and financial signals across a large pool of prospects, prioritising which ones deserved deeper attention, and making structured, repeatable decisions from incomplete qualitative information. Converting 400+ leads at a 10%+ funnel rate, while maintaining CRM data hygiene disciplined enough to train others on it, demonstrates the same judgement, prioritisation, and process discipline that underpins credit underwriting — assessing many counterparties, allocating limited time to the ones that matter, and documenting the reasoning consistently enough that someone else could follow it.",
    skills: ["Judgement under incomplete information", "Prioritisation & triage", "Data hygiene / documentation discipline", "Behavioural pattern recognition"],
    questions: [
      {
        q: "Tell me about your sales funnel at Masai. How did you qualify leads?",
        guidance:
          "Frame it as a triage process: you profiled each lead on financial ability and genuine intent (the same '5 Cs' logic — capacity and character), then allocated your limited calling time to the highest-probability, highest-fit prospects rather than treating every lead identically.",
      },
      {
        q: "What KPIs did you track, and how did that discipline translate to a risk function?",
        guidance:
          "Talk about conversion rate, average handle time, and CRM data quality as leading indicators you monitored continuously — directly analogous to how a credit analyst tracks covenant headroom or early warning signals rather than waiting for the annual review.",
      },
      {
        q: "How did you make decisions with incomplete information about a lead?",
        guidance:
          "Give a concrete example: a lead who was vague about budget but highly engaged — describe how you weighed the ambiguous signal against other information (call frequency, questions asked) to reach a judgement, mirroring how credit analysts weigh qualitative signals against gaps in a borrower's disclosure.",
      },
    ],
  },
  {
    id: "res-time-bdm",
    title: "Business Development Manager — T.I.M.E.",
    role: "Jun 2024 – Oct 2026",
    claim:
      "Launched and scaled the coaching centre at Silchar as Centre Head Lead; executed 50+ corporate and campus seminars across Northeast India; managed offline branding, vendor management, and print promotion for 5 centres; trained 20,000+ students in Assam and Meghalaya under the Chief Minister's Youth Development Program; conducted aptitude training at NIT Silchar for CRT upskilling of 200+ engineering students; led a sales team to deliver high cold-calling performance.",
    translation:
      "Launching and scaling a centre from zero, then operating across five centres simultaneously, required structured decision-making under uncertainty — balancing commercial targets against operational constraints (staffing, vendor reliability, local market conditions) while coordinating teams across multiple locations. Delivering a government-scale training program (20,000+ students under a state Youth Development Program) demonstrates the ability to manage large-scale operations and multiple stakeholders — government bodies, institutions, internal teams — reliably and at scale. This is stakeholder management, operational judgement, and large-scale execution under real commercial and logistical constraints, which is precisely the operating environment of a Wholesale or Private Bank credit analyst working across bankers, credit officers, and clients in parallel.",
    skills: ["Multi-stakeholder coordination", "Operating under commercial + operational constraints", "Large-scale program execution", "Team leadership"],
    questions: [
      {
        q: "How did you expand from one centre to five, and what did that teach you about managing constraints?",
        guidance:
          "Describe balancing growth ambition against real constraints — hiring quality, vendor reliability, local demand — the same tension a credit analyst navigates between growing a loan book and staying within credit appetite.",
      },
      {
        q: "How did you manage relationships with a government body on the Youth Development Program?",
        guidance:
          "This is a direct stakeholder-management story — reporting requirements, expectations from a non-commercial partner, and delivering at scale reliably. Map it to working with Credit Executives, Risk Support, and Closing partners across geographies as described in the JD.",
      },
      {
        q: "Tell me about a time you had to make a difficult operational call under pressure across multiple centres.",
        guidance:
          "Use a specific incident (e.g. a centre underperforming against target near a review deadline) and walk through the STAR structure, emphasising the judgement call and its outcome, not just the activity.",
      },
    ],
  },
  {
    id: "res-time-intern",
    title: "Sales Intern — T.I.M.E.",
    role: "Dec 2023 – Feb 2024",
    claim:
      "Spearheaded campus outreach campaigns via canopy stalls generating primary leads for admissions; conducted seminars across colleges in Guwahati and Shillong; counselled walk-in prospects and drove enrolments by recommending suitable courses and batch options.",
    translation:
      "This early internship was first-line origination and initial screening — generating raw leads, then applying a first pass of judgement on fit (recommending the right course and batch for each individual) before escalating to deeper conversion. In credit terms, this is the earliest stage of the credit lifecycle: origination and initial triage, before a deal moves into full underwriting. It shows the instinct to match a solution to a specific counterparty's need from the very first conversation, rather than offering a generic pitch.",
    skills: ["Origination instinct", "First-pass qualification", "Client-facing communication under time pressure"],
    questions: [
      {
        q: "How did you decide which course and batch to recommend to a walk-in prospect?",
        guidance:
          "Emphasise diagnosing the individual's actual situation (schedule, budget, goals) before recommending, rather than defaulting to the highest-margin option — the same client-first instinct credit risk requires when structuring a facility to fit a borrower's actual need.",
      },
      {
        q: "What did you learn about first impressions and rapport-building in a short seminar format?",
        guidance:
          "Connect to the fast, high-stakes nature of a credit committee presentation or an initial client call — you have limited time to establish credibility and extract the right information.",
      },
    ],
  },
  {
    id: "res-nss",
    title: "NSS Camp — Village Namgaon",
    role: "2025",
    claim:
      "Taught mathematics to government school students; coordinated transportation and on-ground operations for the Special Camp, ensuring seamless execution through effective team coordination; promoted financial inclusion, facilitating banking services and account openings through extensive door-to-door community outreach.",
    translation:
      "Driving financial inclusion and bank account openings door-to-door in an underserved rural community is direct, hands-on exposure to how banking access actually changes behaviour and creates borrowing capacity at the grassroots level — a perspective few candidates bring to a credit risk interview. Coordinating logistics and teams for a multi-day camp also demonstrates operational execution under resource constraints, translating cleanly into the operational discipline credit monitoring and reporting requires.",
    skills: ["Financial inclusion exposure", "Community-level operational coordination", "Ground-level understanding of banking access"],
    questions: [
      {
        q: "What did door-to-door financial inclusion work teach you about how people relate to formal credit and banking?",
        guidance:
          "Speak genuinely about barriers to banking access you observed (trust, documentation, financial literacy) — this shows authentic interest in the banking system beyond the internship application, which strengthens 'why banking' and 'why credit risk' answers.",
      },
      {
        q: "Describe a logistical challenge during the camp and how you resolved it as part of a team.",
        guidance:
          "A concrete operational story (transport delay, resource shortage) shown resolved through coordination — mirrors the 'partnership and collaboration' theme in the PB Credit Risk JD.",
      },
    ],
  },
  {
    id: "res-achievements",
    title: "Competitive Achievements",
    role: "2023 – 2024",
    claim:
      "3rd place, Inter-College Idea Innovation Challenge (B-Plan), K.C. Das Commerce College; 3rd place, Inter-College Business Quiz, Assam Institute of Management; 2nd place, Extempore Competition, K.C. Das Commerce College; 1st place, Khadi & Village Industries' campus-wide Debate.",
    translation:
      "These competitions demonstrate business acumen (the B-Plan placement), structured business knowledge under time pressure (the quiz), and — most relevant to a credit interview — the ability to think on your feet and argue a position persuasively and logically (the extempore and debate wins). A credit analyst is regularly asked to defend a recommendation live in front of a committee that will challenge it; competitive debate is direct, demonstrable practice at exactly that skill.",
    skills: ["Persuasive, structured argumentation", "Business acumen", "Composure under live challenge"],
    questions: [
      {
        q: "How does your debate and extempore experience help you in a credit committee setting?",
        guidance:
          "Draw the direct parallel: both require taking a position, structuring an argument logically under time pressure, and defending it against live challenge from an audience that may disagree.",
      },
      {
        q: "Walk me through your B-Plan idea from the Innovation Challenge.",
        guidance:
          "Be ready with a 60-second summary of the business idea, the market gap it addressed, and why it placed — shows genuine business instinct beyond the résumé line.",
      },
    ],
  },
  {
    id: "res-academic",
    title: "Academic Profile — IIFT & Gauhati University",
    role: "MBA (IB), 2028 · B.Com (Hons.), 2024",
    claim:
      "Pursuing MBA in International Business at the Indian Institute of Foreign Trade, Kolkata; B.Com (Hons.) from Gauhati University, 7.10/10 CGPA.",
    translation:
      "An International Business MBA at IIFT — one of India's most respected trade and international-business-focused institutes — is a genuine, credible answer to 'why do you want to move into credit risk': it signals structured exposure to global trade, cross-border commerce, and international finance, which connects directly to both JDs' emphasis on cross-border and geopolitical considerations. Positioning this honestly (a commerce and international-business academic base, not a quant/engineering one) is a strength for these specific roles, which explicitly ask for 'good understanding of corporate finance, accounting, markets... or risk management concepts' rather than a quantitative finance pedigree.",
    skills: ["International trade & business context", "Commerce fundamentals", "Genuine motivation for a finance/risk pivot"],
    questions: [
      {
        q: "Why did you choose an International Business MBA, and how does it connect to credit risk?",
        guidance:
          "Be honest and specific: IIFT's IB focus gave you structured exposure to global trade flows, cross-border finance, and international business structures — directly relevant to J.P. Morgan's global client base and the cross-border dimension of both target roles.",
      },
      {
        q: "You come from a sales and operations background, not a quantitative one — why should we trust you with credit analysis?",
        guidance:
          "Don't get defensive. Acknowledge the profile honestly, then pivot to how judgement, prioritisation under uncertainty, and stakeholder management — the actual skills both JDs list first — are things you've demonstrably practised at scale, and that the technical/modelling side is learnable and being actively built through this preparation.",
      },
    ],
  },
];
