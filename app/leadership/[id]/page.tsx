"use client"

import Image from "next/image"
import Link from "next/link"
import { useParams } from "next/navigation"
import { ArrowLeft, Menu, X } from "lucide-react"
import { useState, useEffect } from "react"

// ─── Profile Data ───────────────────────────────────────────────────────────

const executiveProfiles: Record<string, {
  name: string
  title: string
  img: string
  bio: string
  background: string
  background2?: string
  experience: string[]
  expertise: string[]
  achievements: string[]
  credentials?: string[]
  previousRoles?: string[]
  philosophy: string
}> = {
  // ── Board of Directors ──────────────────────────────────────────────────
  "opeyemi-oduwole": {
    name: "Samsudeen Opeyemi Oduwole, CITP",
    title: "Chairman, Board of Directors",
    img: "https://raw.githubusercontent.com/DannyYo696/csassets/f71453ad9e172b7bb285c1be3fc90a6db8189e44/Sam%20Oduwole.jpg",
    bio: "Global enterprise systems strategist and SAP Finance Architect with over two decades of experience leading large-scale finance transformation initiatives across Europe, the Middle East, and Africa.",
    background:
      "Samsudeen Opeyemi Oduwole brings deep expertise at the intersection of financial governance, digital architecture, and enterprise scalability. With more than 20 years of experience, he has led complex SAP S/4HANA implementations and global ERP transformation programs for multinational organizations across energy, oil and gas, telecommunications, and financial services sectors.",
    experience: [
      "20+ years in enterprise finance transformation",
      "Led SAP S/4HANA and global ERP implementations",
      "Finance modernization across Europe, Middle East, and Africa",
      "Expertise in capital accounting, treasury, and investment management",
    ],
    expertise: [
      "SAP Finance Architecture",
      "Enterprise Systems Strategy",
      "Financial Governance",
      "Digital & ERP Transformation",
      "Regulatory Compliance",
      "Enterprise Risk Integration",
    ],
    achievements: [
      "Led mission-critical finance transformation programs",
      "Delivered large-scale ERP initiatives for multinational institutions",
      "Provided strategic oversight on financial systems integrity",
      "Designed scalable control and digital finance architectures",
    ],
    philosophy:
      "Driven by the belief that strong financial governance and scalable digital architecture are critical to sustainable enterprise growth, Opeyemi focuses on building resilient systems that support long-term business performance and regulatory confidence.",
  },

  "john-alamu": {
    name: "John Alamu",
    title: "Founder & Group Managing Director",
    img: "https://raw.githubusercontent.com/DannyYo696/csassets/7c8f4712115482a2a0d9920c32dc45e8b540a5f3/alamu.webp",
    bio: "Founder and Group Managing Director of CapitalSage Holdings, leading the group's expansion across fintech, agribusiness, financial services, and technology-driven platforms across multiple markets.",
    background:
      "John Alamu is the Founder and Group Managing Director of CapitalSage Holdings, where he leads the group's growth across fintech, agribusiness, financial services, logistics, and technology-enabled platforms. A trained statistician with a strong foundation in analytics, monitoring, and evaluation systems, he blends data intelligence with entrepreneurial execution to build scalable and resilient businesses.",
    experience: [
      "Founder and Group Managing Director of CapitalSage Holdings",
      "Led expansion across fintech, agribusiness, financial services, and technology",
      "Background in statistics, analytics, and monitoring systems",
      "Experience working with international development institutions",
      "Leadership across Nigeria, Gambia, UAE, and other markets",
    ],
    expertise: [
      "Strategic Leadership",
      "Enterprise Building",
      "Data Analytics & Intelligence",
      "Monitoring & Evaluation",
      "Financial Inclusion",
      "Business Expansion & Scaling",
    ],
    achievements: [
      "Founded and scaled CapitalSage into a diversified multinational group",
      "Expanded operations across Nigeria, Gambia, UAE, and other regions",
      "Built platforms spanning digital payments, commodities, logistics, and trade",
      "Established strong operational and governance structures across group companies",
    ],
    philosophy:
      "John believes that sustainable enterprise growth is built on data-driven decision-making, disciplined execution, and long-term value creation. His leadership approach emphasizes measurable outcomes, innovation, and structured scaling across markets.",
  },

  "yemisi-shittu": {
    name: "Dr. Yemisi Shittu",
    title: "Executive Director, Corporate Services",
    img: "https://raw.githubusercontent.com/DannyYo696/csassets/7c8f4712115482a2a0d9920c32dc45e8b540a5f3/shittu.webp",
    bio: "Development economist and policy strategist with over 20 years of experience across food systems, agricultural value chains, and nutrition economics in Sub-Saharan Africa.",
    background:
      "Dr. Oluyemisi Shittu is a seasoned development economist and policy strategist whose work bridges rigorous research with policy design and institutional reform. With deep expertise in food systems, agricultural value chains, and nutrition economics, she has contributed to shaping national and regional strategies across Sub-Saharan Africa.",
    experience: [
      "20+ years in development economics and policy research",
      "Expertise in food systems, agriculture, and nutrition economics",
      "Senior research and advisory roles with international institutions",
      "Led national studies on food security and agricultural productivity",
      "Policy advisory across donor-funded and government initiatives",
    ],
    expertise: [
      "Development Economics",
      "Policy Design & Strategy",
      "Food Systems & Nutrition",
      "Agricultural Value Chains",
      "Socio-Economic Impact Assessment",
      "Institutional Reform",
    ],
    achievements: [
      "Advised donor and government programs on food security and nutrition",
      "Contributed to national policy on agricultural productivity and food systems",
      "Collaborated with IFPRI, USAID-funded initiatives, and Wageningen University",
      "Strengthened evidence-based strategy for inclusive growth outcomes",
    ],
    philosophy:
      "Dr. Shittu believes that sustainable economic development must be grounded in evidence-based policy, institutional reform, and inclusive growth strategies that deliver measurable socio-economic impact.",
  },

  "oladipo-ogunmolu": {
    name: "Oladipo Ogunmolu",
    title: "Executive Director, Johnvents Industries",
    img: "https://raw.githubusercontent.com/DannyYo696/svillage/d475aadbda63f32d30e6d0b12951a7361ffa3174/ogunmola.webp",
    bio: "Seasoned business leader with deep expertise in agribusiness operations, industrial management, and enterprise development across Nigeria's agricultural and manufacturing sectors.",
    background:
      "Oladipo Ogunmolu serves as Executive Director of Johnvents Industries, bringing extensive operational and strategic leadership to one of CapitalSage's key agribusiness subsidiaries. His experience spans industrial management, supply chain oversight, and enterprise value creation within Nigeria's agricultural landscape.",
    experience: [
      "Executive Director, Johnvents Industries",
      "Deep expertise in agribusiness and industrial operations",
      "Strategic leadership across manufacturing and supply chain functions",
      "Enterprise development and operational excellence",
    ],
    expertise: [
      "Agribusiness Operations",
      "Industrial Management",
      "Supply Chain Strategy",
      "Enterprise Development",
      "Operational Excellence",
    ],
    achievements: [
      "Led strategic operations across Johnvents Industries",
      "Strengthened manufacturing and supply chain frameworks",
      "Contributed to enterprise growth and value creation",
      "Supported agricultural industrialization across Nigeria",
    ],
    philosophy:
      "Oladipo believes that operational excellence and disciplined enterprise management are the foundations of sustainable agribusiness growth that creates lasting value for communities and stakeholders.",
  },

  // ── Executive Management ────────────────────────────────────────────────
  "nath-ude": {
    name: "Nath Ude",
    title: "GCEO, Capital Sage Technology",
    img: "https://raw.githubusercontent.com/DannyYo696/csassets/f71453ad9e172b7bb285c1be3fc90a6db8189e44/Nath.jpg",
    bio: "Group Chief Executive Officer of CapitalSage Technology Group with over 30 years of leadership experience across banking, fintech, and enterprise transformation in Africa and international markets.",
    background:
      "Nath Ude is the Group Chief Executive Officer of CapitalSage Technology Group and a seasoned transformation leader with more than three decades of experience at the intersection of technology, operations, governance, and service excellence. His career spans commercial banking, merchant banking, and digital financial services, where he has consistently driven large-scale institutional change, strengthened governance frameworks, and built resilient, scalable operating models.",
    experience: [
      "30+ years of leadership across banking and financial technology",
      "Group Chief Executive Officer, CapitalSage Technology Group",
      "Former Managing Director & CEO, Nova Merchant Bank",
      "Executive Director roles at Union Bank Nigeria and FCMB",
      "Senior leadership roles at Standard Chartered Bank and Citibank",
    ],
    expertise: [
      "Enterprise Transformation",
      "Banking & Financial Services Leadership",
      "Technology & Operations Strategy",
      "Corporate Governance",
      "Digital Banking Platforms",
      "Institutional Scaling & Execution",
    ],
    achievements: [
      "Delivered sustained profitability growth as CEO of Nova Merchant Bank",
      "Led the implementation of Africa's first Infosys Finacle X1 core banking platform",
      "Strengthened governance and risk management structures in regulated institutions",
      "Led complex transformation initiatives across multiple African and global markets",
    ],
    philosophy:
      "Nath believes that sustainable enterprise growth is built on strong governance, disciplined execution, and technology-led innovation. His leadership philosophy focuses on aligning strategy, systems, and people to create resilient institutions capable of delivering long-term value for stakeholders.",
  },

  "blaise-oluwole": {
    name: "Oluwole Blaise, FCA, CISA",
    title: "Group Head, Business Risk and Internal Control",
    img: "https://raw.githubusercontent.com/DannyYo696/csassets/0364cf3b055704c1aab71a35dad04e5b43e52813/Blaise%20Oluwole.jpg",
    bio: "Enterprise risk and governance leader with over three decades of experience safeguarding institutional integrity across banking, manufacturing, audit, and conglomerate environments.",
    background:
      "Oluwole Blaise is an enterprise risk and governance leader with over 30 years of experience across banking, manufacturing, audit, and conglomerate environments. He specializes in strengthening control architecture, protecting capital, and embedding risk discipline into board-level and executive decision-making.",
    experience: [
      "Group Head, Business Risk & Internal Control, CapitalSage Holdings",
      "Leads COSO Enterprise Risk Management framework across 12 subsidiaries",
      "Former Group Head, Finance advising CEO and Board on capital allocation",
      "Deputy General Manager & Plant Head of Internal Audit, Dangote Cement Plc",
      "Senior audit leadership roles at KPMG",
      "Executive banking management experience at Zenith Bank",
    ],
    expertise: [
      "Enterprise Risk Management (COSO)",
      "Internal Control & Governance",
      "Forensic Investigation",
      "Capital Protection & Asset Safeguarding",
      "Board & Executive Risk Oversight",
      "Regulatory Compliance",
      "Business Continuity Management",
    ],
    credentials: [
      "Fellow, Institute of Chartered Accountants of Nigeria (ICAN)",
      "Certified Information Systems Auditor (CISA)",
    ],
    achievements: [
      "Implemented enterprise-wide risk management across multiple subsidiaries",
      "Uncovered and mitigated significant fraud exposures through forensic investigations",
      "Maintained zero non-conformity ratings in Business Continuity Management audits",
      "Strengthened capital discipline, reporting governance, and stakeholder confidence",
      "Embedded risk intelligence into strategic and board-level decision-making",
    ],
    philosophy:
      "Oluwole believes resilient institutions are built through strong control architecture, disciplined risk governance, and proactive oversight that protects capital and enables sustainable growth.",
  },

  "moyosore-odeniyi": {
    name: "Dr. Moyosore Odeniyi",
    title: "Group Head Internal Audit",
    img: "https://raw.githubusercontent.com/DannyYo696/csassets/f71453ad9e172b7bb285c1be3fc90a6db8189e44/moyosore.jpg",
    bio: "Assurance, risk, and compliance executive with over 25 years of experience across consulting and multinational corporate environments.",
    background:
      "Dr. Moyosore Odeniyi is an experienced assurance, risk, and compliance executive with over 25 years of experience across consulting and multinational corporate environments. She brings deep expertise in governance, enterprise risk management, regulatory compliance, and internal controls.",
    experience: [
      "Group Head, Internal Audit, CapitalSage Holdings",
      "Established group-wide risk management and internal audit frameworks",
      "Senior assurance and strategy roles at Nomier HoldCo Limited",
      "Senior assurance and strategy roles at Midwestern Oil and Gas Company Limited",
      "Risk Assurance Services, PricewaterhouseCoopers Nigeria (PwC)",
      "Led regulatory compliance, SOX, IT controls, ISO certification, and investigations",
    ],
    expertise: [
      "Internal Audit & Assurance",
      "Enterprise Risk Management",
      "Regulatory Compliance",
      "Internal Controls",
      "Governance Frameworks",
      "IT Controls & Risk Assurance",
    ],
    credentials: [
      "Doctor of Business Administration (DBA)",
      "Fellow, Association of Chartered Certified Accountants (FCCA)",
      "Certified Internal Auditor (CIA)",
      "Certified Information Systems Auditor (CISA)",
      "Certified Fraud Examiner (CFE)",
      "Certification in Risk Management Assurance (CRMA)",
      "Governance, Risk & Compliance Professional (GRCP)",
      "Certified Risk Manager (CRM)",
    ],
    achievements: [
      "Built and institutionalised internal audit and risk management frameworks",
      "Provided independent assurance supporting board and executive decisions",
      "Led complex regulatory and compliance engagements across industries",
      "Advanced governance and risk leadership standards within professional bodies",
    ],
    philosophy:
      "Moyosore believes governance and assurance should serve not only as protective mechanisms, but as strategic enablers of long-term organisational value and resilience.",
  },

  "tarun-chawla": {
    name: "Tarun Chawla",
    title: "Group Executive Director, Johnvents Group",
    img: "https://picsum.photos/seed/sreeram/600/800",
    bio: "Group Executive Director at Johnvents Group driving strategic growth across agribusiness, FMCG, and international trade operations.",
    background:
      "Tarun Chawla serves as Group Executive Director at Johnvents Group, where he provides executive leadership across the group's diverse portfolio of agribusiness, food manufacturing, and trade operations. His strategic vision and operational expertise have been instrumental in driving Johnvents' expansion and impact.",
    experience: [
      "Group Executive Director, Johnvents Group",
      "Strategic leadership across agribusiness and FMCG sectors",
      "International trade and export operations management",
      "Enterprise growth and portfolio development",
    ],
    expertise: [
      "Strategic Leadership",
      "Agribusiness Operations",
      "International Trade",
      "FMCG Management",
      "Enterprise Development",
    ],
    achievements: [
      "Led strategic expansion of Johnvents Group portfolio",
      "Strengthened international trade and export capabilities",
      "Drove operational excellence across group subsidiaries",
      "Supported enterprise growth and value creation",
    ],
    philosophy:
      "Tarun believes that disciplined execution and strategic clarity are essential to building enterprises that deliver sustainable value across complex, multi-sector environments.",
  },

  "sreeram-parameswaram": {
    name: "Sreeram Parameswaram, CA, CPA",
    title: "Executive Director Finance, Capital Sage Holdings",
    img: "https://picsum.photos/seed/sreeram/600/800",
    bio: "International finance executive with nearly two decades of experience across global commodity trading, manufacturing, and diversified investment groups.",
    background:
      "Sreeram Parameswaram is an accomplished international finance executive with close to 20 years of experience spanning global commodity trading, manufacturing, and diversified investment groups. His career combines deep technical finance expertise with strategic leadership across complex, multi-country operations.",
    experience: [
      "Nearly 20 years in international finance and global operations",
      "Global Finance Controller at ETG Group",
      "Senior CFO roles across multinational entities",
      "Managed multi-country financial reporting structures",
      "Oversaw debt facilities exceeding USD 100 million",
      "Led complex FX and commodity hedging programs",
      "Directed SAP S/4HANA finance implementations",
    ],
    expertise: [
      "Global Treasury Strategy",
      "Capital Raising & Structuring",
      "Financial Consolidation",
      "International Trade Finance",
      "FX & Commodity Hedging",
      "SAP S/4HANA Finance Implementation",
      "Corporate Financial Governance",
    ],
    achievements: [
      "Strengthened financial resilience across multinational operations",
      "Executed large-scale capital and treasury structures",
      "Led enterprise-wide SAP S/4HANA finance transformations",
      "Supported sustainable international expansion through disciplined capital allocation",
    ],
    philosophy:
      "Sreeram believes that long-term global growth is built on financial resilience, disciplined capital allocation, and robust treasury structures that support sustainable international expansion.",
  },
  'uwa-tessy': {
  name: 'Uwa Tessy Michael-Okafor, ACA, GPHR',
  title: 'Group Chief Human Resources Officer',
  img: 'https://raw.githubusercontent.com/DannyYo696/csassets/f71453ad9e172b7bb285c1be3fc90a6db8189e44/Uwa%20Tessy%20Micheal-Okafor.jpg',
  bio: 'Senior people and governance executive with over 17 years of experience building high-performance organisations across financial services, advisory, energy, and consumer goods sectors.',
  background: 'Uwa Tessy Michael-Okafor is the Group Chief Human Resources Officer at CapitalSage Technology Group, where she leads the Group’s people strategy across governance, talent, performance, and organisational design. She works closely with executive leadership to build structures that support scale, regulatory discipline, and long-term business growth across the Group’s operating companies.',
  experience: [
    'Group Chief Human Resources Officer, CapitalSage Technology Group',
    'Leads group-wide people strategy spanning governance, talent, and performance',
    'Responsible for workforce strategy, leadership development, and succession planning',
    'Oversees compensation, rewards, and organisational effectiveness',
    'Senior HR leadership roles at Promasidor (Group and country levels)',
    'Led multi-market people strategies and complex labour and regulatory matters',
    'Former advisory roles at KPMG in compensation strategy and executive governance',
  ],
  expertise: [
    'Human Capital Strategy',
    'Organisational Design & Effectiveness',
    'Leadership Development & Succession Planning',
    'Performance Management',
    'Compensation & Rewards',
    'Workforce Governance',
    'Regulatory & Labour Relations',
  ],
  credentials: [
    'Chartered Accountant (ACA)',
    'Global Professional in Human Resources (GPHR)',
    'B.Sc. Accountancy',
    'Executive Education - Wharton School',
  ],
  achievements: [
    'Built scalable people and governance frameworks supporting group-wide growth',
    'Led performance and talent transformations across multi-market organisations',
    'Managed redundancy and restructuring exercises without operational disruption',
    'Strengthened leadership capability, employee engagement, and accountability',
    'Aligned people strategy with business goals across regulated environments',
  ],
  philosophy: 'Tessy believes sustainable business growth is driven by disciplined people governance, accountable leadership, and HR systems that directly connect talent decisions to organisational performance.',
},

  "tolu-olatunji": {
    name: "Tolu Olatunji, FCIArb, ACIS",
    title: "Group Company Secretary & Legal Adviser",
    img: "https://raw.githubusercontent.com/DannyYo696/svillage/084ae41e7566d50a00b911c0d507d47e9fffb637/tolulope.webp",
    bio: "Governance and legal advisory professional with deep expertise in corporate law, regulatory compliance, and dispute resolution.",
    background:
      "Tolulope Olatunji is a governance and legal advisory professional with extensive experience in corporate law, regulatory compliance, and dispute resolution. As Group Company Secretary and Legal Adviser at CapitalSage Technology, he provides strategic legal counsel to the Board and executive management, strengthening governance frameworks, statutory compliance, and institutional accountability across the Group.",
    experience: [
      "Group Company Secretary & Legal Adviser, CapitalSage Technology",
      "Provides board and executive-level legal and governance counsel",
      "Advises on enterprise risk, corporate policy, and regulatory engagement",
      "Facilitates communication between the Board, management, regulators, and stakeholders",
      "Former Lead Partner, Edge Hill Law Practice",
      "Senior counsel roles advising financial institutions and corporate clients",
      "Handled complex transactions, syndicated agreements, and litigation matters",
    ],
    expertise: [
      "Corporate Governance",
      "Regulatory Compliance",
      "Enterprise Risk Advisory",
      "Dispute Resolution",
      "Intellectual Property Management",
      "Corporate Policy Development",
      "Board Advisory & Secretariat Practice",
    ],
    credentials: [
      "LL.M – University of Ibadan",
      "Called to the Nigerian Bar",
      "Fellow, Chartered Institute of Arbitration (UK)",
      "Associate Member, Institute of Chartered Secretaries and Administrators",
    ],
    achievements: [
      "Strengthened governance frameworks and statutory compliance across the Group",
      "Provided structured legal oversight for board and executive decision-making",
      "Led high-stakes commercial and dispute resolution mandates",
      "Supported sustainable, well-governed growth through disciplined legal advisory",
    ],
    philosophy:
      "Tolulope believes strong governance, disciplined legal frameworks, and effective regulatory engagement are critical to building sustainable, accountable, and resilient institutions.",
  },

  "ilabeshi-gabriel": {
    name: "Ilabeshi Gabriel",
    title: "Group Head, Marketing & Communications",
    img: "https://raw.githubusercontent.com/DannyYo696/csassets/fb6126005079d398b1392bbd83aa15b9cd6b016c/beshi.webp",
    bio: "Strategic brand and communications leader with deep expertise in multi-market growth, corporate reputation, and performance-driven marketing across regulated and high-growth sectors.",
    background:
      "Ilabeshi Gabriel is the Group Head, Marketing & Communications at CapitalSage Technology, where he provides centralized strategic leadership for brand, marketing, digital, content, and public relations across Nigeria, Gambia, and the UAE.",
    experience: [
      "Group Head, Marketing & Communications, CapitalSage Technology",
      "Leads multinational marketing operations across Nigeria, Gambia, and the UAE",
      "Former Head of Strategy & Planning, RED | For Africa",
      "Led digital agency operations and achieved significant billing growth",
      "Senior strategy and communications roles at Pulse and C&F Porter Novelli",
      "Built and led high-performing, cross-functional marketing teams",
    ],
    expertise: [
      "Brand Strategy & Corporate Positioning",
      "Marketing & Communications Leadership",
      "Go-to-Market Strategy",
      "Corporate Reputation Management",
      "Product Marketing",
      "Digital & Performance Marketing",
    ],
    credentials: [
      "B.Sc. Mass Communication",
      "Advanced training in Business Strategy",
      "Advanced training in Product Marketing",
      "Brandcom Top 35 Under 35 Marketing Professional (2024)",
    ],
    achievements: [
      "Led multi-market brand and marketing strategy across three countries",
      "Strengthened corporate reputation and market positioning for group portfolio",
      "Delivered performance-driven marketing outcomes across B2B and consumer brands",
      "Built scalable marketing frameworks supporting enterprise growth",
      "Recognized nationally as a top emerging marketing leader",
    ],
    philosophy:
      "Ilabeshi believes sustainable brand growth is driven by strategic clarity, market intelligence, and disciplined execution that aligns reputation, performance, and long-term enterprise value.",
  },

  "daniel-ale": {
    name: "Daniel Ale",
    title: "Chief Technology Officer",
    img: "https://raw.githubusercontent.com/DannyYo696/csassets/a6c0dd2bee15c6a0aec45ac263bcc03aa948d1d3/Daniel%20Ale.jpg",
    bio: "Visionary engineering and technology leader with over 15 years of enterprise technology experience and more than a decade leading large-scale, cross-functional engineering teams.",
    background:
      "Daniel Ale is a visionary engineering leader and Group Chief Technology Officer at CapitalSage Technology, where he defines and executes the Group's technology strategy. His work aligns digital infrastructure, cybersecurity, and regulatory compliance with long-term business growth.",
    experience: [
      "Chief Technology Officer, CapitalSage Technology",
      "Over 15 years in enterprise technology and engineering leadership",
      "Led architecture and deployment of mission-critical financial systems across Nigeria and Gambia",
      "Rebuilt Kolomoni Microfinance Bank's digital banking infrastructure",
      "Architected ERCAS Pay payment gateway and API hub",
      "Designed SageCloud, a multi-tenant enterprise integration platform",
      "Led Oracle NetSuite ERP transformation for Johnvents Group",
      "Delivered over ₦10 billion in large-scale technology projects",
    ],
    expertise: [
      "Technology Strategy & Architecture",
      "Enterprise & Core Banking Systems",
      "Cloud-Native Microservices",
      "Digital Channels (Mobile, USSD, Web, API)",
      "Cybersecurity & Regulatory Compliance",
      "DevOps & Automation",
      "Enterprise Systems & ERP Transformation",
    ],
    credentials: [
      "M.Sc. Electronics & Communications Engineering",
      "Member, Nigeria Society of Engineers (NSE)",
      "Registered Engineer, COREN",
      "Member, Institute of Electrical and Electronics Engineers (IEEE)",
    ],
    achievements: [
      "Scaled digital banking platforms to support millions of users across multiple channels",
      "Built secure payment and API infrastructure for enterprise-grade integrations",
      "Enabled inter-subsidiary and cross-border system connectivity through SageCloud",
      "Delivered major ERP and enterprise system transformations",
      "Established high-performing engineering teams and delivery culture at scale",
    ],
    philosophy:
      "Daniel believes sustainable technology leadership is built on secure architecture, disciplined execution, and empowered engineering teams that translate innovation into long-term business value.",
  },

  // ── Business MDs ────────────────────────────────────────────────────────
  "bankole-sunday": {
    name: "Bankole Sunday",
    title: "Managing Director, Ile Oluji",
    img: "https://raw.githubusercontent.com/DannyYo696/svillage/d475aadbda63f32d30e6d0b12951a7361ffa3174/ogunmola.webp",
    bio: "Managing Director of Ile Oluji with broad expertise in agribusiness operations and agricultural value chain management.",
    background:
      "Bankole Sunday leads Ile Oluji as Managing Director, driving the company's strategic growth within CapitalSage's agribusiness portfolio. His leadership focuses on building sustainable agricultural operations that create value for farmers and the broader food ecosystem.",
    experience: [
      "Managing Director, Ile Oluji",
      "Leadership in agribusiness operations and management",
      "Agricultural value chain development",
      "Enterprise growth and stakeholder engagement",
    ],
    expertise: [
      "Agribusiness Operations",
      "Agricultural Value Chains",
      "Enterprise Management",
      "Stakeholder Relations",
      "Operational Strategy",
    ],
    achievements: [
      "Led strategic development of Ile Oluji operations",
      "Strengthened agricultural production and processing capabilities",
      "Built value chain partnerships supporting farmers and communities",
      "Advanced enterprise growth within the CapitalSage agribusiness portfolio",
    ],
    philosophy:
      "Bankole believes that sustainable agribusiness requires strong operational foundations, farmer partnerships, and a commitment to creating shared value throughout the agricultural value chain.",
  },

  "dr-tomi": {
    name: "Dr. Tomi",
    title: "Managing Director, Johnvents Foods",
    img: "https://raw.githubusercontent.com/DannyYo696/svillage/023def9fa22b375f618cce8cd13353de6a365c3d/alamu.webp",
    bio: "Managing Director of Johnvents Foods with expertise in food manufacturing, FMCG operations, and nutritional product development.",
    background:
      "Dr. Tomi leads Johnvents Foods as Managing Director, driving the company's growth in food manufacturing and FMCG distribution. With a focus on quality and innovation, she has positioned Johnvents Foods as a leading producer of nutritious food products across Nigeria.",
    experience: [
      "Managing Director, Johnvents Foods",
      "Food manufacturing and FMCG operations leadership",
      "Nutritional product development and innovation",
      "Quality assurance and regulatory compliance",
    ],
    expertise: [
      "Food Manufacturing",
      "FMCG Operations",
      "Product Development",
      "Quality Assurance",
      "Nutritional Science",
    ],
    achievements: [
      "Led growth of Johnvents Foods' product portfolio",
      "Strengthened manufacturing quality and compliance standards",
      "Expanded distribution across Nigerian markets",
      "Advanced nutritional product innovation and development",
    ],
    philosophy:
      "Dr. Tomi believes that food businesses must combine scientific rigor with commercial excellence, delivering nutritious products that meet consumer needs while maintaining the highest standards of quality and safety.",
  },

  "caroline-omotosho": {
    name: "Caroline Omotosho",
    title: "Managing Director, Johnvents Industries",
    img: "https://raw.githubusercontent.com/DannyYo696/svillage/6beeaaece6af97f06b2d13e9a94c494a6567056e/shittu.webp",
    bio: "Managing Director of Johnvents Industries with deep expertise in industrial operations, manufacturing, and enterprise management.",
    background:
      "Caroline Omotosho leads Johnvents Industries as Managing Director, overseeing the company's industrial and manufacturing operations within the CapitalSage group. Her leadership has driven operational excellence and strategic growth across the company's diverse industrial activities.",
    experience: [
      "Managing Director, Johnvents Industries",
      "Industrial operations and manufacturing leadership",
      "Enterprise management and strategic development",
      "Operational excellence and quality management",
    ],
    expertise: [
      "Industrial Operations",
      "Manufacturing Management",
      "Enterprise Strategy",
      "Quality Management",
      "Operational Excellence",
    ],
    achievements: [
      "Led strategic operations across Johnvents Industries",
      "Strengthened manufacturing capabilities and efficiency",
      "Drove enterprise growth and value creation",
      "Advanced operational excellence initiatives",
    ],
    philosophy:
      "Caroline believes that industrial excellence requires disciplined operational management, continuous improvement, and a commitment to quality that creates sustainable enterprise value.",
  },

  "lokesh": {
    name: "Lokesh",
    title: "Managing Director, Noble Eagle",
    img: "https://raw.githubusercontent.com/DannyYo696/svillage/d475aadbda63f32d30e6d0b12951a7361ffa3174/ogunmola.webp",
    bio: "Managing Director of Noble Eagle with expertise in logistics, supply chain management, and enterprise operations.",
    background:
      "Lokesh leads Noble Eagle as Managing Director, driving the company's strategic growth in logistics and supply chain operations. His leadership has positioned Noble Eagle as a key player within the CapitalSage group's logistics portfolio.",
    experience: [
      "Managing Director, Noble Eagle",
      "Logistics and supply chain operations leadership",
      "Enterprise management and strategic development",
      "Operational excellence and efficiency optimization",
    ],
    expertise: [
      "Logistics Management",
      "Supply Chain Strategy",
      "Enterprise Operations",
      "Operational Efficiency",
      "Business Development",
    ],
    achievements: [
      "Led strategic development of Noble Eagle operations",
      "Strengthened logistics and supply chain capabilities",
      "Drove enterprise growth and operational efficiency",
      "Advanced business development initiatives",
    ],
    philosophy:
      "Lokesh believes that effective logistics management requires precision, reliability, and a commitment to delivering value across every point in the supply chain.",
  },

  "ibukun-eko": {
    name: "Ibukun Eko",
    title: "Managing Director, Johnvents Canada",
    img: "https://raw.githubusercontent.com/DannyYo696/svillage/023def9fa22b375f618cce8cd13353de6a365c3d/alamu.webp",
    bio: "Managing Director of Johnvents Canada, leading the group's North American operations and international expansion strategy.",
    background:
      "Ibukun Eko leads Johnvents Canada as Managing Director, overseeing the group's North American business operations and driving international expansion. His leadership bridges Nigerian enterprise heritage with Canadian market opportunities.",
    experience: [
      "Managing Director, Johnvents Canada",
      "International business development and expansion",
      "Cross-border trade and operations management",
      "Strategic partnerships in North American markets",
    ],
    expertise: [
      "International Business",
      "North American Market Operations",
      "Cross-Border Trade",
      "Strategic Partnerships",
      "Enterprise Expansion",
    ],
    achievements: [
      "Led Johnvents Canada's market development",
      "Established strategic partnerships in North American markets",
      "Strengthened cross-border trade operations",
      "Advanced international expansion strategy",
    ],
    philosophy:
      "Ibukun believes that successful international expansion requires cultural intelligence, disciplined execution, and building authentic relationships that create lasting value across borders.",
  },

  "lawrence-afolabi": {
    name: "Lawrence Afolabi",
    title: "Managing Director, Haven Hauling",
    img: "https://raw.githubusercontent.com/DannyYo696/svillage/6beeaaece6af97f06b2d13e9a94c494a6567056e/shittu.webp",
    bio: "Managing Director of Haven Hauling with expertise in transportation, haulage operations, and logistics management.",
    background:
      "Lawrence Afolabi leads Haven Hauling as Managing Director, overseeing the company's transportation and haulage operations. His leadership has strengthened Haven Hauling's position as a reliable logistics partner within the CapitalSage ecosystem.",
    experience: [
      "Managing Director, Haven Hauling",
      "Transportation and haulage operations leadership",
      "Logistics management and fleet operations",
      "Enterprise management and operational excellence",
    ],
    expertise: [
      "Transportation Management",
      "Haulage Operations",
      "Logistics Strategy",
      "Fleet Management",
      "Operational Excellence",
    ],
    achievements: [
      "Led strategic development of Haven Hauling operations",
      "Strengthened transportation and logistics capabilities",
      "Improved fleet efficiency and service reliability",
      "Advanced enterprise growth within CapitalSage logistics portfolio",
    ],
    philosophy:
      "Lawrence believes that reliable transportation and haulage services are built on operational discipline, safety culture, and a commitment to delivering for clients every single time.",
  },

  "yusuf-adeojo": {
    name: "Yusuf Adeojo",
    title: "Managing Director, Kolomoni Microfinance Bank Nigeria",
    img: "https://picsum.photos/seed/sreeram/600/800",
    bio: "C-suite executive and product-led growth strategist with deep expertise in inclusive banking, embedded finance, and digital financial ecosystems.",
    background:
      "Yusuf Adeojo is the Managing Director of Kolomoni Microfinance Bank Nigeria, where he provides strategic leadership across business growth, regulatory compliance, digital transformation, and customer-centric product innovation.",
    experience: [
      "Managing Director, Kolomoni Microfinance Bank Nigeria",
      "ExCo Member & Divisional Head, Product Management and Inclusive Banking, Heritage Bank Plc",
      "Led retail product lifecycle ownership and digitization initiatives",
      "Leadership roles at Sterling Bank and Oceanic Bank",
      "Built and scaled agent banking networks",
    ],
    expertise: [
      "Inclusive Banking Strategy",
      "Embedded Finance",
      "Digital Financial Ecosystems",
      "Retail Product Management",
      "Agent Network Expansion",
      "Regulatory Compliance & Risk Governance",
    ],
    credentials: [
      "Postgraduate Studies in International Business",
      "Doctoral Research in Inclusive Economic Development",
    ],
    achievements: [
      "Scaled and strengthened Kolomoni's agent and digital banking footprint",
      "Led region-driven product innovation through fintech partnerships",
      "Enhanced customer engagement and retail strategy execution",
      "Advanced digitization and operational efficiency initiatives",
    ],
    philosophy:
      "Yusuf believes sustainable financial inclusion is driven by disciplined strategy, technology-enabled distribution, and product innovation that expands access while maintaining strong governance standards.",
  },

  "macdonald-okoh": {
    name: "MacDonald Okoh",
    title: "Managing Director, Kolomoni Microfinance Bank Gambia",
    img: "https://raw.githubusercontent.com/DannyYo696/csassets/8698cd002782950e0ba4640e911186a076f66397/okoh.webp",
    bio: "Seasoned fintech executive and cross-border expansion strategist with nearly two decades of experience driving digital banking, financial inclusion, and payment innovation across Africa.",
    background:
      "As Head of International Business at CapitalSage Holdings, Macdonald leads the Group's Pan-African expansion strategy, overseeing market entry, licensing, regulatory engagement, strategic partnerships, and fintech product localization.",
    experience: [
      "Nearly 20 years in fintech, digital banking, and financial services",
      "Pan-African market entry and expansion leadership",
      "Regulatory engagement, licensing, and compliance structuring",
      "Digital banking transformation and product innovation",
      "Cross-border payments and agent banking ecosystem development",
    ],
    expertise: [
      "International Expansion Strategy",
      "Digital Banking and Financial Inclusion",
      "Fintech Product Localization",
      "Regulatory Strategy and Compliance",
      "Payment Systems and Ecosystem Development",
    ],
    achievements: [
      "Led fintech and banking expansion into multiple African markets",
      "Strengthened governance and operational frameworks for financial institutions",
      "Scaled agent banking and merchant payment ecosystems",
      "Successfully localized fintech products for diverse regulatory environments",
      "Positioned Kolomoni Gambia as a resilient and technology-enabled financial institution",
    ],
    philosophy:
      "Macdonald believes sustainable fintech growth requires balancing innovation with regulatory discipline, building scalable financial institutions that expand access while maintaining institutional strength.",
  },

  "mark-duru": {
    name: "Mark Nduka Duru",
    title: "Managing Director, Ercas Integrated Solutions",
    img: "https://raw.githubusercontent.com/DannyYo696/csassets/7e0e35bfa5565c0ed7ac600ef63c493c0b0670bb/Mark%20Duru.jpg",
    bio: "Growth-focused fintech executive with over two decades of cross-industry experience spanning digital payments, enterprise integrations, insurance, and strategic partnerships.",
    background:
      "As Managing Director of Ercas Integrated Solutions, Mark leads commercial strategy, institutional partnerships, and enterprise adoption across the Group's payments and digital infrastructure portfolio.",
    experience: [
      "20+ years across fintech, digital payments, enterprise integrations, and insurance",
      "Commercial strategy leadership for digital infrastructure",
      "Go-to-market strategy for embedded digital finance infrastructure across Africa",
      "Strategic partnerships with banks and large merchants",
      "Eight years at eTranzact International Plc leading strategic partnerships",
    ],
    expertise: [
      "Commercial Strategy",
      "Strategic Partnerships",
      "Enterprise Integrations",
      "Go-to-Market Execution",
      "Digital Payments Infrastructure",
      "Revenue Growth and Adoption Strategy",
    ],
    credentials: [
      "Associate, Chartered Institute of Cost Management",
    ],
    achievements: [
      "Led enterprise adoption and institutional partnerships across payments portfolio",
      "Drove go-to-market execution for embedded digital finance infrastructure",
      "Managed strategic banking relationships and cross-channel growth initiatives",
      "Delivered structured sales growth through high-impact partnership execution",
    ],
    philosophy:
      "Mark believes sustainable fintech scale comes from commercial discipline—building trust-led partnerships, simplifying complex infrastructure into clear value, and executing growth strategies that align institutions and markets.",
  },

  "yvonne-akintomide": {
    name: "Yvonne Akintomide",
    title: "Managing Director, Regius Asset Management",
    img: "https://raw.githubusercontent.com/DannyYo696/csassets/aed7162565af9db5375e524670696077ab317f34/yvonne.jpg",
    bio: "Managing Director of Regius Asset Management with 14+ years of experience across asset management, wealth management, strategy, and business development.",
    background:
      "Yvonne leads Regius Asset Management's investment strategy, business growth, and client engagement across institutional, corporate, and private wealth segments.",
    experience: [
      "14+ years across asset management, wealth management, and business development",
      "Led investment strategy and client engagement across institutional and private wealth segments",
      "Product development and launches across fixed income, bonds, and emerging market strategies",
      "Portfolio construction, advisory strengthening, and market expansion",
      "Operational, governance, and institutional partnership oversight",
    ],
    expertise: [
      "Asset & Wealth Management",
      "Investment Strategy",
      "Product Development",
      "Portfolio Construction",
      "Business Growth & Market Expansion",
      "Client Advisory & Relationship Management",
    ],
    credentials: [
      "MBA, Business School Netherlands",
      "Certified Financial Planning & Wealth Manager",
    ],
    achievements: [
      "Developed and launched multiple investment products across fixed income and emerging markets",
      "Grew assets under management through stronger advisory offerings",
      "Expanded institutional partnerships and high-net-worth client relationships",
      "Strengthened operational and governance frameworks supporting sustainable growth",
    ],
    philosophy:
      "Yvonne leads with clarity, disciplined execution, and a steady focus on building trust—creating investment solutions that reflect market realities while delivering long-term value for clients.",
  },

  "simisola-ojumu": {
    name: "Simisola Ojumu",
    title: "Managing Director, Regius Capital",
    img: "https://raw.githubusercontent.com/DannyYo696/csassets/4f29e88830efe60fcc825b14b47c89c826e25c02/Simisola%20Ojumu.jpg",
    bio: "Investment banking and corporate finance executive with over 18 years of experience structuring and executing debt and equity transactions across multiple sectors.",
    background:
      "As Managing Director of Regius Capital, the SEC-licensed issuing house within the CapitalSage Group, Simisola leads investment banking strategy, advising corporates, development finance institutions, and asset managers on capital raising, transaction structuring, and execution.",
    experience: [
      "18+ years in investment banking and corporate finance",
      "Capital raising, debt and equity structuring, and transaction execution",
      "Extensive work across banking, financial services, and manufacturing sectors",
      "Investor engagement with domestic and international institutions, DFIs, and multilaterals",
      "Leadership in equities, fixed income sales, and capital markets advisory",
    ],
    expertise: [
      "Investment Banking",
      "Capital Raising and Transaction Structuring",
      "Debt and Equity Advisory",
      "Corporate Finance",
      "Investor Relations and Stakeholder Management",
      "Capital Markets Strategy and Execution",
    ],
    credentials: [
      "MBA, Lagos Business School",
      "Member, Chartered Institute for Securities and Investment (UK)",
      "Associate, Chartered Institute of Stockbrokers (Nigeria)",
      "Authorized Dealing Clerk, Nigerian Exchange Group",
      "SEC-Registered Sponsored Individual",
    ],
    previousRoles: [
      "ABSA Group Nigeria",
      "Renaissance Capital Securities Nigeria Limited",
      "CardinalStone Partners Limited",
      "WSTC Financial Services Limited",
      "LeadCapital Plc",
    ],
    achievements: [
      "Led and executed major debt and equity capital market transactions",
      "Structured financing solutions for corporates and institutional clients",
      "Managed relationships with global investors, DFIs, and government stakeholders",
      "Strengthened Regius Capital's position as a trusted issuing house and advisory firm",
    ],
    philosophy:
      "Simisola believes effective capital markets advisory combines technical precision, investor trust, and strategic clarity—enabling institutions to access capital efficiently while supporting sustainable growth.",
  },

  "martins-bamgbose": {
    name: "Martins Bamgbose",
    title: "Head of Business, Credit Assist",
    img: "https://raw.githubusercontent.com/DannyYo696/csassets/861d01a0b6204b09e6a514f80c3dafb988820b48/Martins%20Bamgbose.jpg",
    bio: "Strategic credit and structured finance leader with deep expertise in export finance, agribusiness, commodity lending, and corporate banking.",
    background:
      "As Head of Business at CreditAssist Investment Limited, Martins leads enterprise deal origination, capital structuring, and portfolio strategy. He drives the design and execution of structured financing solutions across priority sectors.",
    experience: [
      "Extensive leadership across credit, structured finance, and corporate banking",
      "Deal origination, capital structuring, and portfolio strategy leadership",
      "Export finance, agribusiness financing, and commodity lending expertise",
      "Trade finance structuring across exchange platforms and corporate ecosystems",
      "Development finance engagement and institutional partnership management",
    ],
    expertise: [
      "Structured Finance and Credit Strategy",
      "Export and Trade Finance",
      "Agribusiness and Commodity Financing",
      "Capital Structuring and Deal Origination",
      "Portfolio Strategy and Risk Management",
      "Enterprise and Institutional Financing",
    ],
    credentials: [
      "Advanced professional training in Agribusiness Finance",
      "Professional development in Credit Leadership and Financial Analysis",
    ],
    achievements: [
      "Structured and delivered complex lending solutions across agriculture and trade sectors",
      "Built and scaled credit portfolios from inception with strong risk discipline",
      "Designed bespoke financing instruments aligned with sector-specific realities",
      "Strengthened institutional partnerships across development and corporate finance ecosystems",
    ],
    philosophy:
      "Martins believes sustainable lending requires disciplined credit judgment, deep sector understanding, and structured capital solutions that enable enterprise growth while preserving long-term portfolio strength.",
  },

  "ada-boniface": {
    name: "Ada Boniface",
    title: "Managing Director, AfrikMoney",
    img: "https://picsum.photos/seed/tolulope/600/800",
    bio: "Senior financial services executive and transformation strategist with over 25 years of experience spanning commercial banking, institutional finance, and enterprise transformation.",
    background:
      "As Managing Director of AfrikMoney, the company behind Tiki by CapitalSage, Ada leads the strategic expansion of cross-border financial services. She combines governance discipline with innovation-led growth.",
    experience: [
      "25+ years across commercial banking, institutional finance, and financial transformation",
      "Leadership in cross-border financial services and digital platform expansion",
      "Enterprise transformation delivery across Tier One UK and African banking institutions",
      "Governance oversight, regulatory compliance, and risk management leadership",
      "Business architecture, programme delivery, and enterprise change execution",
    ],
    expertise: [
      "Financial Services Transformation",
      "Cross-Border Financial Infrastructure",
      "Enterprise Change and Programme Delivery",
      "Governance, Risk, and Regulatory Strategy",
      "Institutional Banking and Corporate Finance",
      "Business Architecture and Strategic Execution",
    ],
    credentials: [
      "Chartered Accountant",
      "UK-Certified Business Architect and Analyst",
    ],
    previousRoles: [
      "Corporate and Financial Institutions Leadership, GTBank UK",
      "Transformation Consultant via KY-WELLS Limited (Royal Bank of Scotland, HSBC, Infosys, Royal Bank of Canada)",
      "Assistant Vice President, FCMB Group Plc",
      "Banking career foundation at Guaranty Trust Bank Group",
    ],
    achievements: [
      "Led strategic expansion of AfrikMoney's cross-border financial services platform",
      "Delivered enterprise transformation mandates across Tier One UK banking institutions",
      "Strengthened governance, credit risk, and operational risk frameworks at GTBank UK",
      "Aligned financial technology initiatives with sustainable commercial and regulatory outcomes",
    ],
    philosophy:
      "Ada believes sustainable financial innovation must be built on strong governance, regulatory discipline, and strategic clarity—ensuring platforms scale responsibly while delivering lasting value across markets.",
  },

  "david-novak": {
    name: "David Novak",
    title: "Managing Director, Sagebrush Wealth",
    img: "https://picsum.photos/seed/tolulope/600/800",
    bio: "Financial services and fintech executive with over 15 years of leadership experience across Europe, the Middle East, and Asia.",
    background:
      "As Managing Director of Sagebrush Wealth FZE, the digital and virtual assets arm of CapitalSage Technology Group, David leads the strategic development and operational scaling of regulated digital financial services.",
    experience: [
      "15+ years of leadership across fintech, financial services, and digital assets",
      "Executive leadership in regulated financial and virtual asset environments",
      "Market entry strategy and international business expansion across global markets",
      "Payments, treasury, liquidity management, and digital asset infrastructure expertise",
      "Institutional relationship management, investor engagement, and board-level coordination",
    ],
    expertise: [
      "Digital Assets and Virtual Asset Strategy",
      "International Financial Services Expansion",
      "Governance, Risk, and Regulatory Alignment",
      "Payments and Treasury Infrastructure",
      "Institutional Partnerships and Market Development",
      "Commercial Execution and Operational Scaling",
    ],
    credentials: [
      "Degree in Financial Management",
      "Professional certifications in financial markets",
    ],
    previousRoles: [
      "Vice President, Argentex (Dubai International Financial Centre)",
      "General Manager, FTD Limited (Dubai Operations)",
      "Senior leadership roles at iBanFirst, scaling international B2B payments business",
      "Regional Sales Leadership, Saxo Bank (Central and Eastern Europe)",
    ],
    achievements: [
      "Led regulated digital asset business expansion within CapitalSage Technology Group",
      "Built and scaled financial services operations across Europe, Middle East, and Asia",
      "Successfully executed market entry strategies in regulated global financial centres",
      "Developed institutional partnerships supporting long-term financial platform growth",
    ],
    philosophy:
      "David believes sustainable digital finance must be built on strong governance, regulatory trust, and disciplined execution—ensuring innovation is delivered securely, transparently, and at global institutional standards.",
  },
}

// ─── Slug → profile key map ────────────────────────────────────────────────
// The about page doesn't generate slugs explicitly, so we map display names
// to the keys above. The Link href will use these keys directly.

export default function LeadershipProfilePage() {
  const params = useParams()
  const id = params?.id as string
  const profile = executiveProfiles[id]

  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 10)
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const closeMobileMenu = () => setIsMobileMenuOpen(false)

  if (!profile) {
    return (
      <div className="min-h-screen bg-[#0e172e] flex items-center justify-center">
        <div className="text-center text-white px-6">
          <h1 className="text-4xl font-bold mb-4">Profile Not Found</h1>
          <p className="text-white/60 mb-8">This executive profile does not exist.</p>
          <Link
            href="/about#leadership"
            className="inline-flex items-center gap-2 bg-primary text-white px-6 py-3 rounded-full font-semibold hover:opacity-90 transition-all"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Leadership
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      {/* ── Nav (mirrors about page) ── */}
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled ? "bg-[#0e172e] shadow-lg" : "bg-[#0e172e]/80 backdrop-blur-md"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 sm:py-4">
          <div className="flex items-center justify-between">
            <Link href="/" className="flex items-center z-50">
              <Image
                src="https://raw.githubusercontent.com/DannyYo696/svillage/3d0531e8db8f29c620e6ac147eaa837a041dc85d/cs-logo.webp"
                alt="CapitalSage Logo"
                width={60}
                height={60}
                className="object-contain sm:w-[70px] sm:h-[70px]"
                priority
              />
            </Link>

            <nav className="hidden lg:flex items-center gap-6 xl:gap-10 px-8 xl:px-10 py-3 bg-white/15 backdrop-blur-2xl rounded-full border border-white/30 shadow-[0_8px_30px_rgba(0,0,0,0.25)]">
              {["Home", "About Us", "Our Businesses", "Impact", "News", "Careers"].map((item) => (
                <Link
                  key={item}
                  href={item === "Home" ? "/" : item === "About Us" ? "/about" : `/${item.toLowerCase().replace(" ", "-")}`}
                  className="text-white text-sm font-medium hover:underline hover:underline-offset-4 transition-all"
                >
                  {item}
                </Link>
              ))}
            </nav>

            <Link
              href="/contact"
              className="hidden lg:inline-flex items-center gap-2 bg-white text-[#0e172e] px-4 xl:px-6 py-2 xl:py-2.5 rounded-full text-sm font-semibold hover:bg-gray-100 transition-all"
            >
              Have Questions?
              <span className="text-lg">↗</span>
            </Link>

            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden z-50 p-2 rounded-full bg-white/15 backdrop-blur-md border border-white/30 text-white hover:bg-white/25 transition-all"
            >
              {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* Mobile overlay */}
        <div
          className={`lg:hidden fixed inset-0 bg-black/60 backdrop-blur-sm transition-opacity duration-300 ${
            isMobileMenuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
          }`}
          onClick={closeMobileMenu}
        />
        <div
          className={`lg:hidden fixed top-0 right-0 bottom-0 w-[280px] sm:w-[320px] bg-white shadow-2xl transform transition-transform duration-300 ease-in-out ${
            isMobileMenuOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <div className="p-6 pt-20">
            <nav className="flex flex-col gap-6">
              {[
                { label: "Home", href: "/" },
                { label: "About Us", href: "/about" },
                { label: "Our Businesses", href: "/businesses" },
                { label: "Impact", href: "/impact" },
                { label: "News", href: "/news" },
                { label: "Careers", href: "/careers" },
              ].map(({ label, href }) => (
                <Link
                  key={label}
                  href={href}
                  onClick={closeMobileMenu}
                  className="text-foreground text-lg font-medium hover:text-primary transition-colors border-b border-border pb-4"
                >
                  {label}
                </Link>
              ))}
              <Link
                href="/contact"
                onClick={closeMobileMenu}
                className="mt-4 inline-flex items-center justify-center gap-2 bg-primary text-primary-foreground px-6 py-3 rounded-full text-base font-semibold hover:opacity-90 transition-all"
              >
                Have Questions? <span className="text-lg">↗</span>
              </Link>
            </nav>
          </div>
        </div>
      </nav>

      {/* ── Hero ── */}
      <section className="pt-24 sm:pt-28 pb-0 bg-[#0e172e] relative overflow-hidden">
        {/* Ambient glows */}
        <div className="absolute top-0 left-0 w-[600px] h-[600px] bg-primary/10 rounded-full blur-[120px] -translate-x-1/2 -translate-y-1/2 pointer-events-none" />
        <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-orange-500/8 rounded-full blur-[100px] translate-x-1/3 translate-y-1/3 pointer-events-none" />

        <div className="container mx-auto px-4 sm:px-6 relative z-10">
          {/* Breadcrumb */}
          <Link
            href="/about#leadership"
            className="inline-flex items-center gap-2 text-white/50 hover:text-white text-sm font-medium mb-8 sm:mb-12 transition-colors group"
          >
            <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
            Back to Leadership
          </Link>

          <div className="grid lg:grid-cols-2 gap-10 lg:gap-20 items-end pb-0">
            {/* Info side */}
            <div className="order-2 lg:order-1 pb-10 lg:pb-16">
              <span className="inline-block text-xs font-bold tracking-[0.2em] uppercase text-orange-400 mb-4">
                Executive Profile
              </span>
              <h1 className="text-3xl sm:text-4xl md:text-5xl xl:text-6xl font-bold text-white mb-3 leading-tight">
                {profile.name}
              </h1>
              <p className="text-base sm:text-lg text-[#ff8904] font-semibold mb-6 leading-snug">
                {profile.title}
              </p>
              <p className="text-white/65 text-base sm:text-lg leading-relaxed mb-8 max-w-lg">
                {profile.bio}
              </p>

              {/* Expertise pills */}
              <div className="flex flex-wrap gap-2">
                {profile.expertise.slice(0, 4).map((skill, i) => (
                  <span
                    key={i}
                    className="px-4 py-1.5 rounded-full border border-white/15 text-white/80 text-xs font-semibold bg-white/5 backdrop-blur-sm"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            {/* Image side */}
            <div className="order-1 lg:order-2 flex justify-center lg:justify-end">
              <div className="relative w-full max-w-[340px] sm:max-w-[400px] lg:max-w-[460px]">
                {/* Decorative frame */}
                <div className="absolute -inset-3 rounded-2xl bg-gradient-to-br from-primary/30 via-orange-500/10 to-transparent blur-sm" />
                <div className="absolute -inset-px rounded-2xl border border-white/10" />
                <img
                  src={profile.img}
                  alt={profile.name}
                  className="relative w-full rounded-2xl object-cover object-top"
                  style={{ height: "480px", maxHeight: "60vw" }}
                />
                {/* Bottom gradient bleed into page */}
                <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-[#0e172e] to-transparent rounded-b-2xl" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Background ── */}
      <section className="py-16 sm:py-20 bg-background">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="max-w-4xl mx-auto">
            <p className="text-xs font-bold tracking-[0.2em] uppercase text-primary mb-4">Background & Career</p>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-foreground mb-6">
              A career defined by impact
            </h2>
            <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
              {profile.background}
            </p>
            {profile.background2 && (
              <p className="text-base sm:text-lg text-muted-foreground leading-relaxed mt-4">
                {profile.background2}
              </p>
            )}
          </div>
        </div>
      </section>

      {/* ── Experience ── */}
      <section className="py-12 sm:py-16 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6">
          <p className="text-xs font-bold tracking-[0.2em] uppercase text-primary mb-4">Key Experience</p>
          <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-10">What sets them apart</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {profile.experience.map((exp, i) => (
              <div
                key={i}
                className="flex items-start gap-4 p-5 sm:p-6 bg-card rounded-xl border border-border hover:shadow-md transition-shadow"
              >
                <div className="w-8 h-8 rounded-full bg-orange-500/15 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <svg className="w-4 h-4 text-orange-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <p className="text-sm sm:text-base text-foreground leading-relaxed">{exp}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Expertise ── */}
      <section className="py-12 sm:py-16 bg-background">
        <div className="container mx-auto px-4 sm:px-6">
          <p className="text-xs font-bold tracking-[0.2em] uppercase text-primary mb-4">Areas of Expertise</p>
          <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-10">Core competencies</h2>
          <div className="flex flex-wrap gap-3">
            {profile.expertise.map((skill, i) => (
              <span
                key={i}
                className="px-5 py-2.5 rounded-full border border-primary/30 text-primary text-sm font-semibold bg-primary/5 hover:bg-primary/10 transition-colors"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ── Achievements ── */}
      <section className="py-12 sm:py-16 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6">
          <p className="text-xs font-bold tracking-[0.2em] uppercase text-primary mb-4">Key Achievements</p>
          <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-10">Milestones & impact</h2>
          <div className="grid sm:grid-cols-2 gap-6">
            {profile.achievements.map((achievement, i) => (
              <div key={i} className="flex gap-4 items-start">
                <div className="w-1 flex-shrink-0 self-stretch rounded-full bg-gradient-to-b from-orange-500 to-primary mt-1" style={{ minHeight: "40px" }} />
                <p className="text-base text-foreground font-medium leading-relaxed">{achievement}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Credentials (conditional) ── */}
      {profile.credentials && profile.credentials.length > 0 && (
        <section className="py-12 sm:py-16 bg-background">
          <div className="container mx-auto px-4 sm:px-6">
            <p className="text-xs font-bold tracking-[0.2em] uppercase text-primary mb-4">Credentials</p>
            <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-10">Education & certifications</h2>
            <div className="grid sm:grid-cols-2 gap-4">
              {profile.credentials.map((cred, i) => (
                <div
                  key={i}
                  className="flex items-center gap-3 p-4 sm:p-5 bg-card border border-border rounded-xl"
                >
                  <div className="w-2 h-2 rounded-full bg-primary flex-shrink-0" />
                  <p className="text-sm sm:text-base text-foreground">{cred}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── Previous Roles (conditional) ── */}
      {profile.previousRoles && profile.previousRoles.length > 0 && (
        <section className="py-12 sm:py-16 bg-muted/30">
          <div className="container mx-auto px-4 sm:px-6">
            <p className="text-xs font-bold tracking-[0.2em] uppercase text-primary mb-4">Previous Institutions</p>
            <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-10">Career history</h2>
            <div className="flex flex-wrap gap-3">
              {profile.previousRoles.map((role, i) => (
                <span
                  key={i}
                  className="px-4 py-2 rounded-lg border border-border bg-card text-sm text-foreground font-medium"
                >
                  {role}
                </span>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── Philosophy ── */}
      <section className="py-16 sm:py-20 bg-[#0e172e] relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-primary/8 rounded-full blur-[80px]" />
        </div>
        <div className="container mx-auto px-4 sm:px-6 relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <p className="text-xs font-bold tracking-[0.2em] uppercase text-orange-400 mb-6">Professional Philosophy</p>
            <blockquote className="text-xl sm:text-2xl md:text-3xl font-medium text-white leading-relaxed italic">
              "{profile.philosophy}"
            </blockquote>
            <div className="mt-8 flex items-center justify-center gap-4">
              <div className="h-px w-16 bg-gradient-to-r from-transparent to-primary" />
              <div className="w-2 h-2 rounded-full bg-orange-500" />
              <div className="h-px w-16 bg-gradient-to-l from-transparent to-primary" />
            </div>
            <p className="mt-4 text-white/60 font-semibold">{profile.name}</p>
            <p className="text-white/40 text-sm">{profile.title}</p>
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="py-16 sm:py-20 bg-background">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="relative overflow-hidden rounded-2xl sm:rounded-3xl bg-gradient-to-r from-primary to-primary/80 p-8 sm:p-12 text-center">
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl" />
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-white/10 rounded-full blur-3xl" />
            <div className="relative z-10">
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-4">
                Explore the full leadership team
              </h2>
              <p className="text-white/80 mb-8 max-w-xl mx-auto">
                Meet the experienced leaders driving innovation and excellence across Capital Sage Holdings.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link
                  href="/about#leadership"
                  className="inline-flex items-center justify-center gap-2 bg-white text-primary px-6 py-3 rounded-full text-sm font-semibold hover:bg-gray-100 transition-all"
                >
                  <ArrowLeft className="h-4 w-4" />
                  Back to Leadership
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center gap-2 bg-white/10 text-white border border-white px-6 py-3 rounded-full text-sm font-semibold hover:bg-white hover:text-primary transition-all"
                >
                  Contact Us
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer className="bg-muted/30 py-8 sm:py-12 border-t border-border">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8 mb-8">
            <div>
              <h3 className="font-bold text-foreground mb-3 text-base">About Us</h3>
              <ul className="space-y-2 text-muted-foreground text-sm">
                <li><Link href="/about" className="hover:text-foreground transition-colors">Who We Are</Link></li>
                <li><Link href="/about#leadership" className="hover:text-foreground transition-colors">Leadership</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold text-foreground mb-3 text-base">Our Businesses</h3>
              <ul className="space-y-2 text-muted-foreground text-sm">
                <li><Link href="/businesses/fintech" className="hover:text-foreground transition-colors">Fintech</Link></li>
                <li><Link href="/businesses/agribusiness" className="hover:text-foreground transition-colors">Agribusiness</Link></li>
                <li><Link href="/businesses/healthcare" className="hover:text-foreground transition-colors">Healthcare</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold text-foreground mb-3 text-base">Resources</h3>
              <ul className="space-y-2 text-muted-foreground text-sm">
                <li><Link href="/news" className="hover:text-foreground transition-colors">News</Link></li>
                <li><Link href="/impact" className="hover:text-foreground transition-colors">Impact Stories</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold text-foreground mb-3 text-base">Connect</h3>
              <ul className="space-y-2 text-muted-foreground text-sm">
                <li><Link href="/careers" className="hover:text-foreground transition-colors">Careers</Link></li>
                <li><Link href="/contact" className="hover:text-foreground transition-colors">Contact Us</Link></li>
              </ul>
            </div>
          </div>
          <div className="pt-6 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-muted-foreground">
            <p>© 2025 CapitalSage Holdings. All rights reserved.</p>
            <div className="flex gap-4">
              <Link href="/privacy" className="hover:text-foreground transition-colors">Privacy Policy</Link>
              <Link href="/terms" className="hover:text-foreground transition-colors">Terms of Service</Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}