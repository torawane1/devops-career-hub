/**
 * Journey Timeline Data
 *
 * HOW TO ADD OR EDIT AN ENTRY:
 * 1. Add a new object to `journeyEntries` below (newest-first is recommended).
 * 2. Pick a `category` from `JOURNEY_CATEGORIES`.
 * 3. `year` and `title` are the only fields shown on the collapsed tile.
 * 4. Optional `details`, `subtitle`, `date`, `tech`, `link`, and `milestone` are
 *    revealed when a visitor clicks the tile to expand it.
 */

export const JOURNEY_CATEGORIES = [
  'Milestone',
  'Work',
  'Education',
  'Platform',
  'Observability',
  'Certification',
  'Side Project',
  'Write-up',
] as const;

export type JourneyCategory = (typeof JOURNEY_CATEGORIES)[number];

export interface JourneyLink {
  label: string;
  url: string;
}

export interface JourneyImage {
  src: string;
  alt: string;
  caption?: string;
}

export interface JourneyDetails {
  summary: string;
  highlights?: string[];
  image?: JourneyImage;
}

export interface JourneyEntry {
  id: string;
  /** Year displayed on the collapsed tile (e.g. "2024") */
  year: string;
  /** Full date or range shown when the tile is expanded */
  date: string;
  /** Title displayed on the collapsed tile */
  title: string;
  /** Optional company or university name displayed on the collapsed tile */
  organization?: string;
  /** Optional organization / location shown when expanded */
  subtitle?: string;
  /** Short description shown when expanded */
  description?: string;
  category: JourneyCategory;
  /** Optional technology tags shown when expanded */
  tech?: string[];
  /** Optional link shown when expanded */
  link?: JourneyLink;
  /** Extra content revealed on click */
  details?: JourneyDetails;
  /** Marks major milestones with a highlighted card treatment */
  milestone?: boolean;
  /** Marks sample/placeholder entries; remove once customized */
  isPlaceholder?: boolean;
}

export const journeyEntries: JourneyEntry[] = [
  {
    id: 'kcsa-kcna-security-track',
    year: '2026',
    date: 'Nov 2026',
    title: 'Cloud Native Security & Kubernetes Dual Certification',
    subtitle: 'The Linux Foundation',
    description:
      'Completed KCNA and KCSA to deepen cluster hardening, workload identity, and cloud-native security practices.',
    category: 'Certification',
    tech: ['Kubernetes', 'Security', 'RBAC'],
    link: {
      label: 'Credly',
      url: 'https://www.credly.com/users/umesh-sanjay-torawane',
    },
    details: {
      summary:
        'Focused on Kubernetes threat modeling, admission controls, pod security standards, and supply-chain verification.',
      highlights: [
        'Applied Pod Security Standards and stricter RBAC boundaries.',
        'Standardized container image provenance checks in CI pipelines.',
      ],
    },
    isPlaceholder: true,
  },
  {
    id: 'signoz-gitops-observability',
    year: '2025',
    date: 'Sep 2025',
    title: 'Unified OpenTelemetry & SigNoz Observability Rollout',
    subtitle: 'Platform Observability',
    description:
      'Introduced OpenTelemetry instrumentation and SigNoz dashboards across AKS workloads for logs, metrics, and traces.',
    category: 'Observability',
    tech: ['SigNoz', 'OpenTelemetry', 'Kubernetes', 'Flux'],
    details: {
      summary:
        'Replaced fragmented monitoring scripts with a GitOps-managed observability pipeline and SLO-backed alerting.',
      highlights: [
        'Deployed OTel collectors via Flux and Kustomize.',
        'Defined latency and error-budget alerts to reduce paging noise.',
      ],
      image: {
        src: '/diagrams/architecture-placeholder.svg',
        alt: 'Placeholder architecture diagram showing Git repo, Flux CD, AKS, OpenTelemetry Agent, and SigNoz',
        caption: 'Sample GitOps observability flow (replace with your own architecture diagram).',
      },
    },
    isPlaceholder: true,
  },
  {
    id: 'self-service-preview-envs',
    year: '2025',
    date: 'Mar 2025',
    title: 'On-Demand Feature-Branch Environment Platform',
    subtitle: 'Developer Experience',
    description:
      'Built self-service provisioning workflows enabling developers and QA to spin up isolated test environments per branch.',
    category: 'Platform',
    tech: ['Azure DevOps', 'Terraform', 'Docker', 'CI/CD'],
    details: {
      summary:
        'Automated infrastructure provisioning, baseline dataset seeding, and TTL teardown hooks.',
      highlights: [
        'Cut environment setup time from days to minutes.',
        'Eliminated repetitive manual provisioning requests.',
      ],
    },
    isPlaceholder: true,
  },
  {
    id: 'senior-devops-wpp',
    year: '2024',
    date: 'Jun 2024 – Present',
    title: 'Senior DevOps Engineer',
    organization: 'WPP Enterprise Solutions MAP',
    subtitle: 'WPP Enterprise Solutions MAP • Copenhagen, Denmark',
    description:
      'Architecting multi-region Azure Terraform infrastructure, production AKS clusters, Flux CD GitOps delivery, and SigNoz observability.',
    category: 'Milestone',
    milestone: true,
    tech: ['Azure', 'Terraform', 'Kubernetes', 'Flux', 'SigNoz'],
    details: {
      summary:
        'Leading platform automation, zero-drift GitOps reconciliation, workload identity security, and 99.9% SLO reliability.',
      highlights: [
        'Multi-region Azure IaC with modular Terraform and remote state locking.',
        'Production AKS orchestration with NGINX Ingress and workload identity.',
        'End-to-end observability and SLO alerting with SigNoz.',
      ],
    },
  },
  {
    id: 'terraform-blob-lease-writeup',
    year: '2024',
    date: 'Apr 2024',
    title: 'Write-up: Preventing Parallel Pipeline Contention',
    subtitle: 'Architecture Note',
    description:
      'Documented using Azure Blob Storage leases to coordinate concurrent Terraform updates on shared Front Door resources.',
    category: 'Write-up',
    tech: ['Terraform', 'Azure', 'PowerShell', 'CI/CD'],
    details: {
      summary:
        'Internal runbook detailing lease acquisition, renewal, and safe timeout fallbacks across parallel pipelines.',
      highlights: [
        'Eliminated resource-lock failures during concurrent releases.',
        'Shared reusable pipeline templates across teams.',
      ],
    },
    isPlaceholder: true,
  },
  {
    id: 'portfolio-iac-side-project',
    year: '2024',
    date: 'Jan 2024',
    title: 'Terminal-Themed DevOps Career Hub',
    subtitle: 'Side Project',
    description:
      'Built a personal developer portfolio with a terminal aesthetic, automated linting, type-checking, and edge deployments.',
    category: 'Side Project',
    tech: ['React', 'TypeScript', 'Tailwind', 'GitHub Actions'],
    link: {
      label: 'Site Infra',
      url: '#infrastructure',
    },
    details: {
      summary:
        'Combines clean frontend design with automated CI quality gates and static edge hosting.',
      highlights: [
        'Automated build, ESLint, and TypeScript verification.',
        'Responsive terminal-inspired components.',
      ],
    },
    isPlaceholder: true,
  },
  {
    id: 'ibm-dk-solutions-delivery',
    year: '2023',
    date: 'Oct 2023 – Jun 2024',
    title: 'Solutions Delivery Consultant',
    organization: 'IBM Denmark ApS',
    subtitle: 'IBM Denmark ApS • Copenhagen, Denmark',
    description:
      'Migrated stateful LDAP workloads to AKS, led zero-downtime DB2-to-PostgreSQL migrations, and built custom Kubernetes Operators.',
    category: 'Work',
    tech: ['Azure', 'Kubernetes', 'PostgreSQL', 'Ansible'],
    details: {
      summary:
        'Engineered high-availability replication topologies and automated operational tasks on Azure Kubernetes Service.',
      highlights: [
        'Peer-to-peer replication topology across availability zones.',
        'DB2 to PostgreSQL migration with query optimization and zero-downtime cutover.',
      ],
    },
  },
  {
    id: 'completed-masters',
    year: '2023',
    date: 'Feb 2023',
    title: 'Finished Master’s in Technology Management',
    organization: 'Aalborg University',
    subtitle: 'Aalborg University • Copenhagen, Denmark',
    description:
      'Completed graduate studies started in Feb 2021, bridging cloud engineering execution with cybersecurity and technology governance.',
    category: 'Education',
    tech: ['Cyber Security', 'Machine Learning', 'Governance'],
    details: {
      summary:
        'Graduate coursework focused on security, data-driven systems, and managing technology at scale.',
      highlights: [
        'Coursework: Machine Learning, Cyber Security, Internet Services & Governance, UX & Ethics, Entrepreneurship.',
      ],
    },
  },
  {
    id: 'ibm-dk-tam',
    year: '2022',
    date: 'Mar 2022 – Sep 2023',
    title: 'Technical Account Manager (Student Assistant)',
    organization: 'IBM Denmark ApS',
    subtitle: 'IBM Denmark ApS • Copenhagen, Denmark',
    description:
      'Owned enterprise technical relationships, driving root-cause analysis, cloud migration guidance, and lower MTTR.',
    category: 'Work',
    tech: ['IBM Cloud', 'RCA', 'Architecture'],
    details: {
      summary:
        'Partnered with engineering and support teams to resolve production incidents and prevent recurring issues.',
      highlights: [
        'Conducted postmortems and cloud cost/security optimization reviews.',
        'Reduced Mean Time to Resolution across enterprise accounts.',
      ],
    },
  },
  {
    id: 'moved-to-denmark',
    year: '2021',
    date: 'Aug 2021',
    title: 'Moved to Denmark',
    subtitle: 'Copenhagen, Denmark',
    description:
      'Relocated to Denmark to continue Master’s studies at Aalborg University after completing the first semester in Salzburg.',
    category: 'Milestone',
  },
  {
    id: 'started-masters',
    year: '2021',
    date: 'Feb 2021',
    title: 'Started Master’s in Technology Management',
    organization: 'University of Salzburg',
    subtitle: 'University of Salzburg • Salzburg, Austria',
    description:
      'Started the first semester of Master’s studies at the University of Salzburg in February 2021 before moving to Denmark in August 2021.',
    category: 'Education',
  },
  {
    id: 'moved-to-salzburg',
    year: '2021',
    date: 'Feb 2021',
    title: 'Moved to Salzburg, Austria',
    subtitle: 'Salzburg, Austria',
    description:
      'Relocated to Salzburg, Austria for the first semester of Master’s studies before moving to Denmark in August 2021.',
    category: 'Milestone',
  },
  {
    id: 'ibm-india-sse',
    year: '2017',
    date: 'Apr 2017 – Jan 2021',
    title: 'Software Services Engineer',
    organization: 'IBM India Pvt Ltd',
    subtitle: 'IBM India Pvt Ltd • Pune, India',
    description:
      'Specialized in IAM and DevSecOps, securing SSO/OIDC/SAML flows, mTLS perimeters, and 99.99% HA identity services.',
    category: 'Work',
    tech: ['Python', 'Ansible', 'Kubernetes', 'IAM'],
    details: {
      summary:
        'Managed IBM Security Verify Access/Directory deployments and performed deep packet-level network troubleshooting.',
      highlights: [
        'Hardened reverse proxies, WAFs, and mutual TLS configurations.',
        'Designed distributed session caching and load balancing for 99.99% uptime.',
      ],
    },
  },
  {
    id: 'yardi-sql-dev',
    year: '2016',
    date: 'Jun 2016 – Mar 2017',
    title: 'Software Engineer – SQL Developer',
    organization: 'Yardi',
    subtitle: 'Yardi • Pune, India',
    description:
      'Optimized high-traffic SQL queries and schemas, and automated data migrations with stored procedures.',
    category: 'Work',
    tech: ['SQL', 'Database Optimization'],
    details: {
      summary:
        'Improved core application database performance via query plan analysis and index tuning.',
      highlights: [
        'Automated complex SQL migration and transformation workflows.',
        'Resolved database bottlenecks on high-traffic tables.',
      ],
    },
  },
  {
    id: 'completed-bachelors',
    year: '2016',
    date: '2016',
    title: 'Finished Bachelor’s in Information Technology',
    organization: 'Pune University',
    subtitle: 'Pune University • Pune, India',
    description:
      'Graduated with a Bachelor of Engineering in Information Technology (2012–2016).',
    category: 'Education',
    tech: ['Algorithms', 'Operating Systems', 'Databases'],
    details: {
      summary:
        'Core computer science and IT engineering foundation.',
      highlights: [
        'Coursework: Data Structures & Algorithms, OOP, Operating Systems, Databases, Computer Networks.',
      ],
    },
  },
  {
    id: 'cdac-intern',
    year: '2015',
    date: 'Aug 2015 – Apr 2016',
    title: 'Student Intern (Project Sponsorship)',
    organization: 'CDAC India',
    subtitle: 'CDAC India • Pune, India',
    description:
      'Completed sponsored engineering project applying software and systems fundamentals to real-world problems.',
    category: 'Work',
    tech: ['Research', 'Development'],
  },
  {
    id: 'started-bachelors',
    year: '2012',
    date: '2012 – 2016',
    title: 'Started Bachelor’s in Information Technology',
    organization: 'Pune University',
    subtitle: 'Pune University • Pune, India',
    description:
      'Began undergraduate engineering studies in Information Technology in 2012, graduating in 2016.',
    category: 'Education',
  },
];
