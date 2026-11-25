import { DemoScenario } from "../types/scenario.types";

export const DEMO_SCENARIOS: DemoScenario[] = [
  {
    id: "finance",
    category: "Quarterly Report",
    filename: "ApexGlobal_Q3_Report.pdf",
    pages: 64,
    question: "Why did European operating margins drop 14.8% in Q3?",
    document: {
      heading: "ITEM 2. MANAGEMENT DISCUSSION",
      subheading: "Regional Performance — Europe (EMEA)",
      paragraphs: [
        {
          sectionId: 1,
          label: "Page 24 • Revenue",
          text: "EMEA revenue for the quarter ended September 30 totaled $412.4M, up 3.2% year-over-year. Operating income declined 14.8% to $58.1M compared to $68.2M a year earlier.",
        },
        {
          sectionId: 2,
          label: "Page 24 • Cost Drivers",
          text: "The decline was driven primarily by $14.2M in cloud infrastructure migration costs and $6.8M in regional restructuring severance. Foreign exchange movements against the Euro and GBP reduced margins by 110 basis points.",
          highlight: true,
        },
        {
          sectionId: 3,
          label: "Page 25 • Outlook",
          text: "Capital spending across European sites reached $32.1M in Q3, up from $19.4M last year. Management expects operating costs to normalize by Q2 next year.",
        },
      ],
      table: {
        headers: ["Cost Driver", "Q3 Current", "Q3 Prior", "Change"],
        rows: [
          ["Cloud Migration", "$14.2M", "$3.8M", "+273%"],
          ["Restructuring", "$6.8M", "$1.2M", "+466%"],
          ["Currency Impact", "-110 bps", "-20 bps", "-90 bps"],
        ],
      },
    },
    answer: {
      text: "European operating margins fell 14.8% mainly due to $14.2M in cloud migration spending and $6.8M in restructuring severance, along with a 110 bps headwind from Euro and GBP exchange rates.",
      citations: [
        { id: 1, page: 24, label: "Cost Drivers", sectionId: 2 },
        { id: 2, page: 26, label: "Summary Table", sectionId: 2 },
      ],
      keyFacts: [
        { label: "Cloud migration", value: "$14.2M" },
        { label: "Restructuring", value: "$6.8M" },
        { label: "Currency impact", value: "-110 bps" },
        { label: "Expected recovery", value: "Q2 next year" },
      ],
    },
  },
  {
    id: "legal",
    category: "Service Agreement",
    filename: "Enterprise_MSA_Signed.pdf",
    pages: 32,
    question: "How much notice is needed to cancel early, and is there a penalty fee?",
    document: {
      heading: "SECTION 11. TERM AND TERMINATION",
      subheading: "Clause 11.4 — Termination for Convenience",
      paragraphs: [
        {
          sectionId: 1,
          label: "Page 18 • Clause 11.4",
          text: "Customer may terminate this Agreement or any Order Form without cause by providing at least ninety (90) calendar days prior written notice to Service Provider.",
          highlight: true,
        },
        {
          sectionId: 2,
          label: "Page 19 • Clause 11.4.1",
          text: "Upon early termination under Clause 11.4, Customer remains responsible only for fees incurred through the effective end date, with no early exit penalties or accelerated fees.",
          highlight: true,
        },
        {
          sectionId: 3,
          label: "Page 19 • Clause 11.5",
          text: "Service Provider will maintain full data export access for sixty (60) days following termination at no extra cost.",
        },
      ],
    },
    answer: {
      text: "You can cancel without cause by giving at least 90 calendar days of written notice. There is no early termination penalty—you only pay for usage up to the end date.",
      citations: [
        { id: 1, page: 18, label: "Clause 11.4", sectionId: 1 },
        { id: 2, page: 19, label: "Clause 11.4.1", sectionId: 2 },
      ],
      keyFacts: [
        { label: "Notice period", value: "90 calendar days" },
        { label: "Early exit fee", value: "None ($0)" },
        { label: "Data export window", value: "60 days" },
        { label: "Delivery method", value: "Written notice" },
      ],
    },
  },
  {
    id: "research",
    category: "Research Study",
    filename: "Phase2b_Clinical_Results.pdf",
    pages: 118,
    question: "Did Cohort 2 meet the primary goal at Week 24?",
    document: {
      heading: "SECTION 7. EFFICACY RESULTS",
      subheading: "7.2 Primary Outcome — Cohort 2 (120mg)",
      paragraphs: [
        {
          sectionId: 1,
          label: "Page 48 • Study Goal",
          text: "The primary outcome measured change from baseline on the ADAS-Cog13 scale at Week 24 compared against placebo.",
        },
        {
          sectionId: 2,
          label: "Page 48 • Cohort 2 Result",
          text: "At Week 24, participants in Cohort 2 (n = 184) showed a statistically significant improvement of -3.42 points compared to placebo (95% CI: -4.81 to -2.03; p < 0.001).",
          highlight: true,
        },
        {
          sectionId: 3,
          label: "Page 51 • Safety Notes",
          text: "Secondary biomarker levels dropped 18.6% from baseline (p = 0.004) with zero treatment-related serious adverse events reported.",
        },
      ],
    },
    answer: {
      text: "Yes. Cohort 2 met its primary Week 24 goal with a statistically significant -3.42 point improvement over placebo (p < 0.001) across 184 participants.",
      citations: [
        { id: 1, page: 48, label: "Cohort 2 Result", sectionId: 2 },
        { id: 2, page: 51, label: "Safety Notes", sectionId: 3 },
      ],
      keyFacts: [
        { label: "Primary scale", value: "ADAS-Cog13 (Wk 24)" },
        { label: "Improvement", value: "-3.42 points" },
        { label: "Significance", value: "p < 0.001" },
        { label: "Participants", value: "184" },
      ],
    },
  },
];
