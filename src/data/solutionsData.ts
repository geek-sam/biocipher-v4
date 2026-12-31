export type SolutionCategory =
  | "Clinical & Lab"
  | "AMR & Stewardship"
  | "Genomics"
  | "Public Health";

export type SolutionReadiness = "Commercial Today" | "Enterprise Scaling";

export interface SolutionItem {
  id: string;
  index: string;
  category: SolutionCategory;
  readiness: SolutionReadiness;
  title: string;
  targetUsers: string;
  description: string;
  capabilities: string[];
  regulatoryScope: string;
  image: string;
  imageAlt: string;
}

export const solutionCategories: ("All" | SolutionCategory)[] = [
  "All",
  "Clinical & Lab",
  "AMR & Stewardship",
  "Genomics",
  "Public Health",
];

export const readinessStyles: Record<
  SolutionReadiness,
  { badge: string; dot: string }
> = {
  "Commercial Today": {
    badge: "border-[#6ba985]/35 bg-success-soft text-[#2c6b48]",
    dot: "bg-[#6ba985]",
  },
  "Enterprise Scaling": {
    badge: "border-azure/25 bg-accent-soft text-azure",
    dot: "bg-sky",
  },
};

export const solutions: SolutionItem[] = [
  {
    id: "infectious-disease-detection",
    index: "01",
    category: "Clinical & Lab",
    readiness: "Commercial Today",
    title: "Infectious Disease Detection",
    targetUsers:
      "Tertiary Hospitals, Reference Laboratories, Clinical Microbiologists",
    description:
      "High-sensitivity molecular and sequencing-assisted pathogen identification for complex, culture-negative, and polymicrobial infections.",
    capabilities: [
      "Targeted molecular panels & broad-range metagenomic workflows",
      "Rapid taxonomic resolution across bacterial, viral, and fungal targets",
      "Automated quality control and contamination filtering",
    ],
    regulatoryScope:
      "Laboratory testing performed under accredited partner/clinical lab standards; metagenomic analytics currently offered as Research Use Only (RUO) or laboratory-developed test (LDT) support where applicable.",
    image: "/services/service-01.jpg",
    imageAlt: "Molecular and sequencing-assisted pathogen identification",
  },
  {
    id: "pathogen-genomics",
    index: "02",
    category: "Genomics",
    readiness: "Commercial Today",
    title: "Pathogen Genomics",
    targetUsers:
      "Hospital Infection Control, Biotech R&D, Academic Consortia",
    description:
      "End-to-end microbial whole-genome sequencing (WGS) and comparative genomics transforming raw reads into strain-level intelligence.",
    capabilities: [
      "De novo assembly, MLST typing, and high-resolution SNP phylogeny",
      "Virulence factor, plasmid, and mobile genetic element annotation",
      "Platform-agnostic ingestion (Illumina, Oxford Nanopore)",
    ],
    regulatoryScope:
      "Bioinformatics and genomic characterization pipelines provided for research, surveillance, and institutional quality improvement.",
    image: "/services/service-02.jpg",
    imageAlt: "Microbial whole-genome sequencing and comparative genomics",
  },
  {
    id: "amr-intelligence",
    index: "03",
    category: "AMR & Stewardship",
    readiness: "Enterprise Scaling",
    title: "AMR Intelligence",
    targetUsers:
      "Antimicrobial Stewardship Committees, Infectious Disease Physicians, Pharma",
    description:
      "Comprehensive antimicrobial resistance profiling linking genotypic resistance determinants with phenotypic susceptibility patterns.",
    capabilities: [
      "Multi-database resistance gene & point-mutation detection",
      "Dynamic institutional antibiogram generation & trend tracking",
      "Emerging MDR/XDR mechanism alerting (e.g., carbapenemases, ESBLs)",
    ],
    regulatoryScope:
      "Supports antimicrobial stewardship review; does not replace standardized phenotypic AST or independent clinical judgment.",
    image: "/images/amr-deaths.png",
    imageAlt: "Antimicrobial resistance profiling and stewardship analytics",
  },
  {
    id: "clinical-precision-medicine",
    index: "04",
    category: "Clinical & Lab",
    readiness: "Enterprise Scaling",
    title: "Clinical & Precision Medicine Intelligence",
    targetUsers:
      "Infectious Disease Specialists, Critical Care Units, Hospital CMOs",
    description:
      "Clinician-facing intelligence layer that synthesizes complex microbiology, genomic, and resistance signals into clear, structured summaries.",
    capabilities: [
      "Structured laboratory report interpretation support",
      "Context-aware diagnostic pathway insights",
      "HL7 FHIR / ABDM-compatible clinical workflow integration",
    ],
    regulatoryScope:
      "Clinical Decision Support (CDS) software intended to assist qualified healthcare professionals; not an autonomous diagnostic or prescribing system.",
    image: "/services/service-03.jpg",
    imageAlt: "Clinical and precision medicine decision support",
  },
  {
    id: "hospital-infection-intelligence",
    index: "05",
    category: "AMR & Stewardship",
    readiness: "Enterprise Scaling",
    title: "Hospital Infection Intelligence",
    targetUsers: "Hospital CEOs, Infection Control Officers, Healthcare Networks",
    description:
      "Continuous ward-level pathogen monitoring and genomic cluster analysis to identify and contain hospital-acquired infections (HAIs) early.",
    capabilities: [
      "Automated nosocomial transmission cluster detection",
      "ICU and high-risk ward resistance heatmaps",
      "Executive KPI dashboards for infection control compliance",
    ],
    regulatoryScope:
      "Operational and epidemiological intelligence tool for hospital quality and infection prevention teams.",
    image: "/images/lab-lag.png",
    imageAlt: "Ward-level hospital infection monitoring and analytics",
  },
  {
    id: "epidemiological-surveillance",
    index: "06",
    category: "Public Health",
    readiness: "Enterprise Scaling",
    title: "Epidemiological Surveillance",
    targetUsers:
      "Public Health Agencies, Ministries of Health, Multi-City Hospital Chains",
    description:
      "Population-scale genomic epidemiology and predictive surveillance infrastructure for regional AMR and outbreak intelligence.",
    capabilities: [
      "Spatiotemporal pathogen lineage and resistance trend tracking",
      "WHO GLASS-compatible data harmonization and export",
      "Federated, privacy-preserving multi-site data aggregation",
    ],
    regulatoryScope:
      "Designed for population-level public health surveillance with strict sovereign data residency controls.",
    image: "/services/service-04.jpg",
    imageAlt: "Population-scale genomic epidemiological surveillance",
  },
  {
    id: "biological-data-analytics",
    index: "07",
    category: "Genomics",
    readiness: "Commercial Today",
    title: "Biological Data Analytics",
    targetUsers:
      "Pharmaceutical R&D, Diagnostic Developers, Translational Researchers",
    description:
      "Enterprise computational biology services, custom multi-omics pipelines, and structured API access to pathogen intelligence.",
    capabilities: [
      "Custom metagenomic, transcriptomic, and comparative genomic workflows",
      "Biological knowledge graph querying via REST/GraphQL APIs",
      "Reproducible, audit-logged cloud-native execution environments",
    ],
    regulatoryScope:
      "Research Use Only (RUO) computational analytics and data engineering services.",
    image: "/services/service-05.jpg",
    imageAlt: "Enterprise computational biology and multi-omics analytics",
  },
];
