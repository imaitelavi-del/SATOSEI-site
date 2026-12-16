export const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";
export const site = {
  name: "SATOSEI",
  url: "https://satosei.com" + basePath,
  email: "info@satosei.com",
  controller: "SATOSEI",
};
export const pages = [
  [
    "about",
    "About Us",
    "Your Strategic Partner in International Procurement.",
    "How we plan to help suppliers decide where to compete and build credible bids across borders.",
    3,
  ],
  [
    "services",
    "Services",
    "From Opportunity to Contract.",
    "International tender management, from market research and bid qualification to submission and contract negotiations.",
    8,
  ],
  [
    "global-markets",
    "Global Markets",
    "Global Opportunities. Local Intelligence.",
    "Explore planned cross-border procurement advisory services for the United Kingdom, Europe, Asia and North America.",
    1,
  ],
  [
    "industries",
    "Industries",
    "Sector expertise for complex tenders.",
    "See how we plan to address the technical, operational and commercial questions buyers ask across ten industries.",
    5,
  ],
  [
    "our-approach",
    "Our Approach",
    "Navigate Complexity. Compete Globally.",
    "Follow the six decisions and deliverables that take a procurement opportunity through to award and mobilisation.",
    9,
  ],
  [
    "insights",
    "Insights",
    "Procurement insights.",
    "Practical notes for bid directors on market entry, commercial risk and tender evaluation.",
    4,
  ],
  [
    "contact",
    "Contact",
    "Considering a future tender?",
    "Tell us briefly about your organisation, the market you are exploring and the support you may need after registration.",
    2,
  ],
  [
    "privacy",
    "Privacy Policy",
    "Privacy Policy",
    "How SATOSEI handles business enquiries and how to exercise your data rights.",
    8,
  ],
  [
    "terms",
    "Terms of Use",
    "Terms of Use",
    "Conditions for using this website and its procurement publications.",
    8,
  ],
  [
    "cookies",
    "Cookie Policy",
    "Cookie Policy",
    "Information about cookies and local storage on this website.",
    8,
  ],
] as const;
export const services = [
  [
    "Opportunity Intelligence & Qualification",
    "Which opportunities merit a bid?",
    "We will monitor tender notices and private invitations against your capabilities. We will assess requests for proposals (RFPs), quotations (RFQs) and invitations to tender (ITTs), research competitors and test the likely cost of pursuit. You will receive a shortlist with a reasoned bid or no-bid recommendation.",
    "Market intelligence and tender monitoring|Eligibility and competitor research|Commercial qualification and bid decisions",
  ],
  [
    "Cross-Border Compliance & Localisation",
    "Can you meet the buyer’s conditions?",
    "We will map supplier qualifications, regulatory requirements and regional evaluation criteria to your documents. We will coordinate technical translation and adapt the response to local commercial conventions. Where delivery depends on a local partner, we will help define consortium roles and evidence gaps.",
    "Supplier qualification and compliance matrix|Technical localisation and cultural review|Partner search and consortium planning",
  ],
  [
    "Bid Writing & Commercial Structuring",
    "What will make the response convincing?",
    "We will build the bid strategy around evaluation weightings and agree a writing schedule with your specialists. We will draft technical responses, reconcile pricing assumptions with delivery commitments and run an independent quality and compliance review before sign-off.",
    "Proposal development and project management|Expert interviews and pricing coordination|Quality assurance and final approvals",
  ],
  [
    "Submission & Post-Tender Governance",
    "What happens after sign-off?",
    "We will manage portal uploads, document versions and deadlines, then record submission receipts. During evaluation we will coordinate clarifications and support contract negotiations. After the decision we will facilitate a debrief and turn lessons into specific actions for mobilisation or the next competition.",
    "Portal management and submission checks|Clarifications and negotiation support|Debrief and continuous improvement",
  ],
];
export const regions = [
  [
    "United Kingdom",
    "UK tender management services for local authority competitions, government frameworks and commercial contracts. We will check framework access and organise evidence for transport, infrastructure and technology bids.",
  ],
  [
    "Europe",
    "Our European procurement consultancy will help suppliers assess EU opportunities, coordinate multilingual bids and align documentation with national commercial and regulatory requirements.",
  ],
  [
    "Asia",
    "For manufacturing and technology suppliers entering East and Southeast Asia, we will examine local purchasing practices, regional qualification requirements and potential delivery partnerships.",
  ],
  [
    "North America",
    "We will assess routes into federal and commercial procurement in the United States and Canada. US government tender support starts with international supplier eligibility, then tests delivery options for technology, infrastructure and industrial contracts.",
  ],
];
export const stages = [
  [
    "Discover",
    "Define your target buyers, contract sizes and delivery geography. We will scan procurement portals and forward plans to build a pipeline with dates and owners.",
  ],
  [
    "Qualify",
    "Check mandatory thresholds, available resources and likely margin. Agree whether to bid, seek a partner or decline before committing a team.",
  ],
  [
    "Strategise",
    "Translate scoring criteria into a response plan. Decide what differentiates the offer, which evidence supports it and who can approve the price.",
  ],
  [
    "Develop",
    "Interview technical leads, draft each answer and test the proposed method against the cost model. Resolve gaps through a scored review.",
  ],
  [
    "Submit",
    "Freeze approved files, verify declarations and rehearse the upload. Submit within the agreed window and retain a receipt.",
  ],
  [
    "Support",
    "Track clarifications and negotiation points. Transfer commitments to the delivery team after award or use buyer feedback to improve the next bid.",
  ],
];
export const sectors = [
  [
    "Technology & Digital Transformation",
    "Buyers need to understand migration risk and service continuity. We will link architecture, security evidence and support commitments to acceptance tests.",
  ],
  [
    "Transport & Mobility",
    "Working on live networks limits access. Our transport tender consultancy will help explain possessions, phased delivery and passenger disruption controls.",
  ],
  [
    "Infrastructure & Construction",
    "Unclear interfaces can distort pricing. Our infrastructure procurement advisory work will align work packages, programme dependencies and subcontractor responsibilities.",
  ],
  [
    "Manufacturing & Industrial Equipment",
    "Technical equivalents can be difficult to compare. We will map specifications to test records, capacity, warranties and spare parts provision.",
  ],
  [
    "Energy & Sustainability",
    "Carbon claims need a clear basis. We will organise baseline data, measurement boundaries and reporting commitments against the buyer’s criteria.",
  ],
  [
    "Logistics & Supply Chain",
    "Border delays can undermine service levels. We will help document routing assumptions, contingency capacity and the cost of alternative routes.",
  ],
  [
    "Professional & Business Services",
    "Scoring often depends on named personnel. We will align role profiles and availability with the proposed method and fee schedule.",
  ],
  [
    "Healthcare & Life Sciences",
    "Buyers may require product traceability and continuity of supply. We will coordinate the quality team’s evidence and flag missing approvals for specialist review.",
  ],
  [
    "Government & Public Sector",
    "Public sector tender consultancy starts with mandatory declarations. We will assign owners to each requirement and link social value commitments to measurable outputs.",
  ],
  [
    "Telecommunications",
    "Coverage figures can mask local constraints. We will structure deployment plans around site access, resilience testing and service restoration targets.",
  ],
];
export const articles = [
  [
    "bid-decision",
    "Before you bid, test the cost of winning",
    "Bid strategy",
    8,
    "Start with the smallest order the buyer could place. A framework ceiling may cover several years and multiple suppliers. Model a low-volume scenario alongside the sales forecast and include mobilisation in both.",
    "Separate mandatory conditions from scored preferences. A missing reference that makes the bid ineligible deserves attention before a feature that might win two more marks. Record the evidence owner and the latest date for a decision.",
    "Ask the delivery director to challenge the most fragile assumption. If the price only works with an unconfirmed local partner, make written confirmation a condition of proceeding.",
  ],
  [
    "market-entry",
    "When does a local partner add value?",
    "Market entry",
    9,
    "Begin with the service promise. If an engineer must attend within four hours, plot the places your existing team can reach. That map gives a prospective partner a precise question to answer.",
    "Check whether the buyer will accept the proposed relationship. A subcontractor supplying field support may play a different role from a consortium member whose references underpin qualification. Ask for clarification while the window is open.",
    "Run one realistic service incident together. Agree who answers the call, who dispatches staff and who supplies the performance record. Carry those responsibilities into the method statement and price.",
  ],
  [
    "pricing",
    "Finding the gaps between price and promise",
    "Commercial review",
    6,
    "Choose one measurable promise in the technical response, such as overnight support. Follow it through the staffing model, implementation schedule and pricing workbook. Each should describe the same operating hours and start date.",
    "Repeat the exercise in reverse for a costly line such as travel. Which sites, visit frequencies and team sizes explain the total? An assumption buried in a worksheet can change the economics of a multi-site contract.",
    "Keep a short register of discrepancies. Assign each to a commercial and a technical owner and record the approved resolution in both documents before freezing the submission.",
  ],
] as const;
