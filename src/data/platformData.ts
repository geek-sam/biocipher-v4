export type PlatformCategory =
  | "Commercial Today"
  | "Enterprise Scaling"
  | "R&D & Co-Development";

export interface PlatformStageSpec {
  inputs: string;
  process: string;
  outputs: string;
  governance: string;
}

export interface PlatformStage {
  stage: string;
  title: string;
  specTitle: string;
  tags: string[];
  category: PlatformCategory;
  description: string;
  spec: PlatformStageSpec;
}

export const categoryStyles: Record<
  PlatformCategory,
  {
    dot: string;
    badgeBg: string;
    badgeText: string;
    badgeBorder: string;
    darkBadgeBg: string;
    darkBadgeText: string;
    darkBadgeBorder: string;
    activeRing: string;
  }
> = {
  "Commercial Today": {
    dot: "bg-[#6ba985]",
    badgeBg: "bg-success-soft",
    badgeText: "text-[#2c6b48]",
    badgeBorder: "border-[#6ba985]/35",
    darkBadgeBg: "bg-[#6ba985]/15",
    darkBadgeText: "text-[#a6dfc0]",
    darkBadgeBorder: "border-[#6ba985]/40",
    activeRing: "border-[#6ba985]",
  },
  "Enterprise Scaling": {
    dot: "bg-sky",
    badgeBg: "bg-accent-soft",
    badgeText: "text-azure",
    badgeBorder: "border-azure/25",
    darkBadgeBg: "bg-sky/15",
    darkBadgeText: "text-sky",
    darkBadgeBorder: "border-sky/40",
    activeRing: "border-sky",
  },
  "R&D & Co-Development": {
    dot: "bg-warning",
    badgeBg: "bg-warning-soft",
    badgeText: "text-[#8a5d17]",
    badgeBorder: "border-warning/45",
    darkBadgeBg: "bg-warning/15",
    darkBadgeText: "text-[#f2c97d]",
    darkBadgeBorder: "border-warning/45",
    activeRing: "border-warning",
  },
};

export const platformStages: PlatformStage[] = [
  {
    stage: "01",
    title: "Biological Samples",
    specTitle: "Biological Samples & Pre-Analytical Intake",
    tags: ["ISO-aligned SOPs", "LIMS Native"],
    category: "Commercial Today",
    description:
      "Standardized pre-analytical intake, chain-of-custody tracking, consent verification, and laboratory quality gating.",
    spec: {
      inputs:
        "Clinical isolates, blood cultures, sputum, urine, environmental swabs, and structured specimen metadata from partner laboratories.",
      process:
        "ISO-aligned accessioning, barcode chain-of-custody logging, patient consent verification, and automated pre-analytical QC gating via LIMS.",
      outputs:
        "Audit-ready specimen manifests, quality-verified nucleic acid aliquots, and standardized biospecimen IDs linked to downstream assays.",
      governance:
        "Role-based access control, full chain-of-custody audit trails, ISO-aligned laboratory SOPs, and de-identified sample indexing.",
    },
  },
  {
    stage: "02",
    title: "Molecular & Genomic Data",
    specTitle: "Molecular Assays & Genomic Sequencing",
    tags: ["WGS & Metagenomics", "Multi-Platform"],
    category: "Commercial Today",
    description:
      "Targeted molecular assays, Whole-Genome Sequencing (WGS), and shotgun metagenomics across short- and long-read platforms.",
    spec: {
      inputs:
        "Quality-gated DNA/RNA libraries, raw sequencing reads (FASTQ/POD5), targeted PCR panels, and run-level platform telemetry.",
      process:
        "Automated demultiplexing, adapter trimming, host-read depletion, coverage profiling, and multi-platform assembly across short- and long-read runs.",
      outputs:
        "QC-passed consensus genomes, metagenomic contigs, variant call sets, and standardized sequencing metrics ready for biological annotation.",
      governance:
        "Automated pipeline versioning, reproducible container execution, checksum-verified data ingestion, and encrypted object storage.",
    },
  },
  {
    stage: "03",
    title: "Biological Intelligence",
    specTitle: "Biological Intelligence & Knowledge Graph",
    tags: ["Knowledge Graph", "Curated AMR Markers"],
    category: "Commercial Today",
    description:
      "Automated taxonomic profiling, virulence factor annotation, AMR gene/mutation calling, and knowledge graph integration.",
    spec: {
      inputs:
        "Assembled microbial genomes, metagenomic profiles, curated resistance reference databases, and phenotypic susceptibility records.",
      process:
        "Taxonomic classification, virulence factor annotation, AMR gene and point-mutation calling, and entity linking into the BioCipher knowledge graph.",
      outputs:
        "Structured pathogen profiles, annotated resistance determinant maps, predicted phenotype confidence scores, and queryable graph entities.",
      governance:
        "Curated reference version locking, explainable evidence provenance for every marker call, and continuous internal benchmark validation.",
    },
  },
  {
    stage: "04",
    title: "Clinical Intelligence",
    specTitle: "Clinical Decision & Stewardship Intelligence",
    tags: ["HL7 FHIR / ABDM", "Clinician-in-the-Loop"],
    category: "Enterprise Scaling",
    description:
      "Clinician-facing decision support synthesis, antimicrobial stewardship analytics, and structured report interpretation.",
    spec: {
      inputs:
        "Structured pathogen and AMR profiles, local hospital antibiograms, anonymized clinical context, and EHR data streams via HL7 FHIR.",
      process:
        "Evidence synthesis mapping detected resistance mechanisms to stewardship guidelines, turnaround-time optimization, and alert stratification.",
      outputs:
        "Clinician-ready diagnostic summaries, unit-level antimicrobial stewardship dashboards, and structured FHIR R4 diagnostic reports.",
      governance:
        "Clinician-in-the-loop review required prior to action; designed for ABDM-ready interoperability with granular hospital data tenancy.",
    },
  },
  {
    stage: "05",
    title: "Population Intelligence",
    specTitle: "Epidemiological & Population Intelligence",
    tags: ["Federated Surveillance", "Outbreak Signals"],
    category: "Enterprise Scaling",
    description:
      "Genomic epidemiology, transmission cluster detection, spatiotemporal AMR trend modeling, and early-warning analytics.",
    spec: {
      inputs:
        "Aggregated, de-identified genomic lineages, facility metadata, regional resistance baselines, and longitudinal surveillance feeds.",
      process:
        "Phylogenetic clustering, spatiotemporal AMR trend modeling, anomaly detection for emerging clones, and federated multi-site aggregation.",
      outputs:
        "Early-warning outbreak signals, regional resistance heatmaps, transmission network visuals, and public-health surveillance briefs.",
      governance:
        "Federated privacy-preserving computation; zero raw patient-identifiable data leaves contributing hospital or laboratory networks.",
    },
  },
  {
    stage: "06",
    title: "Therapeutic Innovation",
    specTitle: "Therapeutic & Biological Innovation",
    tags: ["Phage-Host AI", "Target Discovery"],
    category: "R&D & Co-Development",
    description:
      "Computational phage-host matching, receptor-binding protein analysis, and AI-assisted antimicrobial target prioritization.",
    spec: {
      inputs:
        "Longitudinal multidrug-resistant (MDR) pathogen datasets, bacteriophage genomic libraries, and host-pathogen interaction data.",
      process:
        "Computational phage-host matching, receptor-binding protein analysis, and AI-assisted antimicrobial target prioritization.",
      outputs:
        "Candidate phage cocktails, prioritized antimicrobial targets, and licensed discovery datasets for pharma R&D.",
      governance:
        "Research Use Only (RUO) computational discovery; preclinical and clinical validation conducted with regulated partners.",
    },
  },
];

export interface InteroperabilityCapability {
  title: string;
  description: string;
  icon: "fhir" | "abdm" | "lims" | "federated";
}

export const interoperabilityCapabilities: InteroperabilityCapability[] = [
  {
    title: "HL7 FHIR R4 Native",
    description: "Structured diagnostic reports and clinical resource exchange.",
    icon: "fhir",
  },
  {
    title: "ABDM-Ready Architecture",
    description: "Built for consent-led national digital health ecosystems.",
    icon: "abdm",
  },
  {
    title: "Bi-Directional LIMS APIs",
    description: "Seamless accessioning, status sync, and result delivery.",
    icon: "lims",
  },
  {
    title: "Federated Privacy Compute",
    description: "Cross-site surveillance without centralizing raw patient data.",
    icon: "federated",
  },
];

export interface PathogenDataset {
  id: string;
  label: string;
  keyMarker: string;
  caption: string;
  status: string;
  points: { quarter: string; value: number }[];
}

export const pathogenDatasets: PathogenDataset[] = [
  {
    id: "k-pneumoniae",
    label: "K. pneumoniae",
    keyMarker: "blaKPC-2 / blaNDM-1",
    caption:
      "Illustrative carbapenem resistance surveillance index across synthetic ICU isolates.",
    status: "Elevated Watch",
    points: [
      { quarter: "Q2-25", value: 46 },
      { quarter: "Q3-25", value: 51 },
      { quarter: "Q4-25", value: 49 },
      { quarter: "Q1-26", value: 55 },
      { quarter: "Q2-26", value: 58 },
      { quarter: "Q3-26", value: 56 },
      { quarter: "Q4-26", value: 62 },
    ],
  },
  {
    id: "a-baumannii",
    label: "A. baumannii",
    keyMarker: "blaOXA-23",
    caption:
      "Illustrative carbapenem-resistant Acinetobacter baumannii surveillance baseline.",
    status: "High Priority",
    points: [
      { quarter: "Q2-25", value: 58 },
      { quarter: "Q3-25", value: 60 },
      { quarter: "Q4-25", value: 64 },
      { quarter: "Q1-26", value: 61 },
      { quarter: "Q2-26", value: 66 },
      { quarter: "Q3-26", value: 69 },
      { quarter: "Q4-26", value: 67 },
    ],
  },
  {
    id: "e-coli",
    label: "E. coli (ESBL)",
    keyMarker: "blaCTX-M-15",
    caption:
      "Illustrative third-generation cephalosporin resistance surveillance index.",
    status: "Monitored Baseline",
    points: [
      { quarter: "Q2-25", value: 34 },
      { quarter: "Q3-25", value: 37 },
      { quarter: "Q4-25", value: 35 },
      { quarter: "Q1-26", value: 39 },
      { quarter: "Q2-26", value: 38 },
      { quarter: "Q3-26", value: 40 },
      { quarter: "Q4-26", value: 42 },
    ],
  },
];
