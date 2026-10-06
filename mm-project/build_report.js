// Builds the iPhone AD Analysis + Tracing Promotions report (.docx).
//   node build_report.js <assetsDir> <out.docx>
// If <assetsDir>/iift_logo.png exists it is placed on the cover and in the header.
const fs = require("fs");
const path = require("path");
const {
  Document, Packer, Paragraph, TextRun, ImageRun, Table, TableRow, TableCell,
  Header, Footer, AlignmentType, HeadingLevel, BorderStyle, WidthType, ShadingType,
  PageNumber, PageBreak, LevelFormat, TableOfContents, TabStopType, VerticalAlign,
  ExternalHyperlink,
} = require("docx");

const A = process.argv[2] || path.join(__dirname, "assets");
const OUT = process.argv[3] || path.join(__dirname, "iPhone_AD_Analysis_and_Tracing_Promotions.docx");
const img = (f) => fs.readFileSync(path.join(A, f));
const hasIIFT = fs.existsSync(path.join(A, "iift_logo.png"));

const FONT = "Arial";
const INK = "111111", MUTED = "6E6E73", RULE = "D2D2D7", TINT = "F5F5F7";
const CW = 9638; // A4 content width in DXA with 2 cm margins

// ---------- primitives ----------
const run = (text, o = {}) => new TextRun({ text, font: FONT, color: o.color || INK, ...o });

function P(content, o = {}) {
  const children = typeof content === "string" ? parseInline(content) : content;
  return new Paragraph({ children, spacing: { after: 120, line: 288 }, alignment: AlignmentType.JUSTIFIED, ...o });
}
// **bold** inline support
function parseInline(s) {
  return s.split(/(\*\*[^*]+\*\*)/).filter(Boolean).map((t) =>
    t.startsWith("**") ? run(t.slice(2, -2), { bold: true }) : run(t));
}
const H1 = (t) => new Paragraph({ heading: HeadingLevel.HEADING_1, children: [run(t)], pageBreakBefore: true });
const H1keep = (t) => new Paragraph({ heading: HeadingLevel.HEADING_1, children: [run(t)] });
const H2 = (t) => new Paragraph({ heading: HeadingLevel.HEADING_2, children: [run(t)] });
const H3 = (t) => new Paragraph({ heading: HeadingLevel.HEADING_3, children: [run(t)] });
const bullets = (items) => items.map((t) => new Paragraph({
  numbering: { reference: "bul", level: 0 }, children: parseInline(t), spacing: { after: 60, line: 276 },
}));
const numbered = (ref, items) => items.map((t) => new Paragraph({
  numbering: { reference: ref, level: 0 }, children: parseInline(t), spacing: { after: 60, line: 276 },
}));
const caption = (t) => new Paragraph({
  children: [run(t, { size: 17, color: MUTED, italics: true })], spacing: { before: 60, after: 200 },
});
const spacer = (after = 120) => new Paragraph({ children: [], spacing: { after } });

// Callout: grey tint with a black left rule
function callout(text, o = {}) {
  return new Paragraph({
    children: o.quote ? [run(text, { bold: true, size: 24 })] : parseInline(text),
    alignment: o.quote ? AlignmentType.CENTER : AlignmentType.LEFT,
    shading: { type: ShadingType.CLEAR, fill: TINT, color: "auto" },
    border: { left: { style: BorderStyle.SINGLE, size: 18, color: INK, space: 8 } },
    spacing: { before: 120, after: 200, line: 288 },
    indent: { left: 160, right: 160 },
  });
}

const cellBorder = { style: BorderStyle.SINGLE, size: 4, color: RULE };
const borders = { top: cellBorder, bottom: cellBorder, left: cellBorder, right: cellBorder };
function table(headers, rows, widths, o = {}) {
  const total = widths.reduce((a, b) => a + b, 0);
  const mk = (txt, w, head, first) => new TableCell({
    width: { size: w, type: WidthType.DXA },
    borders,
    shading: head ? { type: ShadingType.CLEAR, fill: INK, color: "auto" }
      : (first && o.firstColTint ? { type: ShadingType.CLEAR, fill: TINT, color: "auto" } : undefined),
    margins: { top: 70, bottom: 70, left: 110, right: 110 },
    verticalAlign: VerticalAlign.CENTER,
    children: String(txt).split("\n").map((line) => new Paragraph({
      children: head ? [run(line, { bold: true, color: "FFFFFF", size: 18 })]
        : parseInline(line).map((r) => r),
      spacing: { after: 0, line: 252 },
      style: head ? undefined : "TableText",
    })),
  });
  return new Table({
    width: { size: total, type: WidthType.DXA },
    columnWidths: widths,
    rows: [
      new TableRow({ tableHeader: true, children: headers.map((h, i) => mk(h, widths[i], true)) }),
      ...rows.map((r) => new TableRow({ cantSplit: true, children: r.map((c, i) => mk(c, widths[i], false, i === 0)) })),
    ],
  });
}
const tblCaption = (t) => new Paragraph({
  children: [run(t, { bold: true, size: 18 })], spacing: { before: 160, after: 80 }, keepNext: true,
});
function figure(file, wPx, hPx, widthIn = 6.3) {
  const w = Math.round(widthIn * 96), h = Math.round((w * hPx) / wPx);
  return new Paragraph({
    alignment: AlignmentType.CENTER, spacing: { before: 120, after: 40 },
    children: [new ImageRun({ type: "png", data: img(file), transformation: { width: w, height: h },
      altText: { title: file, description: file, name: file } })],
  });
}
const link = (url, label) => new ExternalHyperlink({ link: url, children: [run(label || url, { size: 16, color: MUTED, underline: {} })] });

// ---------- cover ----------
function cover() {
  const c = [];
  c.push(new Paragraph({ spacing: { before: 600, after: 0 }, children: [] }));
  const logos = [new ImageRun({ type: "png", data: img("apple_black.png"), transformation: { width: 70, height: 84 },
    altText: { title: "Apple logo", description: "Apple logo", name: "apple" } })];
  if (hasIIFT) {
    logos.push(run("        "));
    logos.push(new ImageRun({ type: "png", data: img("iift_logo.png"), transformation: { width: 84, height: 84 },
      altText: { title: "IIFT logo", description: "IIFT logo", name: "iift" } }));
  }
  c.push(new Paragraph({ alignment: AlignmentType.CENTER, children: logos, spacing: { after: 480 } }));
  c.push(new Paragraph({ alignment: AlignmentType.CENTER, children: [run("MARKETING MANAGEMENT  ·  GROUP PROJECT", { size: 18, color: MUTED, characterSpacing: 40 })], spacing: { after: 240 } }));
  c.push(new Paragraph({ alignment: AlignmentType.CENTER, children: [run("iPhone", { size: 96, bold: true })], spacing: { after: 120 } }));
  c.push(new Paragraph({ alignment: AlignmentType.CENTER, children: [run("AD Analysis  &  Tracing Promotions", { size: 36 })], spacing: { after: 160 } }));
  c.push(new Paragraph({ alignment: AlignmentType.CENTER, children: [run("A comparative study of the iPhone’s advertising against Samsung, OnePlus and Xiaomi, and of Apple’s consumer and trade promotions in India", { size: 20, color: MUTED, italics: true })], spacing: { after: 720 }, indent: { left: 900, right: 900 } }));

  // group table
  const w = [5200, 2000];
  const rows = [
    ["Ashish Kumar Bajoria", "42B"],
    ["Anjali Vats", "39B"],
    ["Rishabh Duble", "57B"],
    ["Sriya Aditi Giri", "64B"],
  ];
  const nb = { style: BorderStyle.NONE, size: 0, color: "FFFFFF" };
  const line = { style: BorderStyle.SINGLE, size: 4, color: RULE };
  const mk = (t, wi, o = {}) => new TableCell({
    width: { size: wi, type: WidthType.DXA },
    borders: { top: nb, left: nb, right: nb, bottom: line },
    margins: { top: 80, bottom: 80, left: 120, right: 120 },
    children: [new Paragraph({ alignment: o.right ? AlignmentType.RIGHT : AlignmentType.LEFT, children: [run(t, { size: o.size || 21, bold: o.bold, color: o.color })] })],
  });
  c.push(new Table({
    width: { size: 7200, type: WidthType.DXA }, columnWidths: w, alignment: AlignmentType.CENTER,
    rows: [
      new TableRow({ children: [mk("SUBMITTED BY", w[0], { size: 16, color: MUTED, bold: true }), mk("ROLL NO.", w[1], { size: 16, color: MUTED, bold: true, right: true })] }),
      ...rows.map((r) => new TableRow({ children: [mk(r[0], w[0]), mk(r[1], w[1], { right: true })] })),
    ],
  }));
  c.push(new Paragraph({ spacing: { before: 720 }, alignment: AlignmentType.CENTER, children: [run("Indian Institute of Foreign Trade", { size: 24, bold: true })] }));
  c.push(new Paragraph({ alignment: AlignmentType.CENTER, children: [run("MBA (International Business)  ·  Batch 2026–28  ·  Trimester I", { size: 19, color: MUTED })], spacing: { after: 60 } }));
  c.push(new Paragraph({ alignment: AlignmentType.CENTER, children: [run("Submitted to the Course Coordinator, Marketing Management  ·  October 2026", { size: 19, color: MUTED })] }));
  return c;
}

// ---------- content ----------
const body = [];
const add = (...x) => x.flat().forEach((e) => body.push(e));

// Contents
add(new Paragraph({ children: [run("Contents", { size: 36, bold: true })], spacing: { after: 240 }, pageBreakBefore: true }));
const PAGEMAP = fs.existsSync(path.join(A, "pagemap.json")) ? JSON.parse(fs.readFileSync(path.join(A, "pagemap.json"), "utf8")) : {};
const TOC = [
  ["Executive Summary", 0], ["1. Introduction and Methodology", 0],
  ["PART A: AD ANALYSIS", -1],
  ["2. Category and Competitive Context", 1], ["3. Advertising Inventory (2026)", 1], ["4. Campaign: Target Profile", 1],
  ["5. Message Execution and Positioning Strategies", 1], ["6. Media Selection to Reach the Target Audience", 1],
  ["7. Overall Effectiveness of the Ads", 1],
  ["PART B: TRACING PROMOTIONS", -1],
  ["8. Brands in the Product Field", 1], ["9. Apple’s Promotional Philosophy", 1], ["10. Consumer Promotions: A Note on Each Scheme", 1],
  ["11. Trade and Channel Promotions", 1], ["12. Experiential, Retail and Digital Promotion", 1], ["13. Impact of the Schemes: Facts and Figures", 1],
  ["14. Our Views on the Usefulness of the Schemes", 1], ["15. Forthcoming Schemes and Opportunities", 1], ["16. Recommended Promotional Strategies", 1],
  ["17. Key Findings and Conclusion", 1],
  ["References", 0], ["Appendix A: Ad Source Links", 0],
];
TOC.forEach(([t, lvl]) => {
  if (lvl === -1) {
    add(new Paragraph({ spacing: { before: 280, after: 100 }, children: [run(t, { size: 17, bold: true, color: MUTED, characterSpacing: 40 })] }));
    return;
  }
  add(new Paragraph({
    spacing: { after: 90 }, indent: { left: lvl ? 240 : 0 },
    tabStops: [{ type: TabStopType.RIGHT, position: CW, leader: "dot" }],
    children: [run(t, { size: 21, bold: lvl === 0 }), new TextRun({ children: ["\t", String(PAGEMAP[t] || "")], font: FONT, size: 21 })],
  }));
});

// Executive summary
add(H1("Executive Summary"));
add(P("This report brings together the two parts of the Marketing Management group project for one brand: Apple’s **iPhone**. Part A compares the iPhone’s most recent print and audio-visual advertising with the latest work of its competitors (Samsung, OnePlus and Xiaomi). Part B traces the consumer and trade promotions that sit behind the iPhone at the point of sale in India, using our store visit and secondary sources."));
add(callout("**The single idea that connects both parts:** Apple’s advertising builds desire by never talking about price, while its promotions quietly make the product affordable without lowering the price. Ads protect the premium; promotions unlock it."));
add(H3("Key findings: Part A (AD Analysis)"));
add(bullets([
  "**Target profile.** Apple aims at a broad premium audience, from creators and young professionals to existing iPhone owners due for an upgrade. Samsung goes after the same premium buyer but leans on Gen Z and sport. OnePlus and Xiaomi target value-conscious, meme-literate Gen Z and young families.",
  "**Message execution.** Apple runs single-benefit demonstrations (camera, battery, privacy, charging) in a calm, product-as-hero style, with ROSÉ’s “new trick” as its cultural moment. Samsung is the only competitor that matches Apple feature-for-feature, positioning the “world’s first” Privacy Display and a new foldable shape. OnePlus (Himesh Reshammiya) and Xiaomi (Sanjeev Kapoor) rely on celebrity humour and torture-test demos.",
  "**Media.** Apple relies on national TV, YouTube and OOH and gets free reach through cultural partnerships. Samsung adds sports properties (NCAA) and market-specific celebrities. OnePlus and Xiaomi are digital-first and built for Instagram and YouTube.",
  "**Effectiveness.** On our six-criteria scorecard Apple scores 28/30, Samsung 26, OnePlus 23 and Xiaomi 23. Apple wins on brand linkage and consistency. Samsung is the strongest at differentiation.",
]));
add(H3("Key findings: Part B (Tracing Promotions)"));
add(bullets([
  "Apple avoids permanent price cuts and stacks **No-Cost EMI, bank cashback, Trade In, education pricing and bundles** instead. The iPhone 18 Pro (list price ₹1,64,900) can be bought for about ₹1,07,900 once offers are stacked.",
  "Retail partners and banks carry the tactical, festival-led promotions, which leaves Apple’s own brand voice untouched.",
  "Apple reached a **28% value share** of India’s smartphone market in 2025 (Counterpoint), and the iPhone 16 was the country’s most-shipped model, which shows the controlled-promotion model works.",
  "We recommend seven new strategies, including a Campus Trade-In programme, an Apple Upgrade subscription, regional festival campaigns and personalised offers in the Apple Store app.",
]));

// 1 Introduction
add(H1("1. Introduction and Methodology"));
add(H2("1.1 Brand and product"));
add(P("Apple Inc. designs smartphones, personal computers, tablets, wearables and services. The **iPhone** is its flagship product and is central to its premium positioning in India. The iPhone is not one of the categories in the course list, but it was assigned to our group on the professor’s advice. It is a strong case for marketing analysis because Apple competes almost entirely on brand equity, design and ecosystem rather than on price."));
add(P("The current line-up was refreshed in September 2026 with the **iPhone 18 Pro and iPhone 18 Pro Max**. Their headline upgrades are the first variable-aperture main camera on an iPhone (f/1.48 to f/4.0) and the longest battery life of any iPhone (up to 45 hours of video playback on the Pro Max). In India, the iPhone 18 Pro was launched at ₹1,64,900 for the 256 GB model."));
add(H2("1.2 Objectives"));
add(numbered("obj", [
  "Compile the most recent print and audio-visual advertising for the iPhone and its competitors, and compare their target profiles, positioning, media choices and overall effectiveness (Part A).",
  "Identify the brands in the field, the types of consumer and trade promotions they use, and the impact of Apple’s schemes in India (Part B).",
  "Give our views on how useful these schemes are, track forthcoming schemes, and propose promotional strategies.",
]));
add(H2("1.3 Methodology"));
add(table(["Component", "Source of data", "What we did"], [
  ["Part A: AD Analysis", "Thirteen ads and campaign pages from Apple, Samsung, OnePlus and Xiaomi, released between Feb and Sep 2026 (iSpot.tv, YouTube, OnePlus India, trade press)", "Watched and logged each ad, coded it for target, appeal, execution style, positioning basis and media, then scored effectiveness on six criteria"],
  ["Part B: Tracing Promotions", "Primary: our group’s store visit and interactions at the point of sale.\nSecondary: Apple India, Counterpoint Research, retailer and press sources", "Mapped every consumer and trade scheme, its mechanism and its target, gathered impact data, and assessed usefulness"],
], [2100, 3900, 3638], { firstColTint: true }));
add(caption("Table 1.1: Research design"));
add(P("**Scope and limitations.** Several of the Apple and Samsung TV spots were created for the US market, where Apple concentrates its national TV buying. We include them because they are the brands’ most recent global creative and are also distributed in India through YouTube and social channels. Effectiveness scores are the group’s qualitative judgement. Public data on spend and sales lift for individual ads is limited."));

// ===================== PART A =====================
add(new Paragraph({ pageBreakBefore: true, spacing: { before: 3600, after: 360 }, alignment: AlignmentType.CENTER, children: [new ImageRun({ type: "png", data: img("apple_black.png"), transformation: { width: 44, height: 53 }, altText: { title: "Apple", description: "Apple logo", name: "apple-A" } })] }));
add(new Paragraph({ alignment: AlignmentType.CENTER, spacing: { after: 120 }, children: [run("PART A", { size: 22, color: MUTED, bold: true, characterSpacing: 60 })] }));
add(new Paragraph({ heading: HeadingLevel.HEADING_1, alignment: AlignmentType.CENTER, border: {}, children: [run("AD Analysis", { size: 56 })] }));
add(P("A comparison of the iPhone’s latest advertising with its competitors’ on four dimensions: campaign target profile, message execution and positioning, media selection, and overall effectiveness."));
add(callout("Compile the most recent year’s print and audio-visual advertising from all competitors within the specified product category, and conduct a comparative analysis on target profile, positioning, media selection and overall effectiveness. (Project brief)"));

// 2 Category context
add(H1("2. Category and Competitive Context"));
add(P("India is the world’s second-largest smartphone market, but in 2026 it is under pressure. Record memory costs forced price hikes, and Counterpoint reports that shipments **fell 11% year on year in Q2 2026**. Vivo (21%), Samsung (16%), OPPO (16%) and Xiaomi (13%) lead by volume. Apple’s strength is value: it reached a **28% value share in 2025**, its highest ever in India. This split shapes the advertising. Volume brands have to fight for attention with humour and price, while Apple can afford to talk only about the product."));
add(figure("chart_price.png", 1600, 600));
add(caption("Figure 2.1: The four advertised hero models span an 8× price range. Apple and Samsung compete head-on in the premium tier, while OnePlus and Xiaomi play in the mass-premium tier below ₹25,000."));
add(table(["Brand", "Hero product advertised", "Price tier (India)", "Core brand promise"], [
  ["Apple", "iPhone 18 Pro / Pro Max, iPhone 17", "Super-premium (₹1.6 lakh+)", "Pro-grade camera, battery and privacy in a seamless ecosystem"],
  ["Samsung", "Galaxy S26 Ultra, Galaxy Z Fold 8 (new “wide” shape)", "Premium (₹1.4 lakh+)", "Innovation firsts: Privacy Display, Galaxy AI, foldable form factors"],
  ["OnePlus", "OnePlus N6", "Mass-premium (₹22,999)", "Big battery and speed at an accessible price"],
  ["Xiaomi", "Redmi Note 15 Special Edition", "Mass-premium (₹19,999)", "Premium look (vegan leather), camera and durability for less"],
], [1500, 2900, 2200, 3038], { firstColTint: true }));
add(caption("Table 2.1: Competitor set chosen for the AD Analysis"));

// 3 Ad inventory
add(H1("3. Advertising Inventory (2026)"));
add(P("The following ads were compiled for analysis. All were released in the last twelve months, in line with the brief’s requirement to use the most recent year’s advertising."));
add(table(["#", "Brand", "Ad / campaign", "Format", "Key message"], [
  ["A1", "Apple", "iPhone 18 Pro: “Our First Variable Aperture”", "TV spot (iSpot)", "Pro camera control: f/1.48 to f/4.0 aperture for light and depth"],
  ["A2", "Apple", "iPhone 18 Pro: “Longest Battery Life”", "TV spot (iSpot)", "Longest battery life in an iPhone, up to 45 hrs of video"],
  ["A3", "Apple", "iPhone 18 Pro: “new trick” featuring ROSÉ (Shot on iPhone)", "TV / 35-sec online, music video", "A pop music video directed by Dave Meyers, shot entirely on 30+ iPhone 18 Pros"],
  ["A4", "Apple", "Privacy on iPhone: “Safari Helps Block Data Trackers”", "Online film + OOH + digital", "Trackers shown as chrome-suited stalkers that vanish when you switch to Safari"],
  ["A5", "Apple", "iPhone 17: “Charge Quickly When You Need To”", "YouTube film", "Fast charging: 50% in about 20 minutes"],
  ["S1", "Samsung", "Galaxy S26 Ultra: “Privacy Display”", "TV spot (iSpot) + NCAA March Madness series", "World’s-first Privacy Display hides your screen from people next to you"],
  ["S2", "Samsung", "Galaxy S26 Ultra: “More honest about what you like” (Yokohama Ryusei)", "TV commercial (Japan, full version)", "Emotional, celebrity-led lifestyle story for the S26 Ultra"],
  ["S3", "Samsung", "Galaxy Z Fold 8: “All New Shape”", "TV spot (iSpot)", "A new, wider foldable form factor for media and multitasking"],
  ["S4", "Samsung India", "Galaxy S26 Ultra Privacy Display ft. Harleen Deol (Cheil India × OpraahFx)", "Digital film", "Even the coach notices everything except the player’s screen"],
  ["O1", "OnePlus", "OnePlus N6: “The Missing N” ft. Himesh Reshammiya", "Podcast-style digital film + launch page", "Himesh avoids the letter N, revealing the N6: 8,000 mAh, 120 Hz, IP65"],
  ["X1", "Xiaomi", "Redmi Note 15 SE: “Kitchen Chaos” ft. Sanjeev Kapoor (OML)", "Digital ad film", "Durability and slim design tortured in a kitchen. “Cooked, sir.”"],
], [520, 1100, 3200, 1900, 2918]));
add(caption("Table 3.1: Ad inventory. Source links are listed in Appendix A."));

// 4 Target profile
add(H1("4. Campaign: Target Profile"));
add(P("We profile each brand’s campaign by demographics, psychographics, the stage of the buyer journey it targets, and the core need it addresses."));
add(H2("4.1 Apple (iPhone)"));
add(bullets([
  "**Demographics:** 18–45, urban, upper-middle and high income. Students reach it through financing and family purchase.",
  "**Psychographics:** creators, music and pop-culture fans (ROSÉ, a global K-pop star), privacy-conscious professionals, and people who value design and simplicity.",
  "**Two core segments:** (1) **existing iPhone owners** on an older model, whom the battery, charging and camera ads remind to upgrade, and (2) **Android switchers**, whom the privacy ad targets by showing rival browsers as intrusive.",
  "**Need addressed:** self-expression (camera), reliability (battery, charging) and trust (privacy).",
]));
add(H2("4.2 Samsung (Galaxy)"));
add(bullets([
  "**Demographics:** 18–40, premium Android buyers. The NCAA series targets college-age Gen Z.",
  "**Psychographics:** early adopters who want the newest technology first, commuters and flyers in public spaces, sports fans.",
  "**Localised targeting:** a cricketer (Harleen Deol) in India and an actor (Yokohama Ryusei) in Japan, showing that Samsung tailors celebrities to each market.",
  "**Need addressed:** privacy in public, productivity and novelty (foldables).",
]));
add(H2("4.3 OnePlus (N6)"));
add(bullets([
  "**Demographics:** 18–28, Gen Z and young first-jobbers, price band ₹20–25k.",
  "**Psychographics:** meme-literate, nostalgic for Bollywood music, heavy social media users.",
  "**Need addressed:** a battery that lasts all day for streaming and gaming, at an affordable price.",
]));
add(H2("4.4 Xiaomi (Redmi Note 15 SE)"));
add(bullets([
  "**Demographics:** 20–35, value-seeking young adults and families in metros and Tier 2/3 cities.",
  "**Psychographics:** practical, look for a premium look at a budget price, trust a familiar celebrity (Sanjeev Kapoor) to vouch for the product.",
  "**Need addressed:** durability in everyday chaos, a slim and stylish design, and a good camera.",
]));
add(tblCaption("Table 4.1: Target profile comparison"));
add(table(["Dimension", "Apple", "Samsung", "OnePlus", "Xiaomi"], [
  ["Core age", "18–45", "18–40", "18–28", "20–35"],
  ["Income", "High / upper-middle", "High / upper-middle", "Middle", "Middle / lower-middle"],
  ["Lifestyle cue", "Creators, music, privacy", "Tech-firsts, sport, commuting", "Memes, nostalgia, gaming", "Home, family, practicality"],
  ["Journey stage", "Upgrade + switch", "Switch + upgrade", "Trial / first premium-ish", "Trial / replacement"],
  ["Primary need", "Expression, reliability, trust", "Privacy, novelty", "Battery, value", "Durability, value"],
], [1638, 2000, 2000, 2000, 2000], { firstColTint: true }));

// 5 Message execution
add(H1("5. Message Execution and Positioning Strategies"));
add(P("We analyse each campaign by its **creative idea**, **appeal** (rational or emotional), **execution style**, and **positioning basis**: attribute, benefit, user, competitor or category."));

add(H2("5.1 Apple: “Show the benefit, let the product be the hero”"));
add(P("Apple’s 2026 iPhone ads follow a strict pattern. Each spot makes **one benefit** visible in a single, simple scene with minimal copy, a clean white or black frame, and the Apple logo as the only sign-off. There is no price, no offer and no spec sheet."));
add(bullets([
  "**A1 Variable Aperture** is an attribute-to-benefit demonstration. A camera feature normally reserved for professional cameras is turned into a visible effect, with brighter low-light shots and creamier depth. It positions the iPhone as a professional camera in your pocket.",
  "**A2 Longest Battery Life** is a rational, problem-solution execution. The claim “longest battery life in an iPhone” is a self-referential superlative. Apple competes with its own older models, which suits its upgrade target.",
  "**A3 “new trick” featuring ROSÉ** is the hero creative. The Shot on iPhone platform proves the camera by using it, with a full music video directed by Dave Meyers on 30+ iPhone 18 Pros. It uses an emotional, entertainment-led execution with celebrity borrowed interest, while the behind-the-scenes cuts keep it grounded in the product.",
  "**A4 Safari Privacy** uses humorous metaphor and implied comparison. Trackers become chrome-suited stalkers, a sly nod to Chrome. Privacy, an invisible and abstract benefit, becomes concrete and memorable. This is competitive positioning without naming the competitor.",
  "**A5 Fast Charging** is a slice-of-life demonstration of a functional benefit (50% in about 20 minutes) that removes a common anxiety.",
]));
add(callout("**Apple’s positioning statement (as inferred from the ads):** For people who care about how things are made, the iPhone is the premium smartphone that just works, with a professional camera, all-day battery and built-in privacy, because Apple designs the hardware, software and services together."));

add(H2("5.2 Samsung: “Firsts and features, personalised by market”"));
add(bullets([
  "**S1/S4 Privacy Display** is a feature-led demonstration with comedic tension: people trying to peek at a screen. It claims a world-first, which makes this the most directly differentiating message in the set. The Indian version with Harleen Deol (“the coach notices everything except the screen”) localises the insight through cricket.",
  "**S2 Yokohama Ryusei (Japan)** is an emotional, celebrity lifestyle execution (“more honest about what you like”). It shows Samsung matching Apple’s emotional storytelling in markets where Apple is dominant.",
  "**S3 All New Shape (Z Fold 8)** is innovation and category positioning. Samsung leads the conversation on form factor, a field Apple has only just entered with its foldable.",
  "Privacy is now a **contested claim**. Apple frames privacy as software and trust (Safari). Samsung frames it as hardware you can see (Privacy Display).",
]));

add(H2("5.3 OnePlus: “Nostalgia + meme culture”"));
add(bullets([
  "**O1 The Missing N** is a teaser-and-reveal built on a podcast format. Himesh Reshammiya, whose songs live on as internet memes, avoids saying the letter N until the OnePlus N6 is revealed.",
  "The appeal is humour and nostalgia, with the rational payload (8,000 mAh battery, 45 W charging, 120 Hz, IP65) delivered at the end.",
  "**Positioning:** a “never settle” performance phone at a value price, aimed at the user (Gen Z).",
]));

add(H2("5.4 Xiaomi: “Torture-test with a trusted face”"));
add(bullets([
  "**X1 Kitchen Chaos** puts the Redmi Note 15 SE through chillies, water splashes and chaos during a dinner service, run by chef Sanjeev Kapoor. It closes with “Cooked, sir.”",
  "The execution combines a demonstration with a testimonial from a trusted, family-friendly celebrity, plus humour.",
  "**Positioning:** a premium look (slim, vegan leather) and durability at an affordable price, a value-for-money proposition.",
]));

add(tblCaption("Table 5.1: Message execution matrix"));
add(table(["", "Apple", "Samsung", "OnePlus", "Xiaomi"], [
  ["Creative idea", "One benefit, made visible", "World-first features in social situations", "Missing-letter teaser", "Kitchen torture test"],
  ["Appeal", "Rational + emotional (aspiration)", "Rational + humour", "Humour + nostalgia", "Humour + rational"],
  ["Execution style", "Product demo, Shot on iPhone, metaphor", "Demo, celebrity, sports", "Celebrity, podcast format", "Celebrity testimonial + demo"],
  ["Positioning basis", "Benefit + quality (premium)", "Attribute (innovation firsts)", "User (Gen Z) + value", "Value + durability"],
  ["Competitor reference", "Implied (Chrome trackers)", "Implied (others lack Privacy Display)", "None", "None"],
  ["Price / offer in ad", "Never", "Rarely (offers in retail)", "Launch price stated", "Launch price stated"],
  ["Tone", "Calm, confident, minimal", "Playful, energetic", "Irreverent, viral", "Comic, family-friendly"],
], [1638, 2000, 2000, 2000, 2000], { firstColTint: true }));
add(H2("5.5 Perceptual map"));
add(P("Plotting the four brands on **price premium** (vertical) against **emotional vs. functional** advertising (horizontal) shows Apple alone in the high-premium, emotionally led quadrant. Samsung sits in the high-premium, feature-led quadrant. OnePlus and Xiaomi cluster in the value tier, using humour to make functional claims memorable."));
add(table(["", "Functional / feature-led", "Emotional / brand-led"], [
  ["High price premium", "Samsung (Privacy Display, Fold 8)", "Apple (ROSÉ, Shot on iPhone, privacy metaphor)"],
  ["Value tier", "Xiaomi (durability demo)", "OnePlus (nostalgia, memes)"],
], [2400, 3619, 3619], { firstColTint: true }));
add(caption("Table 5.2: Perceptual map of 2026 smartphone advertising"));

// 6 Media
add(H1("6. Media Selection to Reach the Target Audience"));
add(P("Media choices follow directly from each brand’s target profile and budget. Apple and Samsung buy reach and prestige. OnePlus and Xiaomi buy shareability and engagement."));
add(table(["Medium", "Apple", "Samsung", "OnePlus", "Xiaomi"], [
  ["National TV", "Heavy (US network and sports, tracked by iSpot)", "Heavy (TV + NCAA March Madness)", "None", "Limited"],
  ["YouTube / OTT", "Official channel films, pre-roll", "Official channel, country channels", "Launch films", "Ad film"],
  ["Instagram / short video", "Cut-downs, artist channels (ROSÉ)", "Influencers (Haley Baylee)", "Primary: 2.1 Mn views, 341k engagements", "Primary: Reels-first edits"],
  ["OOH / billboards", "Yes (Safari privacy, Shot on iPhone)", "Yes (launch)", "Limited", "Limited"],
  ["Celebrity / culture", "ROSÉ × Dave Meyers music video", "Boozer twins, Harleen Deol, Yokohama Ryusei", "Himesh Reshammiya", "Sanjeev Kapoor"],
  ["Owned & retail", "Apple Stores, Apple Store app, apple.com", "Samsung.com, Samsung Experience Stores", "oneplus.in launch page, Amazon", "mi.com, e-commerce"],
], [1638, 2000, 2000, 2000, 2000], { firstColTint: true }));
add(caption("Table 6.1: Media mix by brand"));
add(H2("6.1 Observations"));
add(bullets([
  "**Apple earns media.** A ROSÉ music video is both content and advertising: fans stream it, and the press covers it as entertainment news. This multiplies reach far beyond paid placements.",
  "**Samsung borrows passion points.** Sports properties (NCAA, cricket) give it repeated exposure across a season, which suits a feature that needs to be demonstrated many times.",
  "**Challengers go digital-first.** OnePlus’s podcast format and Xiaomi’s comic film are built for Instagram Reels and YouTube Shorts, where Gen Z spends its time and costs per view are low.",
  "**Retail is a medium too.** In India, Apple’s own stores and the Apple Store app act as owned media. This links Part A to the promotions traced in Part B.",
]));

// 7 Effectiveness
add(H1("7. Overall Effectiveness of the Ads"));
add(P("We assessed each brand’s campaign on six criteria drawn from standard ad evaluation frameworks (AIDA and brand linkage). Each criterion is scored from 1 (weak) to 5 (excellent)."));
add(tblCaption("Table 7.1: Effectiveness scorecard (group assessment)"));
add(table(["Criterion", "Apple", "Samsung", "OnePlus", "Xiaomi"], [
  ["Attention / stopping power", "5", "4", "5", "4"],
  ["Message clarity", "5", "5", "3", "4"],
  ["Brand linkage", "5", "4", "4", "4"],
  ["Differentiation", "4", "5", "3", "3"],
  ["Persuasion / purchase intent", "4", "4", "4", "4"],
  ["Fit with brand positioning", "5", "4", "4", "4"],
  ["**Total (out of 30)**", "**28**", "**26**", "**23**", "**23**"],
], [3238, 1600, 1600, 1600, 1600], { firstColTint: true }));
add(figure("chart_scores.png", 1600, 600, 4.2));
add(caption("Figure 7.1: Apple leads on consistency and brand linkage. Samsung leads on differentiation."));
add(H2("7.1 Brand-by-brand verdict"));
add(bullets([
  "**Apple (28/30):** Every ad is unmistakably Apple. The single-benefit discipline makes messages easy to recall, and ROSÉ’s “new trick” extends reach into youth culture. Weak spot: battery and charging claims are category-generic.",
  "**Samsung (26/30):** Privacy Display is the clearest and most differentiated claim in the whole set, and local celebrities raise its relevance. Brand linkage is slightly weaker because the executions vary in style across markets.",
  "**OnePlus (23/30):** High stopping power and proven engagement (2.1 Mn views, 341k engagements), but the joke can overshadow the product.",
  "**Xiaomi (23/30):** Sanjeev Kapoor builds trust and the demo is clear, but the torture-test format is a familiar category convention and does little to differentiate the brand.",
]));
add(H2("7.2 Learnings from Part A"));
add(numbered("learnA", [
  "**Premium brands sell the product, not the price.** Neither Apple nor Samsung mentions price in its ads. Value brands state it upfront.",
  "**Privacy is becoming a battleground.** Apple should own it on trust (software, ecosystem) before Samsung’s hardware privacy claim becomes the category reference.",
  "**Culture is media.** The ROSÉ campaign shows that entertainment-grade content can do the work of paid media.",
  "**India-specific creative is a gap for Apple.** Samsung, OnePlus and Xiaomi all used Indian celebrities and cultural codes in 2026. Apple’s creative is global, a gap we address in Part B’s recommendations.",
]));

// ===================== PART B =====================
add(new Paragraph({ pageBreakBefore: true, spacing: { before: 3600, after: 360 }, alignment: AlignmentType.CENTER, children: [new ImageRun({ type: "png", data: img("apple_black.png"), transformation: { width: 44, height: 53 }, altText: { title: "Apple", description: "Apple logo", name: "apple-B" } })] }));
add(new Paragraph({ alignment: AlignmentType.CENTER, spacing: { after: 120 }, children: [run("PART B", { size: 22, color: MUTED, bold: true, characterSpacing: 60 })] }));
add(new Paragraph({ heading: HeadingLevel.HEADING_1, alignment: AlignmentType.CENTER, border: {}, children: [run("Tracing Promotions", { size: 56 })] }));
add(P("Based on our store visit and secondary research, this part covers the promotional activities behind the iPhone in India, both consumer-focused and trade-focused, over the last year and today."));
add(callout("Identify the various brands, the types of promotion, a brief note on schemes, their impact (facts & figures), our views on usefulness, forthcoming schemes, and ideas for potential promotional strategies. (Project brief)"));

// 8 Brands in field
add(H1("8. Brands in the Product Field"));
add(P("Apple operates in the premium smartphone and consumer electronics segment. Its main competitors use combinations of price-offs, cashback, exchange offers, EMI, launch offers and festival discounts."));
add(table(["Competitor", "Major brand strength", "Typical promotional approach"], [
  ["Samsung", "Premium Android ecosystem", "Cashback, exchange, EMI, festival offers, pre-reservation vouchers"],
  ["OnePlus", "Performance + value", "Price-offs, exchange, bundles, Amazon Prime launch discounts"],
  ["Google Pixel", "Camera + AI", "Bank offers, exchange, launch offers"],
  ["Xiaomi", "Value for money", "Discounts, flash sales, bundles"],
  ["Vivo", "Camera + premium design", "Exchange, cashback, retailer promotions"],
  ["OPPO", "Design + camera", "Discounts, financing, exchange"],
  ["**Apple**", "**Premium ecosystem + brand equity**", "**EMI, cashback, Trade In, bundles, education pricing**"],
], [2000, 3200, 4438], { firstColTint: true }));
add(caption("Table 8.1: Competitive landscape and promotional approaches"));
add(P("The key difference is that Apple competes less on absolute price and more on perceived value, ecosystem, brand equity, product experience and access to financing."));

// 9 Philosophy
add(H1keep("9. Apple’s Promotional Philosophy"));
add(callout("“Make the product more accessible without making the brand look cheaper.”", { quote: true }));
add(P("Apple and its channel partners do not permanently reduce the official iPhone price. Instead they combine trade-in value, bank cashback, No-Cost EMI and bundles. The consumer pays a lower effective price, while the headline price and the premium positioning stay protected."));
add(figure("chart_effective.png", 1600, 420));
add(caption("Figure 9.1: Stacked offers reduce the effective price of the iPhone 18 Pro by about 35% while the list price stays unchanged."));
add(table(["Type", "Tools used for iPhone"], [
  ["Consumer promotions", "Cashback, No-Cost EMI, exchange / Trade In, education pricing, bundles, limited-period offers"],
  ["Trade / channel promotions", "Retailer incentives, bank partnerships, channel-specific offers, festival campaigns, point-of-sale visibility"],
  ["Experiential promotion", "Apple Store demos, Today at Apple sessions, Personal Setup, Genius Bar"],
  ["Digital promotion", "Apple Store app, personalised recommendations, launch communications"],
], [2800, 6838], { firstColTint: true }));
add(caption("Table 9.1: Types of promotion used by Apple"));

// 10 Consumer promotions
add(H1("10. Consumer Promotions: A Note on Each Scheme"));
add(H2("10.1 No-Cost EMI"));
add(P("**Mechanism:** Apple India offers up to six months of No-Cost EMI with eligible banks, and retail partners offer longer tenures. Instead of paying the full price upfront, the customer pays in instalments. **Target:** young professionals, students, upgraders. **Significance:** it shifts the buyer’s reference point from the total price to a manageable monthly payment. This payment framing raises conversion without cutting the headline price."));
add(H2("10.2 Instant bank cashback"));
add(P("**Mechanism:** instant cashback of up to ₹15,000 with eligible American Express, Axis Bank and ICICI Bank cards, depending on the product. For example, ₹7,000 off a ₹1,00,000 product brings the effective spend to ₹93,000. **Objectives:** stimulate purchase, increase conversion and share the cost with banking partners."));
add(H2("10.3 Apple Trade In"));
add(P("**Journey:** old device → valuation → trade-in credit → new Apple purchase. **For the consumer:** a lower effective price and no hassle reselling the old phone. **For Apple:** faster replacement cycles, less switching to competitors and higher customer lifetime value. Trade In works as both a sales promotion and a retention tool."));
add(H2("10.4 Education promotion"));
add(P("Apple’s 2026 College Student Offer in India ran from **16 July to 24 September 2026**. It paired qualifying Macs with AirPods and iPads with Apple Pencil. **Logic:** acquire customers early in life, so their future iPhone, Watch and services purchases raise lifetime value."));
add(H2("10.5 Bundling"));
add(P("Apple adds value through bundles instead of price cuts. This raises perceived value, drives accessory adoption, brings customers into the ecosystem and protects the premium image."));
add(H2("10.6 Festival promotions"));
add(P("Diwali, Dussehra, Navratri, Republic Day, New Year and big e-commerce sale events are high-intent windows. Authorised retailers and marketplaces run bank offers, cashback, exchange bonuses and EMI on iPhones, so Apple’s promotions extend well beyond its own stores."));
add(tblCaption("Table 10.1: Consumer schemes at a glance"));
add(table(["Scheme", "Mechanism", "Primary target", "Objective"], [
  ["No-Cost EMI", "Up to 6 months (Apple), longer at retail", "Students, young professionals", "Reduce affordability barrier"],
  ["Bank cashback", "Up to ₹15,000 instant", "Card holders, upgraders", "Immediate monetary benefit"],
  ["Trade In", "Credit for old device", "Existing iPhone / Android users", "Upgrade + retention"],
  ["Education offer", "Free AirPods / Pencil with Mac / iPad", "Students, educators", "Early ecosystem entry"],
  ["Bundling", "Value-add accessories", "New ecosystem users", "Perceived value, cross-sell"],
  ["Festival offers", "Stacked retailer + bank deals", "Mass premium buyers", "Capture seasonal intent"],
], [1900, 2900, 2500, 2338], { firstColTint: true }));

// 11 Trade promotions
add(H1("11. Trade and Channel Promotions"));
add(P("Apple’s distribution runs through its own stores, the Apple Online Store, authorised retail partners and e-commerce platforms. Each channel is a separate promotional touchpoint."));
add(table(["Channel", "Role", "Typical promotional activity"], [
  ["Apple-owned stores", "Experience + direct sales", "Demonstrations, financing, Trade In, service"],
  ["Authorised retailers (Reliance Digital, Croma, Imagine etc.)", "Reach + conversion", "Festival offers, cashback, EMI, exchange"],
  ["E-commerce (Amazon, Flipkart)", "Scale + convenience", "Bank offers, limited-period deals, exchange"],
  ["Banks", "Financing partner", "Cashback and EMI programmes"],
], [3200, 2400, 4038], { firstColTint: true }));
add(caption("Table 11.1: Channel promotion map"));
add(H2("11.1 Retail partner example: Reliance Digital"));
add(P("Reliance Digital’s **“All About Apple” Harvest Festival Sale (10–15 January 2026)** combined special pricing, instant discounts, cashback, long-tenure No-Cost EMI and exchange benefits on Apple products. It shows the split clearly: **Apple keeps brand-level price discipline, while the retailer runs the tactical deal.**"));
add(H2("11.2 iPhone launch promotions"));
add(P("New launches are high-intent windows. Around the iPhone 17 launch, major retail channels offered cashback of up to ₹6,000 on the iPhone 17 and up to ₹4,000 on Pro models. For the iPhone 18 Pro in September 2026, stacked exchange, exchange-bonus and bank offers through Apple’s India retail partners brought the 256 GB model to about **₹1,07,900 against a list price of ₹1,64,900**."));
add(H2("11.3 Bank partnerships"));
add(P("This is a three-way ecosystem of **Apple ↔ Bank ↔ Consumer**. Banks gain card spend and EMI volume, Apple gains conversion, and consumers gain cashback or financing. It works especially well for high-ticket technology because it removes the cash-flow barrier without a permanent price cut."));
add(tblCaption("Table 11.2: Consumer promotion vs trade promotion"));
add(table(["Aspect", "Consumer promotion", "Trade / channel promotion"], [
  ["Target", "End customer", "Retailer / channel"],
  ["Examples", "Cashback, EMI, exchange", "Retail schemes, channel incentives"],
  ["Objective", "Increase consumer purchase", "Increase channel push and visibility"],
  ["Time horizon", "Short / medium term", "Short / medium term"],
  ["Apple example", "Trade In", "Retail partner festival campaign"],
  ["Main benefit", "Conversion", "Distribution and visibility"],
], [2400, 3619, 3619], { firstColTint: true }));

// 12 Experiential & digital
add(H1keep("12. Experiential, Retail and Digital Promotion"));
add(H2("12.1 The Apple Store as a promotional medium"));
add(P("Apple Stores offer product demos, Specialist help, Personal Setup, the Genius Bar and free **Today at Apple** sessions on photography, coding and Apple Intelligence. Apple sells an experience rather than just a device."));
add(callout("Awareness → Experience → Demonstration → Purchase → Service → Loyalty"));
add(H2("12.2 Retail expansion"));
add(P("By February 2026 Apple had opened its **sixth Indian store, at Borivali, Mumbai**, adding to its stores in Mumbai, Delhi, Bengaluru, Pune and Noida. Physical stores improve trial, education, service access and direct customer engagement. Retail expansion is a long-term promotional investment as much as a distribution decision."));
add(H2("12.3 Digital promotion"));
add(P("Apple launched the **Apple Store app in India in January 2025**. It supports product discovery, personalised recommendations, purchase options, Trade In information, financing and personal support. This marks a shift from mass communication to personalised digital retailing."));

// 13 Impact
add(H1keep("13. Impact of the Schemes: Facts and Figures"));
add(table(["Indicator", "Figure", "Source"], [
  ["Apple value share, India smartphones (2025)", "28%, highest ever", "Counterpoint Research"],
  ["India smartphone market growth (2025)", "+1% volume, +8% value", "Counterpoint Research"],
  ["Top-shipped model in India (2025)", "iPhone 16", "Counterpoint Research"],
  ["India smartphone market (Q2 2026)", "−11% YoY volume (memory-cost price hikes)", "Counterpoint Research"],
  ["iPhone 18 Pro effective price with offers", "₹1,07,900 vs ₹1,64,900 list (≈35% lower)", "Business Today, Sep 2026"],
  ["Max. instant bank cashback", "Up to ₹15,000", "Apple India – Ways to Buy"],
  ["Apple-owned stores in India (Feb 2026)", "6", "Apple Newsroom"],
], [3800, 3438, 2400], { firstColTint: true }));
add(caption("Table 13.1: Impact indicators"));
add(P("Counterpoint credits premiumisation, **festival-led promotions** and channel expansion for Apple’s growth. In a market that is shrinking by volume, Apple’s financing-led promotions let it keep gaining value share without starting a price war."));

// 14 Views on usefulness
add(H1keep("14. Our Views on the Usefulness of the Schemes"));
add(H2("14.1 Promotion is not the same as discount"));
add(table(["Approach", "Path to purchase"], [
  ["Traditional", "Product → Discount → Purchase"],
  ["Apple", "Product → Financing + Exchange + Cashback + Bundle + Experience → Purchase"],
], [2400, 7238], { firstColTint: true }));
add(P("Apple stimulates demand while protecting brand equity, because the consumer receives value through financing, trade-in or added products rather than through a visible cut to the core product’s price."));
add(tblCaption("Table 14.1: Effectiveness evaluation of each tool"));
add(table(["Promotional tool", "Effectiveness", "Reason"], [
  ["No-Cost EMI", "Very high", "Removes the affordability barrier"],
  ["Cashback", "High", "Immediate monetary benefit"],
  ["Trade In", "Very high", "Lowers effective price and drives upgrades"],
  ["Education offer", "High", "Builds loyalty to the ecosystem early"],
  ["Bundling", "High", "Raises perceived value"],
  ["Festival promotions", "Very high", "Captures periods of high purchase intent"],
  ["Apple Store experience", "Very high", "Creates product differentiation"],
  ["Digital personalisation", "High", "Improves targeting"],
  ["Direct price discount", "Low / moderate", "Risks weakening premium positioning"],
], [3000, 2000, 4638], { firstColTint: true }));
add(H2("14.2 Where the schemes fall short"));
add(bullets([
  "**Complexity:** stacked offers depend on specific cards, devices and channels, and many buyers do not realise how much they could save.",
  "**Channel dependence:** the deepest deals sit with retailers and marketplaces, so Apple controls less of the end experience.",
  "**Limited Indian cultural presence:** competitors localise their creative and their offers, while Apple’s promotions remain largely transactional.",
]));

// 15 Forthcoming
add(H1keep("15. Forthcoming Schemes and Opportunities"));
add(bullets([
  "**Diwali / festive season (Oct–Nov 2026):** the first festive cycle for the iPhone 18 Pro. Expect cashback, exchange bonuses, EMI and bundles through retailers and marketplaces.",
  "**New launches:** Trade In bonuses for the launch period, early financing and accessory bundles.",
  "**Student season:** education pricing and Mac/iPad bundles. The 2026 offer ended on 24 September.",
  "**Wedding and gifting season:** premium gifting positioning for iPhone, Apple Watch and AirPods.",
  "**Major e-commerce events:** coordinated bank and exchange offers through channel partners.",
]));

// 16 Recommendations
add(H1("16. Recommended Promotional Strategies"));
add(P("These recommendations draw on both parts of the report. They aim to close the gaps found in Part A (Indian cultural relevance and the contested privacy claim) while keeping to Apple’s rule of avoiding visible discounts."));
add(table(["#", "Strategy", "What it is", "Objective"], [
  ["1", "Student Ecosystem Starter Pack", "MacBook or iPad + AirPods (+ AppleCare+) on bundled financing", "Acquire early, raise lifetime value"],
  ["2", "“Upgrade on Campus” Trade-In", "On-campus valuation days with trade-in credit, EMI help and education benefits", "Affordability + Android switching"],
  ["3", "Apple Upgrade Subscription (India)", "Monthly plan with the option to upgrade every 12/24 months", "Faster replacement, retention, predictable revenue"],
  ["4", "Regional Festival Campaigns", "Shot on iPhone stories for Diwali, Durga Puja, Onam, Pongal, Baisakhi and Ganesh Chaturthi", "Indian cultural relevance (the Part A gap)"],
  ["5", "Ecosystem Cross-Sell", "Journey iPhone → Watch → AirPods → Mac → iPad → Services, with loyalty credit", "Complete the ecosystem"],
  ["6", "Experience-Based Promotions", "Photography, creator, AI and coding workshops tied to the iPhone 18 Pro camera", "Turn experience into purchase"],
  ["7", "Personalised offers in the Apple Store app", "Upgrade offers for old iPhones, ecosystem offers for Mac-only users, Trade In nudges", "Better targeting, less offer complexity"],
], [500, 2500, 4100, 2538]));
add(caption("Table 16.1: Recommended strategies"));
add(H2("16.1 Integrating advertising and promotion"));
add(P("Our biggest recommendation connects Part A and Part B. Apple should run an **India “Shot on iPhone” festive campaign** that features Indian creators filming a local festival on the iPhone 18 Pro’s variable-aperture camera. It should carry the line “Available with No-Cost EMI and Trade In” at retail and in the app, never in the hero film. This gives Apple the cultural relevance its competitors already have, while keeping the price message in the channel where it belongs."));
add(callout("Brand equity → Premium positioning → Controlled promotions (EMI + cashback + Trade In + bundles + education) → Lower effective cost → Higher accessibility → Higher conversion → Ecosystem adoption → Higher customer lifetime value"));

// 17 Conclusion
add(H1("17. Key Findings and Conclusion"));
add(H2("17.1 Key findings"));
add(bullets([
  "Apple’s 2026 iPhone ads are single-benefit, product-as-hero demonstrations that never mention price. Its competitors either match it on features (Samsung) or compete on humour and value (OnePlus, Xiaomi).",
  "Apple wins on brand linkage and consistency. Samsung wins on differentiation, particularly by challenging Apple’s privacy positioning.",
  "Apple does not rely on permanent price reductions. Financing, Trade In and bank partnerships do the affordability work.",
  "Retail partners and festivals carry the tactical promotions, so Apple’s brand stays premium.",
  "Apple’s strongest advantage is the combined ecosystem of product, retail, financing, service and brand experience.",
]));
add(H2("17.2 Conclusion"));
add(P("The iPhone shows how advertising and sales promotion can work as two halves of one strategy. The advertising builds desire and premium perception through craft, culture and clear benefits. The promotions remove the affordability barrier through EMI, cashback, Trade In and bundles, mostly delivered through partners. In a price-sensitive market where smartphone volumes are falling, this combination helped Apple reach its highest-ever value share in India."));
add(callout("“Increase affordability, not perceived cheapness.”", { quote: true }));

// References
add(H1("References"));
const refs = [
  ["Apple India – Ways to Buy", "https://www.apple.com/in/shop/ways-to-buy/"],
  ["Apple Trade In – India", "https://www.apple.com/in/shop/trade-in/"],
  ["Apple Education Store – India", "https://www.apple.com/in-edu/store/"],
  ["Apple College Student Offer 2026 – Terms", "https://www.apple.com/in-edu/shop/back-to-school/terms-conditions"],
  ["Apple India Retail", "https://www.apple.com/in/retail/"],
  ["Apple Newsroom – Apple Store app launches in India (Jan 2025)", "https://www.apple.com/in/newsroom/2025/01/apple-launches-apple-store-app-in-india/"],
  ["Apple Newsroom – Apple Borivali opens (Feb 2026)", "https://www.apple.com/in/newsroom/2026/02/apple-borivali-opens-in-mumbai-this-thursday-february-26/"],
  ["Apple – iPhone 18 Pro", "https://www.apple.com/iphone-18-pro/"],
  ["Counterpoint Research – India smartphone market share", "https://www.counterpointresearch.com/insights/india-smartphone-share"],
  ["MacRumors – iPhone 18 Pro Max battery life (Sep 2026)", "https://macrumors.com/2026/09/09/iphone-18-pro-max-battery/"],
  ["MacRumors – Apple teams up with ROSÉ for iPhone 18 Pro camera ad (Sep 2026)", "https://www.macrumors.com/2026/09/18/apple-iphone-18-pro-camera-ad/"],
  ["iPhone in Canada – ROSÉ “new trick” shot on iPhone 18 Pro", "https://www.iphoneincanada.ca/2026/09/18/apple-shares-roses-new-trick-music-video-shot-on-iphone-18-pro/"],
  ["MacRumors – Apple’s new ad pitches Safari as more private than Chrome (Jun 2026)", "https://www.macrumors.com/2026/06/04/apples-ad-safari-more-private-than-chrome/"],
  ["PetaPixel – Apple explains the iPhone 18 Pro variable aperture", "https://petapixel.com/2026/09/19/apple-explains-why-the-iphone-18-pro-has-a-variable-aperture/"],
  ["91mobiles – iPhone 18 Pro India prices", "https://www.91mobiles.com/hub/iphone-18-pro-pro-max-india-prices-hikes-older-phones/"],
  ["Business Today – iPhone 18 Pro can cost ₹1,07,900 with offers (Sep 2026)", "https://www.businesstoday.in/technology/news/story/iphone-18-pro-256gb-can-cost-rs107900-in-india-how-to-unlock-rs57000-in-offers-558589-2026-09-30"],
  ["Samsung US Newsroom – Haley Baylee × Privacy Display", "https://news.samsung.com/us/team-galaxys-haley-baylee-privacy-display-samsung-galaxy-s26-ultra"],
  ["SamMobile / Sammyfans – Galaxy S26 NCAA March Madness campaign", "https://www.sammyfans.com/2026/03/10/samsung-galaxy-s26-ncaa-march-madness/amp/"],
  ["Mediainfoline – OpraahFx × Cheil India ad film ft. Harleen Deol", "https://www.mediainfoline.com/advertising/opraah-fx-executes-strategic-ad-film-for-samsung-with-cheil-india-featuring-harleen-deol"],
  ["Croma Unboxed – Galaxy S26 series India launch", "https://www.croma.com/unboxed/samsung-galaxy-s26-s26-plus-s26-ultra-launched-india-price-specifications"],
  ["Droid Life – Samsung teasing “new shape” for Galaxy Z Fold 8", "https://www.droid-life.com/2026/07/01/samsung-teasing-new-shape-for-galaxy-z-fold-8/"],
  ["Indian Television – OnePlus taps Himesh Reshammiya for N6 “Missing N” campaign", "https://indiantelevision.com/mam/oneplus-taps-himesh-reshammiya-to-launch-n6-with-missing-n-campaign/"],
  ["Smartprix – OnePlus N6 launched in India", "https://www.smartprix.com/bytes/oneplus-n6-launched-in-india-check-price-and-specifications/"],
  ["Marketech APAC – Xiaomi India “Kitchen Chaos” campaign via OML", "https://marketech-apac.com/xiaomi-india-went-through-the-kitchen-chaos-campaign-via-oml/"],
  ["Croma Unboxed – Redmi Note 15 Special Edition launch", "https://www.croma.com/unboxed/redmi-note-15-se-5g-special-edition-launched-price-specs"],
  ["Reliance Digital – All About Apple Harvest Festival Sale", "https://www.reliancedigital.in/c/resource-center/bg/all-about-apple-harvest-festival-sale"],
  ["Moneycontrol – iPhone 17 launch offers", "https://www.moneycontrol.com/technology/"],
];
refs.forEach(([t, u], i) => add(new Paragraph({
  spacing: { after: 80 }, indent: { left: 400, hanging: 400 },
  children: [run(`${i + 1}.  ${t}. `, { size: 18 }), link(u)],
})));

// Appendix
add(H1("Appendix A: Ad Source Links"));
const ads = [
  ["A1", "Apple – iPhone 18 Pro “Our First Variable Aperture”", "https://www.ispot.tv/ad/Soxq/apple-iphone-18-pro-our-first-variable-aperture"],
  ["A2", "Apple – iPhone 18 Pro “Longest Battery Life”", "https://www.ispot.tv/ad/SIJx/apple-iphone-18-pro-longest-battery-life"],
  ["A3", "Apple – iPhone 18 Pro “new trick” featuring ROSÉ", "https://www.ispot.tv/ad/SdNw/apple-iphone-18-pro-new-trick-featuring-ros"],
  ["A4", "Apple – Privacy on iPhone: Safari helps block data trackers", "https://www.youtube.com/watch?v=yswJpYiTtqM"],
  ["A5", "Apple – iPhone 17: Charge quickly with fast charging", "https://www.youtube.com/watch?v=aEhwZAFZM_E"],
  ["A6", "Apple – YouTube (additional link supplied)", "https://www.youtube.com/watch?v=m2iKbnv3Lxo"],
  ["S1", "Samsung – Galaxy S26 Ultra “Privacy Display”", "https://www.ispot.tv/ad/gfzL/samsung-galaxy-s26-ultra-privacy-display"],
  ["S2", "Samsung – Galaxy S26 Ultra TVCM ft. Yokohama Ryusei", "https://www.youtube.com/watch?v=79qG8zZ58XE"],
  ["S3", "Samsung – “All New Shape”", "https://www.ispot.tv/ad/SAaD/samsung-mobile-all-new-shape"],
  ["S5", "Samsung – YouTube (additional link supplied)", "https://www.youtube.com/watch?v=2PJkDsW_QVw"],
  ["O1", "OnePlus – N6 launch page", "https://www.oneplus.in/n6"],
  ["O1", "OnePlus × Himesh Reshammiya – N6 launch", "https://www.mediainfoline.com/alliances/oneplus-collaborates-with-himesh-reshammiya-for-the-launch-of-the-oneplus-n6"],
  ["X1", "Xiaomi – OML ad film with Sanjeev Kapoor, Redmi Note 15 SE", "https://www.mediainfoline.com/advertising/oml-launches-ad-film-with-sanjeev-kapoor-for-redmi-note-15-special-edition"],
];
add(table(["#", "Ad", "Link"], ads.map(([a, b, c]) => [a, b, c]), [600, 4200, 4838]));

// ---------- document ----------
const headerChildren = [
  new ImageRun({ type: "png", data: img("apple_black.png"), transformation: { width: 13, height: 16 },
    altText: { title: "Apple", description: "Apple logo", name: "apple-h" } }),
  run("   iPhone  ·  AD Analysis & Tracing Promotions", { size: 16, color: MUTED }),
  new TextRun({ children: ["\t"], font: FONT }),
];
if (hasIIFT) headerChildren.push(new ImageRun({ type: "png", data: img("iift_logo.png"), transformation: { width: 18, height: 18 },
  altText: { title: "IIFT", description: "IIFT logo", name: "iift-h" } }), run("  ", { size: 16 }));
headerChildren.push(run("IIFT  ·  Marketing Management", { size: 16, color: MUTED }));

const doc = new Document({
  creator: "Ashish Kumar Bajoria, Anjali Vats, Rishabh Duble, Sriya Aditi Giri",
  title: "iPhone – AD Analysis & Tracing Promotions",
  description: "Marketing Management group project, IIFT, Batch 2026–28",
  styles: {
    default: { document: { run: { font: FONT, size: 20, color: INK } } },
    paragraphStyles: [
      { id: "Heading1", name: "Heading 1", basedOn: "Normal", next: "Normal", quickFormat: true,
        run: { font: FONT, size: 34, bold: true, color: INK },
        paragraph: { spacing: { before: 120, after: 200 }, outlineLevel: 0, keepNext: true,
          border: { bottom: { style: BorderStyle.SINGLE, size: 6, color: INK, space: 6 } } } },
      { id: "Heading2", name: "Heading 2", basedOn: "Normal", next: "Normal", quickFormat: true,
        run: { font: FONT, size: 24, bold: true, color: INK },
        paragraph: { spacing: { before: 240, after: 100 }, outlineLevel: 1, keepNext: true } },
      { id: "Heading3", name: "Heading 3", basedOn: "Normal", next: "Normal", quickFormat: true,
        run: { font: FONT, size: 21, bold: true, color: MUTED },
        paragraph: { spacing: { before: 180, after: 80 }, outlineLevel: 2, keepNext: true } },
      { id: "TableText", name: "Table Text", basedOn: "Normal", run: { font: FONT, size: 17 } },
    ],
  },
  numbering: {
    config: [
      { reference: "bul", levels: [{ level: 0, format: LevelFormat.BULLET, text: "–", alignment: AlignmentType.LEFT,
        style: { paragraph: { indent: { left: 360, hanging: 260 } } } }] },
      ...["obj", "learnA"].map((r) => ({ reference: r, levels: [{ level: 0, format: LevelFormat.DECIMAL, text: "%1.",
        alignment: AlignmentType.LEFT, style: { paragraph: { indent: { left: 360, hanging: 300 } } } }] })),
    ],
  },
  sections: [
    {
      properties: { page: { size: { width: 11906, height: 16838 }, margin: { top: 1134, bottom: 1134, left: 1134, right: 1134 } } },
      children: cover(),
    },
    {
      properties: { page: { size: { width: 11906, height: 16838 }, margin: { top: 1300, bottom: 1134, left: 1134, right: 1134, header: 600, footer: 560 },
        pageNumbers: { start: 1 } } },
      headers: { default: new Header({ children: [new Paragraph({
        tabStops: [{ type: TabStopType.RIGHT, position: CW }],
        border: { bottom: { style: BorderStyle.SINGLE, size: 4, color: RULE, space: 6 } },
        children: headerChildren,
      })] }) },
      footers: { default: new Footer({ children: [new Paragraph({
        tabStops: [{ type: TabStopType.RIGHT, position: CW }],
        children: [
          run("Bajoria (42B) · Vats (39B) · Duble (57B) · Giri (64B)  ·  Batch 2026–28, Trimester I", { size: 15, color: MUTED }),
          new TextRun({ children: ["\t", PageNumber.CURRENT], font: FONT, size: 16, color: INK, bold: true }),
        ],
      })] }) },
      children: body,
    },
  ],
});

Packer.toBuffer(doc).then((b) => { fs.writeFileSync(OUT, b); console.log("wrote", OUT); });
