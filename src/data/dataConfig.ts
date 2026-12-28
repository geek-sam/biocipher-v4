export interface Service {
  number: string;
  category: string;
  title: string;
  description: string;
  offerings: string[];
  image: string;
  testimonial: string;
  author: string;
  role: string;
  avatar: string;
}

export const services: Service[] = [
  {
    number: "01",
    category: "Commercial Today",
    title: "Biological Data Intelligence",
    description:
      "High-resolution molecular diagnostics, microbial whole-genome sequencing (WGS), metagenomics, and structured biological data curation.",
    offerings: [
      "Pathogen detection & characterization",
      "Microbial WGS & metagenomics",
      "Multi-omics data curation",
      "Standardized QC & bioinformatics",
    ],
    image: "/services/service-01.jpg",
    testimonial:
      "BioCipher brought clarity, structure, and expertise to every stage of our clinical research journey.",
    author: "James Martin",
    role: "CEO, Hamilton",
    avatar: "/team/james.png",
  },
  {
    number: "02",
    category: "Enterprise Scaling",
    title: "AI & Computational Intelligence",
    description:
      "Proprietary bioinformatics pipelines, biological knowledge graphs, predictive resistance modeling, and modular data APIs.",
    offerings: [
      "AI/ML pathogen & AMR analytics",
      "Biological knowledge graphs",
      "Predictive modeling & APIs",
      "Cloud-native computational workflows",
    ],
    image: "/services/service-02.jpg",
    testimonial:
      "Their scientific expertise and collaborative approach helped us move our research forward with greater confidence.",
    author: "Alex Morgan",
    role: "Founder, Northstar",
    avatar: "/team/alex.png",
  },
  {
    number: "03",
    category: "Enterprise Scaling",
    title: "Clinical & Precision Medicine Intelligence",
    description:
      "Translating complex genomic and microbiological signals into clinician-ready antimicrobial stewardship and hospital infection intelligence.",
    offerings: [
      "AMR profiling & antibiograms",
      "Clinical decision-support (CDS)",
      "Hospital infection intelligence",
      "Stewardship analytics workflows",
    ],
    image: "/services/service-03.jpg",
    testimonial:
      "BioCipher helped us bring greater consistency and confidence to our clinical data processes.",
    author: "Daniel Carter",
    role: "COO, Elevate",
    avatar: "/team/david.png",
  },
  {
    number: "04",
    category: "Enterprise Scaling",
    title: "Epidemiological & Population Intelligence",
    description:
      "Genomic epidemiology, longitudinal AMR surveillance, and early-warning outbreak intelligence for hospital networks and public health.",
    offerings: [
      "Genomic epidemiology & clustering",
      "Regional & hospital AMR surveillance",
      "Predictive outbreak modeling",
      "Public health data integration",
    ],
    image: "/services/service-04.jpg",
    testimonial:
      "Their attention to quality and regulatory requirements made our research processes more structured and dependable.",
    author: "Sarah Williams",
    role: "CMO, Forma",
    avatar: "/team/priya.png",
  },
  {
    number: "05",
    category: "R&D & Co-Development",
    title: "Therapeutic & Biological Innovation",
    description:
      "Computational bacteriophage discovery, phage-host interaction intelligence, and curated MDR datasets for next-generation antimicrobial R&D.",
    offerings: [
      "Phage discovery & characterization",
      "Phage-host interaction modeling",
      "Antimicrobial target identification",
      "Pharma co-development datasets",
    ],
    image: "/services/service-05.jpg",
    testimonial:
      "BioCipher understands that successful clinical research begins with strong relationships and meaningful collaboration.",
    author: "Michael Reed",
    role: "CEO, Meridian",
    avatar: "/testimonials/marcus.png",
  },
];

export interface Stages {
  stage: string;
  title: string;
  tags: string[];
  selected: boolean;
  category: string;
  description: string;
}

export const stages: Stages[] = [
  {
    stage: "01",
    category: "Commercial Today",
    tags: ["ISO-aligned SOPs", "LIMS Native"],
    selected: true,
    title: "Biological Samples",
    description:
      "Standardized pre-analytical intake, chain-of-custody tracking, consent verification, and laboratory quality gating.",
  },
  {
    stage: "02",
    category: "Commercial Today",
    tags: ["WGS & Metagenomics", "Multi-Platform"],
    selected: false,
    title: "Molecular & Genomic Data",
    description:
      "Targeted molecular assays, Whole-Genome Sequencing (WGS), and shotgun metagenomics across short- and long-read platforms.",
  },
  {
    stage: "03",
    category: "Commercial Today",
    tags: ["Knowledge Graph", "Curated AMR Markers"],
    selected: false,
    title: "Biological Intelligence",
    description:
      "Automated taxonomic profiling, virulence factor annotation, AMR gene/mutation calling, and knowledge graph integration.",
  },
  {
    stage: "04",
    category: "Enterprise Scaling",
    tags: ["HL7 FHIR / ABDM", "Clinician-in-the-Loop"],
    selected: false,
    title: "Clinical Intelligence",
    description:
      "Clinician-facing decision support synthesis, antimicrobial stewardship analytics, and structured report interpretation.",
  },
  {
    stage: "05",
    category: "Enterprise Scaling",
    tags: ["Federated Surveillance", "Outbreak Sign..."],
    selected: false,
    title: "Population Intelligence",
    description:
      "Genomic epidemiology, transmission cluster detection, spatiotemporal AMR trend modeling, and early-warning analytics.",
  },
  {
    stage: "06",
    category: "R&D & Co-Development",
    tags: ["Phage-Host AI", "Target Discovery"],
    selected: false,
    title: "Therapeutic Innovation",
    description:
      "Computational phage-host matching, receptor-binding protein analysis, and AI-assisted antimicrobial target prioritization.",
  },
];

export interface TeamMember {
  id: number;
  name: string;
  role: string;
  image: string;
  bio: string;
  email: string;
  socials: {
    x?: string;
    linkedin?: string;
    instagram?: string;
    facebook?: string;
  };
}

export const teamMembers: TeamMember[] = [
  {
    id: 1,
    name: "Koraline Spencer",
    role: "Founder & CEO",
    image: "/team/koraline.png",
    bio: "Koraline built BioCipher after a decade leading growth at two venture-backed startups, where she took both from Series A through acquisition. She founded BioCipher to give mid-market companies access to the same caliber of growth strategy that used to be reserved for companies with eight-figure budgets. She specializes in go-to-market architecture and has personally led engagements that have generated over ₹200M in client revenue.",
    email: "koraline@biocipher.com",
    socials: {
      x: "https://x.com/",
      linkedin: "https://linkedin.com/",
      instagram: "https://instagram.com/",
      facebook: "https://facebook.com/",
    },
  },
  {
    id: 2,
    name: "Priya Sharma",
    role: "Head of Growth Strategy",
    image: "/team/priya.png",
    bio: "Priya leads growth strategy at BioCipher, helping businesses identify new opportunities, sharpen their positioning and develop strategies that create measurable commercial impact.",
    email: "priya@biocipher.com",
    socials: {
      x: "https://x.com/",
      linkedin: "https://linkedin.com/",
      instagram: "https://instagram.com/",
    },
  },
  {
    id: 3,
    name: "James Okoro",
    role: "Senior Growth Consultant",
    image: "/team/james.png",
    bio: "James works closely with leadership teams to uncover growth opportunities, improve commercial performance and turn strategic priorities into practical execution plans.",
    email: "james@biocipher.com",
    socials: {
      linkedin: "https://linkedin.com/",
      instagram: "https://instagram.com/",
    },
  },
  {
    id: 4,
    name: "Alex Tanaka",
    role: "Growth Operations Lead",
    image: "/team/alex.png",
    bio: "Alex builds the systems and operational processes that help teams work more efficiently, improve visibility and create repeatable revenue operations.",
    email: "alex@biocipher.com",
    socials: {
      x: "https://x.com/",
      linkedin: "https://linkedin.com/",
    },
  },
  {
    id: 5,
    name: "David Wilson",
    role: "Head of Client Solutions",
    image: "/team/david.png",
    bio: "David leads client solutions, ensuring every engagement is aligned with business objectives and delivers meaningful outcomes for BioCipher's clients.",
    email: "david@biocipher.com",
    socials: {
      linkedin: "https://linkedin.com/",
      facebook: "https://facebook.com/",
    },
  },
  {
    id: 6,
    name: "Rachel Andersen",
    role: "Revenue Strategist",
    image: "/team/rachel.png",
    bio: "Rachel specializes in revenue strategy, helping businesses optimize their customer journeys, strengthen commercial models and build sustainable growth.",
    email: "rachel@biocipher.com",
    socials: {
      linkedin: "https://linkedin.com/",
      instagram: "https://instagram.com/",
    },
  },
];

export interface Testimonial {
  id: number;
  quote: string;
  description?: string;
  name: string;
  role: string;
  avatar: string;
  logo?: string;
}

export const testimonials: Testimonial[] = [
  {
    id: 1,
    quote:
      "Working with BioCipher transformed how we approach clinical research. Their attention to detail and commitment to quality made a meaningful difference.",
    name: "Marcus Thompson",
    role: "Clinical Operations Director",
    avatar: "/testimonials/marcus.png",
    logo: "/images/testimonials/theo-signature.svg",
  },
  {
    id: 2,
    quote:
      "BioCipher understood our research objectives from the beginning. Their expertise and collaborative mindset helped us navigate complex clinical development challenges.",
    name: "David Kim",
    role: "Head of Research & Development",
    avatar: "/testimonials/david.png",
  },
  {
    id: 3,
    quote:
      "What sets BioCipher apart is their commitment to building lasting partnerships. Their team brings together scientific knowledge, reliability, and a genuine focus on progress.",
    name: "Jennifer Holland",
    role: "Clinical Research Partner",
    avatar: "/testimonials/jennifer.png",
  },
];

export interface PricingPlan {
  id: string;
  name: string;
  subtitle: string;
  price: string;
  period?: string;
  description: string;
  features: string[];
  icon: "sprint" | "partnership" | "custom";
  popular?: boolean;
}

export const pricingPlans: PricingPlan[] = [
  {
    id: "sprint",
    name: "Growth Sprint",
    subtitle: "Starts at ₹2500/mo",
    price: "₹2500",
    period: "/mo",
    description:
      "A focused, 8-week engagement to diagnose your biggest growth blocker and build the plan to fix it.",
    icon: "sprint",
    features: [
      "Full-funnel diagnostic audit",
      "90-day growth roadmap",
      "Weekly strategy sessions",
      "Conversion optimization plan",
      "30-day post-engagement check-in",
    ],
  },
  {
    id: "partnership",
    name: "Growth Partnership",
    subtitle: "Starts at ₹8500/mo",
    price: "₹8500",
    period: "/mo",
    description:
      "An ongoing strategic growth partnership. We work alongside your team to execute, optimize and scale your revenue engine.",
    icon: "partnership",
    popular: true,
    features: [
      "Dedicated growth strategy team",
      "Full-funnel growth execution",
      "Weekly leadership sessions",
      "Revenue operations optimization",
      "Continuous experimentation",
      "Monthly performance reviews",
    ],
  },
  {
    id: "custom",
    name: "Custom",
    subtitle: "Get a quote",
    price: "Custom",
    description:
      "A tailored engagement designed around your business model, growth objectives and operational requirements.",
    icon: "custom",
    features: [
      "Bespoke growth strategy",
      "Custom engagement roadmap",
      "Flexible team structure",
      "Dedicated strategic support",
      "Customized performance reporting",
    ],
  },
];

export interface FAQItem {
  question: string;
  answer: string;
}

export interface FAQCategory {
  id: string;
  label: string;
  questions: FAQItem[];
}

export const faqCategories: FAQCategory[] = [
  {
    id: "general",
    label: "General",
    questions: [
      {
        question: "What exactly does BioCipher do?",
        answer:
          "BioCipher supports clinical research and medical innovation through research and development, clinical trial management, clinical data management, regulatory support, and site collaboration. We work alongside research teams and healthcare organizations to streamline clinical development and help turn scientific discoveries into meaningful healthcare solutions.",
      },
      {
        question: "What industries do you work with?",
        answer:
          "We work with organizations across the healthcare, pharmaceutical, biotechnology, medical technology, and clinical research sectors. Our solutions are designed to support organizations involved in medical research, therapeutic development, and clinical trials.",
      },
      {
        question:
          "How is BioCipher different from other research organizations?",
        answer:
          "We bring together scientific expertise, operational excellence, and a collaborative approach to clinical research. Rather than focusing on isolated activities, we emphasize the complete research journey, helping teams navigate complex processes while maintaining quality, efficiency, and regulatory alignment.",
      },
      {
        question: "Who will we work with at BioCipher?",
        answer:
          "You collaborate with research professionals and specialists who understand the clinical development landscape. Our team works alongside your leadership, clinical operations, research, and regulatory teams to align expertise with your study requirements and objectives.",
      },
    ],
  },
  {
    id: "pricing",
    label: "Pricing",
    questions: [
      {
        question: "How much do BioCipher services cost?",
        answer:
          "The cost depends on the nature, complexity, and scope of your research requirements. Factors such as study design, trial duration, operational needs, and level of support influence the overall engagement. Contact our team to discuss your requirements and receive a tailored proposal.",
      },
      {
        question: "Do you offer customized research solutions?",
        answer:
          "Yes. We understand that every clinical research project has unique requirements. We develop tailored solutions based on your research objectives, therapeutic focus, operational needs, and development priorities.",
      },
      {
        question: "Is there a minimum engagement period?",
        answer:
          "Engagement timelines vary depending on the scope and complexity of the project. We work with you to define realistic milestones, deliverables, and timelines that align with your clinical development objectives.",
      },
      {
        question: "Can we schedule an initial consultation?",
        answer:
          "Absolutely. We offer an initial consultation to understand your research goals, discuss your challenges, and explore how BioCipher can support your clinical development journey. Get in touch with our team to schedule a conversation.",
      },
    ],
  },
  {
    id: "process",
    label: "Process",
    questions: [
      {
        question: "How does the engagement process work?",
        answer:
          "Our approach follows four key phases: Discover, Design, Execute, and Advance. We begin by understanding your research objectives and assessing requirements. Next, we develop a tailored strategy, coordinate execution, and continuously evaluate progress to support meaningful research outcomes.",
      },
      {
        question: "How quickly can we get started?",
        answer:
          "Getting started begins with an initial consultation to understand your research requirements. Once the scope, objectives, and expectations are aligned, we establish the engagement plan, define key milestones, and initiate the onboarding process.",
      },
      {
        question: "Will our internal research team be involved?",
        answer:
          "Yes. Collaboration is central to our approach. We work closely with your existing researchers, clinical operations teams, investigators, and other relevant stakeholders to ensure alignment throughout the research process.",
      },
      {
        question: "How do you ensure quality throughout clinical research?",
        answer:
          "We emphasize structured processes, quality-focused execution, appropriate documentation, and regulatory alignment. Our approach incorporates ongoing oversight and performance monitoring to help maintain consistency and accountability throughout the research journey.",
      },
    ],
  },
  {
    id: "results",
    label: "Results",
    questions: [
      {
        question: "How soon can we expect to see results?",
        answer:
          "Timelines depend on the research objectives, study design, therapeutic area, and complexity of the project. We establish clear milestones and focus on maintaining progress throughout each phase of clinical development.",
      },
      {
        question: "What outcomes can we expect from working with BioCipher?",
        answer:
          "Our goal is to support more structured clinical research, efficient trial operations, stronger collaboration, and reliable research processes. Specific outcomes depend on your project scope, requirements, and development objectives.",
      },
      {
        question: "Do you provide research progress reports?",
        answer:
          "Yes. Reporting and performance reviews can be structured around your project requirements. These may include study progress, operational milestones, data quality indicators, and relevant performance insights to help stakeholders stay informed.",
      },
      {
        question: "What happens after a research engagement ends?",
        answer:
          "We aim to support a smooth transition by documenting relevant processes, sharing project insights, and aligning on next steps. Depending on the engagement, continued support may also be discussed to address evolving research needs and future development priorities.",
      },
    ],
  },
];

export interface Insight {
  id: number;
  category: string;
  date: string;
  title: string;
  image: string;
  slug: string;
}

export const insights: Insight[] = [
  {
    id: 1,
    category: "Technology Selection",
    date: "March 4, 2026",
    title: "Your CRM is not the problem. Your process is.",
    image: "/insights/insight-01.png",
    slug: "your-crm-is-not-the-problem",
  },
  {
    id: 2,
    category: "Implementation",
    date: "March 3, 2026",
    title: "5 growth levers most companies ignore until it is too late.",
    image: "/insights/insight-02.png",
    slug: "5-growth-levers-companies-ignore",
  },
];

export interface Values {
  tag: string;
  title: string;
  description: string;
  CTA: string;
  outcome: string[];
}

export const value: Values[] = [
  {
    tag: "Hospital CEOs & Clinicians",
    title:
      "Turn Fragmented Microbiology Data into Hospital-Wide Clinical Intelligence",
    description:
      "Reduce blind empirical therapy, strengthen antimicrobial stewardship programs (AMSP), and detect hospital-acquired infection (HAI) clusters earlier—without adding cognitive burden to clinicians.",

    CTA: "Explore Hospital & Clinical Solutions",
    outcome: [
      "Real-time ward-level AMR dashboards and dynamic antibiograms",
      "Structured genomic and phenotypic report interpretation for complex infections",
      "HL7 FHIR and ABDM-ready integration with existing HIS and LIMS",
    ],
  },

  {
    tag: "Pharma & Biotech R&D",
    title:
      "Accelerate Antimicrobial & Phage Discovery with Curated Pathogen Intelligence",
    description:
      "Access longitudinal, deeply characterized multidrug-resistant (MDR) pathogen datasets and computational phage-host interaction models to de-risk early discovery and clinical trial stratification.",

    CTA: "Discuss Pharma & R&D Co-Development",
    outcome: [
      "De-identified, consent-governed genomic & phenotypic MDR datasets",
      "Computational phage-host matching and resistance mechanism mapping",
      "Co-development partnerships for novel antimicrobials and companion analytics",
    ],
  },

  {
    tag: "Public Health & Governments",
    title:
      "Build Sovereign, Real-Time Genomic Surveillance & Early-Warning Infrastructure",
    description:
      "Deploy interoperable pathogen surveillance platforms that connect sentinel laboratories, hospitals, and national public health agencies with strict data residency and governance.",

    CTA: "Request Public Health Architecture Brief",
    outcome: [
      "Automated genomic epidemiology and transmission cluster alerts",
      "Standardized AMR reporting aligned with WHO GLASS frameworks",
      "Federated, privacy-preserving analytics respecting national data sovereignty",
    ],
  },

  {
    tag: "Research Institutions",
    title:
      "Scale Multi-Omics & Computational Microbiology Without Infrastructure Bottlenecks",
    description:
      "Collaborate with BioCipher.ai on translational infectious disease studies using validated bioinformatics pipelines, cloud-native compute, and structured biological knowledge graphs.",

    CTA: "Initiate Research Collaboration",
    outcome: [
      "End-to-end WGS, metagenomics, and reproducible bioinformatics workflows",
      "Joint grant and translational research co-authoring frameworks",
      "API access to curated pathogen-AMR knowledge graphs for academic discovery",
    ],
  },

  {
    tag: "Global Investors",
    title:
      "Category-Defining Biological Data Intelligence Built for Global Scale",
    description:
      "BioCipher.ai combines immediate commercial traction in biological data generation and hospital intelligence with a compounding data flywheel powering high-margin SaaS and long-term therapeutic innovation.",

    CTA: "Connect with Investor Relations",
    outcome: [
      "Disciplined 3-horizon model: Services -> Recurring Intelligence SaaS -> Therapeutic IP",
      "India-origin cost & pathogen-diversity advantage engineered for global markets",
      "API-first, foundation-model-ready architecture with privacy-by-design governance",
    ],
  },
];
