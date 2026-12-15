export type Credential = {
  title: string;
  category: string;
  id: string;
  short: string;
  note: string;
  documentTitle?: string;
  summary: string;
  issuer?: string;
  issued?: string;
  expires?: string;
  verify?: string;
};
export const sections = [
  {
    id: "about",
    label: "01 / About me",
    title: "There's always",
    accent: "more to the story.",
  },
  {
    id: "experience",
    label: "02 / Professional journey",
    title: "The story",
    accent: "so far.",
    lead: "Three organisations, different challenges and quite a few lessons along the way.",
  },
  {
    id: "expertise",
    label: "03 / Core expertise",
    title: "What I do",
    accent: "best.",
    lead: "Different challenges, often the same starting point: what could go wrong, why does it matter, and what can we do about it?",
  },
  {
    id: "certificates",
    label: "04 / Professional credentials",
    title: "Never done",
    accent: "learning.",
    lead: "The more I work in cybersecurity, the more I realise how much there is still to understand. Here are a few milestones along the way.",
  },
  {
    id: "frameworks",
    label: "05 / Knowledge & exposure",
    title: "The tools of",
    accent: "my trade.",
    lead: "Frameworks, regulations and technologies I've worked with or explored along the way. Each offers a different way of looking at security.",
  },
  {
    id: "recommendations",
    label: "06 / Recommendations",
    title: "In their",
    accent: "own words.",
  },
  {
    id: "contact",
    label: "07 / Get in touch",
    title: "Enough about me.",
    accent: "Let's talk.",
  },
];
export const transcript =
  'shovit@security:~$ whoami\nShovit Panigrahi\n\nshovit@security:~$ cat profile.json\n{\n  "role": "Corporate Information Security Analyst",\n  "company": "Nike",\n  "experience": "4+ years",\n  "specialisation": [\n    "Cybersecurity GRC",\n    "Third-Party Risk Management",\n    "AI Governance",\n    "Security Compliance",\n    "Business Continuity"\n  ],\n  "location": "Bengaluru, India"\n}\n\nshovit@security:~$ ./assess_risk.sh\n[OK] Governance framework loaded\n[OK] Security controls validated\n[OK] Risk assessment initialised\nSystem ready.';
export const linkedin = "https://www.linkedin.com/in/connectshovit/";
export const frameworks = [
  {
    label: "Standards",
    title: "Frameworks & standards",
    description:
      "A common language for understanding risk, evaluating controls and making sense of security requirements.",
    groups: [
      [
        "",
        [
          "ISO/IEC 27001",
          "NIST Cybersecurity Framework",
          "SOC 2 Type II",
          "ISO/IEC 42001",
          "ISO 22301",
          "ISO 31000",
          "PCI DSS Fundamentals",
        ],
      ],
    ],
  },
  {
    label: "Regulation",
    title: "Regulatory knowledge",
    description:
      "Security doesn't exist in isolation. Understanding the rules businesses operate under is an important part of understanding their risks.",
    groups: [
      [
        "Professional exposure",
        [
          "SEBI Cybersecurity and Cyber Resilience Framework",
          "SEBI Cloud Adoption Framework",
          "RBI Cybersecurity Guidelines",
          "GDPR-related security assessments",
        ],
      ],
    ],
  },
  {
    label: "Technology",
    title: "Technology & platforms",
    description:
      "The platforms I use to bring structure to assessments, keep track of risks and make information easier to understand.",
    groups: [
      [
        "Platforms & tools",
        ["ServiceNow", "Jira", "Confluence", "Power BI", "Microsoft 365"],
      ],
      [
        "Additional knowledge",
        [
          "Amazon Web Services",
          "Cloud security",
          "Artificial intelligence",
          "Identity and access management",
        ],
      ],
    ],
  },
] as const;
export const introCopy =
  "I work in Information Security at Nike, helping businesses understand the risks behind the technology they use, the suppliers they trust and the decisions they make.";
export const jobs = [
  {
    short: "Nike",
    org: "Nike",
    role: "Corporate Information Security Analyst",
    date: "August 2025 – Present",
    area: "",
    city: "Bengaluru",
    story:
      "At Nike, I work with security, procurement and business teams on third-party risk, business resilience and AI risk assessments. My work involves understanding how suppliers protect information, prepare for disruptions and manage security risks. I've also developed procurement procedures to bring greater clarity and consistency to vendor risk decisions.",
    award: "Nike High Five Recognition",
    reason:
      "Recognised for developing procurement procedures that improved vendor risk intake, tiering and assessment decisions.",
    headline: "Bringing it all together.",
  },
  {
    short: "KPMG",
    org: "KPMG",
    role: "Associate Consultant",
    date: "November 2024 – August 2025",
    area: "Cybersecurity & Risk Advisory",
    city: "Pune",
    story:
      "At KPMG, I stepped into the world of financial services and regulatory compliance. I worked with broking, asset management and lending businesses, helping them identify security gaps, assess controls and address SEBI and RBI requirements. From onsite audits and cloud governance to developing policies and reporting dashboards, I saw how regulatory expectations translate into everyday business decisions.",
    award: "",
    reason: "",
    headline: "A different side of security.",
  },
  {
    short: "EY",
    org: "EY",
    role: "Cybersecurity Analyst 3",
    date: "October 2022 – November 2024",
    area: "Third-Party Risk Management",
    city: "Pune",
    story:
      "EY was my introduction to cybersecurity at an enterprise scale. I assessed over 100 vendors, managed 20+ concurrent security reviews and spent much of my time examining security evidence, documenting risks and following up on remediation. Working with business, security and Legal teams taught me how much goes into a single risk decision.",
    award: "Two consecutive Quarterly Spot Awards",
    reason:
      "Recognised for assessment quality, delivery and stakeholder engagement.",
    headline: "Where it all began.",
  },
] as const;
export const skills = [
  {
    title: "Third-Party Risk Management",
    label: "Third-party risk",
    description:
      "Understanding the risks that come with relying on external suppliers and helping businesses make informed decisions about those relationships.",
    topics: [
      "Vendor security assessments",
      "Security evidence validation",
      "Risk tiering and assessment scoping",
      "Risk treatment and remediation",
    ],
    credentials: ["iso-27001"],
    anchor: 0,
    question: "Who are we putting our trust in?",
  },
  {
    title: "Cybersecurity Governance & Risk",
    label: "Governance",
    description:
      "Helping organisations turn security requirements into practical policies, processes and decisions.",
    topics: [
      "Risk lifecycle management",
      "Policy and procedure development",
      "Risk register management",
      "Cybersecurity maturity assessments",
    ],
    credentials: ["iso-31000"],
    anchor: 1,
    question: "Are we managing the risks that matter?",
  },
  {
    title: "AI Governance & Risk",
    label: "AI risk",
    description:
      "Looking at how AI is used, what information it handles and the risks that come with introducing it into business processes.",
    topics: [
      "AI and GenAI risk assessments",
      "AI security controls",
      "Data handling and privacy",
      "AI management systems knowledge",
    ],
    credentials: ["iso-42001", "aws-ai-practitioner"],
    anchor: 2,
    question: "Just because we can, should we?",
  },
  {
    title: "Regulatory & Technology Risk",
    label: "Regulation",
    description:
      "Understanding regulatory expectations and helping businesses address gaps in their security practices.",
    topics: [
      "SEBI and RBI requirements",
      "Regulatory gap assessments",
      "Cloud governance",
      "Remediation planning",
    ],
    credentials: ["aws-cloud-practitioner"],
    anchor: 7,
    question: "What does compliance look like in practice?",
  },
  {
    title: "Business & Operational Resilience",
    label: "Resilience",
    description:
      "Assessing how prepared organisations and their suppliers are to respond to disruptions and recover critical services.",
    topics: [
      "Business continuity assessments",
      "Disaster recovery assessments",
      "Recovery objectives",
      "Recovery testing and validation",
    ],
    credentials: ["iso-22301"],
    anchor: 3,
    question: "What happens when things stop working?",
  },
  {
    title: "Security Assurance & Auditing",
    label: "Assurance",
    description:
      "Looking beyond documented controls to understand whether the available evidence supports their effectiveness.",
    topics: [
      "IT general controls testing",
      "Identity and privileged access reviews",
      "SOC 2 Type II reports",
      "ISO 27001 evidence reviews",
    ],
    credentials: ["microsoft-sc-900"],
    anchor: 6,
    question: "What does the evidence actually tell us?",
  },
] as const;
export const cert: Credential[] = [
  {
    id: "iso-27001",
    short: "ISO 27001",
    documentTitle:
      "CQI and IRCA Certified ISO/IEC 27001:2022 Information Security Management Systems (ISMS) Lead Auditor Training Course (PR373)",
    title: "ISO/IEC 27001:2022 Lead Auditor Training",
    category: "01 / Information security",
    issuer: "BSI Training Academy",
    issued: "27–31 May 2024",
    summary:
      "Understanding how information security management systems are assessed, audited and improved.",
    note: "I passed the assessments for BSI’s CQI and IRCA certified course. The training covers how to audit an information security management system.",
  },
  {
    id: "iso-42001",
    short: "ISO 42001",
    title: "ISO 42001 AIMS Lead Auditor",
    category: "02 / AI governance",
    issuer: "Global Skill Development Council",
    issued: "20 Oct 2026",
    summary:
      "Exploring how organisations can govern and manage artificial intelligence responsibly.",
    note: "This qualification covers auditing how an organisation manages AI. It includes planning audits, reporting findings and following up on corrective actions.",
    expires: "20 Oct 2031",
    documentTitle: "Certified ISO 42001:2023 Lead Auditor",
  },
  {
    id: "iso-22301",
    short: "ISO 22301",
    title: "ISO 22301 BCM Lead Auditor",
    category: "03 / Business resilience",
    issuer: "Global Skill Development Council",
    issued: "29 Oct 2026",
    summary:
      "Understanding how businesses prepare for disruption and maintain critical operations.",
    note: "This credential covers auditing business continuity management systems. It focuses on how organisations prepare for disruption and keep critical services running.",
    documentTitle: "Certified ISO 22301:2019 Lead Auditor",
  },
  {
    id: "iso-31000",
    short: "ISO 31000",
    title: "ISO 31000 Risk Manager",
    category: "04 / Risk management",
    issuer: "Global Skill Development Council",
    issued: "2 Nov 2026",
    summary:
      "A structured approach to understanding, evaluating and treating risk.",
    note: "This credential covers identifying, analysing and evaluating risk. It helps me explain which risks need attention and how to choose a response.",
    documentTitle: "Certified ISO 31000:2018 Risk Manager",
  },
  {
    id: "aws-ai-practitioner",
    short: "AWS AI",
    title: "AWS Certified AI Practitioner",
    category: "05 / Artificial intelligence",
    issuer: "Amazon Web Services",
    issued: "22 Aug 2026",
    summary:
      "Building a foundation in artificial intelligence, machine learning and generative AI.",
    note: "This certification covers AI, machine learning and generative AI on AWS. It connects model selection with responsible use, security and governance.",
    expires: "22 Aug 2029",
    verify: "https://aws.amazon.com/verification",
  },
  {
    id: "aws-cloud-practitioner",
    short: "AWS Cloud",
    title: "AWS Certified Cloud Practitioner",
    category: "06 / Cloud computing",
    issuer: "Amazon Web Services",
    issued: "18 Sep 2026",
    summary:
      "Understanding cloud services, security and the shared responsibility model.",
    note: "This certification covers AWS services, cloud costs and security basics. It helps me explain which controls belong to AWS and which belong to the customer.",
    expires: "18 Sep 2029",
    verify: "https://aws.amazon.com/verification",
  },
  {
    id: "microsoft-sc-900",
    short: "SC-900",
    documentTitle:
      "Microsoft Certified: Security, Compliance, and Identity Fundamentals",
    title:
      "Microsoft Certified: Security, Compliance, and Identity Fundamentals (SC-900)",
    category: "07 / Security & identity",
    issuer: "Microsoft",
    issued: "29 Sep 2023",
    summary:
      "Exploring security, identity and compliance across the Microsoft ecosystem.",
    note: "This credential covers identity, access and compliance across Microsoft cloud services. It connects sign-in controls with data protection and security monitoring.",
  },
];
export const degrees = [
  [
    "Master of Science in Information Security",
    "Indira Gandhi National Open University",
    "In progress",
  ],
  [
    "Postgraduate Certificate in Cyber Law",
    "Indira Gandhi National Open University",
    "2025",
  ],
  [
    "Postgraduate Diploma in Information Security",
    "Indira Gandhi National Open University",
    "2023",
  ],
  [
    "Bachelor of Technology in Computer Science Engineering",
    "Institute of Technical Education and Research, SOA University",
    "2018 – 2022",
  ],
] as const;
