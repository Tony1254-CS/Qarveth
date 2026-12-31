export interface CompanyContactInfo {
  email: string;
  address: string;
  mapsUrl: string;
  timezone: string;
}

export const COMPANY_CONTACT: CompanyContactInfo = {
  email: 'qarveth@gmail.com',
  address: 'House # 54/B, Road # 5A, Block # E, Bashundhara R/A, Dhaka (Near Evercare Hospital)',
  mapsUrl: 'https://maps.app.goo.gl/JrkXvs4dPHq8XciW8',
  timezone: 'GMT+6 (Asia/Dhaka)',
};

export interface ProjectBriefPayload {
  name: string;
  email: string;
  organization?: string;
  stage?: string;
  scope: string;
  compliance?: string;
  timeline: string;
  message?: string;
  brief: string;
  subject?: string;
}

const DEFAULT_WEB3FORMS_ACCESS_KEY = '4f76d07b-effa-46e1-b11a-e6820905b02d';

/** Sends a project brief submission to QARVETH's inbox via Web3Forms. */
export async function submitProjectBrief(payload: ProjectBriefPayload): Promise<void> {
  const accessKey =
    import.meta.env.VITE_WEB3FORMS_ACCESS_KEY?.trim() || DEFAULT_WEB3FORMS_ACCESS_KEY;

  let response: Response;
  try {
    response = await fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        access_key: accessKey,
        from_name: 'QARVETH Website',
        name: payload.name,
        email: payload.email,
        replyto: payload.email,
        subject: payload.subject ?? `New QARVETH Project Brief from ${payload.name}`,
        ...(payload.organization ? { organization: payload.organization } : {}),
        ...(payload.stage ? { stage: payload.stage } : {}),
        scope: payload.scope,
        ...(payload.compliance ? { compliance: payload.compliance } : {}),
        timeline: payload.timeline,
        message: payload.message || '—',
        brief: payload.brief,
      }),
    });
  } catch {
    throw new Error('Network error while sending the brief. Please check your connection and try again.');
  }

  const data = (await response.json().catch(() => null)) as { success?: boolean; message?: string } | null;
  if (!response.ok || !data?.success) {
    throw new Error(data?.message || 'Failed to send project brief.');
  }
}

export interface ServicePractice {
  slug: string;
  num: string;
  title: string;
  shortTitle: string;
  tagline: string;
  summary: string;
  overview: string;
  deliverables: string[];
  standards: string[];
  stack: string[];
  compliance: string[];
  idealFor: string;
  typicalTimeline: string;
}

export interface ArchitectureLayer {
  id: string;
  name: string;
  role: string;
  components: string[];
  guarantee: string;
}

export interface ReferenceBlueprint {
  id: string;
  num: string;
  domain: 'Enterprise AI' | 'SaaS Platforms' | 'Security & Compliance' | 'Cloud Native';
  title: string;
  subtitle: string;
  problemSolved: string;
  stack: string[];
  layers: ArchitectureLayer[];
  securityControls: string[];
}

export interface InsightArticle {
  slug: string;
  category: 'Architecture' | 'Applied AI' | 'Security' | 'Infrastructure';
  readTime: string;
  date: string;
  title: string;
  excerpt: string;
  takeaways: string[];
  sections: { heading: string; body: string }[];
}

export const SERVICE_PRACTICES: ServicePractice[] = [
  {
    slug: 'software-engineering',
    num: '01',
    title: 'Software Engineering',
    shortTitle: 'Software',
    tagline: 'Maintainable web platforms, mobile apps, and core APIs.',
    summary:
      'End-to-end product architecture — TypeScript web applications, cross-platform mobile apps, and resilient backend services built to outlast initial launch.',
    overview:
      'Most software slows down six months after launch because foundations were rushed. We engineer systems around clear domain boundaries, strict type contracts, automated integration tests, and readable documentation so your internal team can scale cleanly.',
    deliverables: [
      'Domain-driven backend services & REST / GraphQL / gRPC APIs',
      'High-responsiveness React & Next.js web applications',
      'Cross-platform mobile apps (React Native / Flutter)',
      'Automated unit, integration, and Playwright end-to-end test suites',
      'Architecture Decision Records (ADRs) & onboarding runbooks',
    ],
    standards: [
      'Strict TypeScript & schema validation at every boundary',
      'Zero-downtime database migrations & backward-compatible APIs',
      'Code review & automated CI quality gates on every pull request',
    ],
    stack: ['TypeScript', 'React', 'Next.js', 'Node.js / NestJS', 'Go', 'PostgreSQL', 'Redis', 'Playwright'],
    compliance: ['OWASP Top 10 Mitigations', 'Clean-room IP Assignment', 'Dependency & License Auditing'],
    idealFor: 'Founders launching a flagship product or teams replacing fragile legacy monoliths.',
    typicalTimeline: '6–16 weeks per major release',
  },
  {
    slug: 'applied-ai',
    num: '02',
    title: 'Applied AI Systems',
    shortTitle: 'Applied AI',
    tagline: 'Grounded intelligence engineered around real operational workflows.',
    summary:
      'Enterprise RAG search, task-specific agents, document extraction, and Bangla language intelligence — instrumented with evaluation harnesses and cost guardrails.',
    overview:
      'Demoing an LLM prompt takes an afternoon; deploying reliable AI inside business operations takes systems engineering. We build retrieval pipelines, structured tool-calling agents, and deterministic fallback paths with strict latency and accuracy measurement.',
    deliverables: [
      'Enterprise RAG & hybrid semantic/keyword search pipelines',
      'Tool-using workflow agents with human-in-the-loop approvals',
      'Bangla & bilingual OCR, speech-to-text, and NLP pipelines',
      'Automated evaluation datasets & regression benchmarks',
      'Token-budget controls, caching, and PII redaction layers',
    ],
    standards: [
      'Citation-backed responses to prevent silent hallucinations',
      'Model-agnostic routing so you are never locked into one vendor',
      'Latency & inference telemetry tracked per workflow',
    ],
    stack: ['Python', 'FastAPI', 'PyTorch', 'PostgreSQL + pgvector', 'OpenAI / Anthropic / Local Models', 'ONNX'],
    compliance: ['PII Sanitization Before Inference', 'Zero-Retention Enterprise Endpoints', 'Audit Trail Logging'],
    idealFor: 'Organizations automating knowledge retrieval, support triage, or bilingual document workflows.',
    typicalTimeline: '4–10 weeks from discovery to evaluated production',
  },
  {
    slug: 'cybersecurity',
    num: '03',
    title: 'Cybersecurity & Hardening',
    shortTitle: 'Cybersecurity',
    tagline: 'Authorized offensive testing paired with defensive architecture.',
    summary:
      'Penetration testing, source code security audits, cloud IAM hardening, and compliance readiness — always conducted under written authorization and defined scope.',
    overview:
      'Security is most expensive when bolted on after an incident. We combine manual offensive verification with practical remediation engineering, helping teams close authentication, authorization, and infrastructure gaps before auditors or attackers find them.',
    deliverables: [
      'Manual & automated Web, API, and Mobile penetration testing',
      'Line-by-line secure source code & dependency audit',
      'Cloud IAM, VPC segmentation & secrets-management hardening',
      'DevSecOps CI gates (SAST, DAST, container scanning)',
      'Executive risk summary & developer-ready remediation PRs',
    ],
    standards: [
      'Strictly authorized testing under signed Rules of Engagement',
      'Alignment with OWASP ASVS & NIST defensive baselines',
      'Re-testing verification included after fixes are deployed',
    ],
    stack: ['OWASP ASVS', 'Zero-Trust IAM', 'Terraform Security', 'GitHub Advanced Security', 'TLS 1.3 / AES-256'],
    compliance: ['ISO 27001 Readiness', 'SOC 2 Controls Mapping', 'PCI-DSS & HIPAA Guardrails'],
    idealFor: 'FinTech, HealthTech, and SaaS teams preparing for enterprise security reviews or launches.',
    typicalTimeline: '2–5 weeks per assessment & hardening cycle',
  },
  {
    slug: 'cloud-infrastructure',
    num: '04',
    title: 'Cloud & Infrastructure',
    shortTitle: 'Cloud & Infra',
    tagline: 'Reproducible infrastructure with built-in observability and FinOps.',
    summary:
      'Multi-cloud architecture across AWS, GCP, and Azure — codified in Terraform, orchestrated with containers, and backed by actionable telemetry.',
    overview:
      'Manual cloud console clicking leads to drift, surprise bills, and fragile outages. We codify your entire infrastructure in version-controlled Terraform, automate deployments via GitOps, and instrument logs, metrics, and traces from day one.',
    deliverables: [
      'Cloud architecture design & zero-downtime workload migration',
      'Modular Terraform Infrastructure-as-Code repositories',
      'Kubernetes / ECS container platforms & automated CI/CD',
      'Unified observability (logs, metrics, distributed tracing)',
      'Cloud cost audit (FinOps) & disaster recovery runbooks',
    ],
    standards: [
      '100% reproducible environments provisioned from Git',
      'Automated backup verification & tested failover drills',
      'Least-privilege workload identities with zero static keys',
    ],
    stack: ['AWS', 'GCP', 'Azure', 'Terraform', 'Docker', 'Kubernetes', 'GitHub Actions', 'Prometheus / Grafana'],
    compliance: ['Encrypted Storage & Transit', 'Automated Audit Trails', 'Multi-AZ Resilience'],
    idealFor: 'Teams scaling beyond single-server setups or bringing chaotic cloud costs under control.',
    typicalTimeline: '3–8 weeks for platform foundation or migration',
  },
  {
    slug: 'product-design',
    num: '05',
    title: 'Product & Brand Design',
    shortTitle: 'Design',
    tagline: 'Restrained interfaces engineered for clarity and speed.',
    summary:
      'Product UI/UX architecture, tokenized design systems, interactive prototypes, and motion-first web experiences that communicate authority.',
    overview:
      'Great B2B software feels effortless because every edge case, empty state, and hierarchy decision was thought through. We pair editorial clarity with component-level design tokens that translate directly into production React and Tailwind code.',
    deliverables: [
      'End-to-end product UX flows & high-fidelity interface design',
      'Tokenized Design Systems synced between Figma & code',
      'Interactive prototypes & real-time WebGL / motion accents',
      'Brand visual systems, typography scales & technical diagrams',
    ],
    standards: [
      'WCAG AA contrast and keyboard-accessible focus states',
      'Fluid responsive layouts across 320px mobile to 4K displays',
      'Hardware-accelerated 60fps micro-interactions',
    ],
    stack: ['Figma Tokens', 'React', 'Tailwind CSS', 'Framer Motion', 'Three.js / WebGL'],
    compliance: ['WCAG 2.1 AA Accessibility', 'Reduced-Motion Respect', 'Brand Asset Ownership'],
    idealFor: 'Technical products whose interface needs to match the caliber of their underlying engineering.',
    typicalTimeline: '3–8 weeks for design system or flagship web experience',
  },
];

export const REFERENCE_BLUEPRINTS: ReferenceBlueprint[] = [
  {
    id: 'enterprise-rag-mesh',
    num: 'BP-01',
    domain: 'Enterprise AI',
    title: 'Grounded Enterprise Knowledge & RAG Mesh',
    subtitle: 'Access-controlled hybrid retrieval with citation verification and zero data retention.',
    problemSolved:
      'Prevents hallucinations and unauthorized document leakage when connecting LLMs to internal policies, PDFs, and operational databases.',
    stack: ['Python', 'FastAPI', 'PostgreSQL + pgvector', 'Redis', 'OAuth2 / RBAC'],
    securityControls: ['Document-level ACL enforcement before chunk retrieval', 'PII redaction prior to external model calls', 'Immutable prompt/response audit log'],
    layers: [
      {
        id: 'edge',
        name: '01 · Identity & Edge Gateway',
        role: 'Authenticates the user and attaches tenant + role claims before any query touches the index.',
        components: ['OIDC / SSO Verification', 'Rate Limiter', 'Prompt Injection Filter'],
        guarantee: 'Unauthenticated or cross-tenant queries are rejected at the perimeter.',
      },
      {
        id: 'retrieval',
        name: '02 · ACL-Filtered Hybrid Search',
        role: 'Combines dense vector similarity with BM25 keyword matching restricted strictly to the caller’s permissions.',
        components: ['pgvector HNSW Index', 'BM25 Lexical Ranker', 'Role-Scoped Metadata Filter'],
        guarantee: 'Users only retrieve source chunks they are explicitly authorized to read.',
      },
      {
        id: 'synthesis',
        name: '03 · Grounded Synthesis & Citations',
        role: 'Generates structured answers bound to retrieved excerpts with inline source references and confidence checks.',
        components: ['Structured Output Schema', 'Citation Verifier', 'Fallback Abstention'],
        guarantee: 'Refuses to fabricate claims when supporting evidence is absent.',
      },
      {
        id: 'telemetry',
        name: '04 · Evaluation & Cost Telemetry',
        role: 'Captures latency, token spend, and automated groundedness scores for continuous regression tracking.',
        components: ['OpenTelemetry Traces', 'Token Budget Caps', 'Eval Benchmark Suite'],
        guarantee: 'Full visibility into per-department AI cost and answer quality.',
      },
    ],
  },
  {
    id: 'saas-multi-tenant-core',
    num: 'BP-02',
    domain: 'SaaS Platforms',
    title: 'Multi-Tenant SaaS & Billing Core',
    subtitle: 'Strict tenant isolation, idempotent billing webhooks, and audit-ready RBAC.',
    problemSolved:
      'Eliminates cross-tenant data leaks, race conditions in subscription state, and brittle permission checks as B2B accounts scale.',
    stack: ['TypeScript', 'Next.js', 'NestJS / Go', 'PostgreSQL RLS', 'Redis'],
    securityControls: ['PostgreSQL Row-Level Security (RLS)', 'Idempotent webhook state machines', 'Tamper-evident admin audit trail'],
    layers: [
      {
        id: 'tenant',
        name: '01 · Tenant Context & RBAC',
        role: 'Resolves organization context and fine-grained role permissions on every incoming request.',
        components: ['Scoped JWT / Session', 'Role Permission Matrix', 'MFA Enforcement'],
        guarantee: 'Zero reliance on client-supplied organization IDs.',
      },
      {
        id: 'data',
        name: '02 · Row-Level Isolated Storage',
        role: 'Enforces tenant boundaries directly at the PostgreSQL engine layer via RLS policies.',
        components: ['PostgreSQL RLS', 'Connection Pool Context', 'Encrypted Backups'],
        guarantee: 'Even a missed WHERE clause cannot leak another tenant’s rows.',
      },
      {
        id: 'async',
        name: '03 · Idempotent Event & Billing Engine',
        role: 'Processes webhooks, usage metering, and background jobs safely under retries.',
        components: ['Idempotency Keys', 'Dead-Letter Queues', 'Outbox Pattern'],
        guarantee: 'Duplicate webhooks never double-charge or corrupt entitlements.',
      },
      {
        id: 'obs',
        name: '04 · Tenant Observability',
        role: 'Tracks p95 latency, error budgets, and slow queries partitioned by tenant tier.',
        components: ['Structured JSON Logs', 'Prometheus Metrics', 'Alert Routing'],
        guarantee: 'Noisy-neighbor bottlenecks are isolated before affecting SLA.',
      },
    ],
  },
  {
    id: 'zero-trust-api-perimeter',
    num: 'BP-03',
    domain: 'Security & Compliance',
    title: 'Zero-Trust API & Compliance Perimeter',
    subtitle: 'Mutual authentication, automated SAST/DAST gates, and least-privilege cloud boundaries.',
    problemSolved:
      'Protects sensitive financial, clinical, or enterprise APIs against credential replay, lateral movement, and misconfigured cloud roles.',
    stack: ['Terraform', 'Kubernetes', 'TLS 1.3', 'Vault / KMS', 'GitHub Actions'],
    securityControls: ['Short-lived workload credentials (no static keys)', 'Automated container & dependency signing', 'Encrypted VPC egress controls'],
    layers: [
      {
        id: 'waf',
        name: '01 · Edge WAF & TLS Termination',
        role: 'Filters abusive traffic, enforces TLS 1.3, and validates strict schema payloads at the network edge.',
        components: ['Cloudflare / AWS WAF', 'Strict CORS & CSP', 'Schema Validation'],
        guarantee: 'Malformed payloads never reach application runtimes.',
      },
      {
        id: 'auth',
        name: '02 · Short-Lived Identity & KMS',
        role: 'Replaces long-lived secrets with OIDC workload federation and hardware-backed envelope encryption.',
        components: ['OIDC Federation', 'KMS Envelope Encryption', 'Automated Key Rotation'],
        guarantee: 'Zero hardcoded API keys in repositories or environment dumps.',
      },
      {
        id: 'pipeline',
        name: '03 · Hardened CI/CD Supply Chain',
        role: 'Blocks vulnerable dependencies, misconfigured Terraform, or exposed secrets prior to merge.',
        components: ['SAST & Secret Scanning', 'SBOM Generation', 'Terraform Policy Check'],
        guarantee: 'Every production artifact is traceable to a reviewed commit.',
      },
      {
        id: 'audit',
        name: '04 · Continuous Posture Monitoring',
        role: 'Alerts on IAM drift, anomalous API spikes, and certificate expiry in real time.',
        components: ['CloudTrail / Audit Logs', 'Drift Detection', 'Incident Runbooks'],
        guarantee: 'Audit-ready evidence retained for ISO 27001 & SOC 2 reviews.',
      },
    ],
  },
  {
    id: 'gitops-cloud-foundation',
    num: 'BP-04',
    domain: 'Cloud Native',
    title: 'Reproducible GitOps Cloud Foundation',
    subtitle: 'Multi-environment Terraform modules with blue-green rollouts and FinOps guardrails.',
    problemSolved:
      'Replaces snowflake servers and undocumented manual deployments with deterministic, rollback-safe infrastructure.',
    stack: ['Terraform', 'Docker', 'AWS / GCP', 'GitHub Actions', 'Grafana'],
    securityControls: ['Private subnets for all data stores', 'Automated nightly encrypted snapshots', 'Budget anomaly alerts'],
    layers: [
      {
        id: 'iac',
        name: '01 · Modular Terraform State',
        role: 'Defines VPCs, databases, and compute clusters identically across staging and production.',
        components: ['Remote Encrypted State', 'Environment Parity', 'Module Versioning'],
        guarantee: 'Staging mirrors production behavior before code ships.',
      },
      {
        id: 'deploy',
        name: '02 · Blue-Green Container Rollouts',
        role: 'Shifts traffic progressively after health checks pass, with instant automated rollback.',
        components: ['Immutable Images', 'Readiness Probes', 'Automated Rollback'],
        guarantee: 'Deployments occur during business hours with zero downtime.',
      },
      {
        id: 'data',
        name: '03 · Automated Backup & Recovery',
        role: 'Schedules point-in-time database recovery and regularly tests restore integrity.',
        components: ['PITR Snapshots', 'Cross-AZ Failover', 'Restore Drills'],
        guarantee: 'Verified RPO/RTO targets rather than untested backup scripts.',
      },
      {
        id: 'finops',
        name: '04 · Telemetry & FinOps Visibility',
        role: 'Tags every resource by service and triggers alerts on idle compute or spend anomalies.',
        components: ['Resource Cost Tagging', 'Autoscaling Policies', 'Anomaly Alerts'],
        guarantee: 'Infrastructure scales up for load and down to protect margins.',
      },
    ],
  },
];

export const ENGINEERING_INSIGHTS: InsightArticle[] = [
  {
    slug: 'production-rag-without-hallucinations',
    category: 'Applied AI',
    readTime: '5 min read',
    date: 'Engineering Note · 01',
    title: 'Designing Enterprise RAG That Knows When to Say "I Don’t Know"',
    excerpt:
      'Why naive vector search fails in production — and how permission-aware hybrid retrieval, citation checks, and abstention thresholds fix it.',
    takeaways: [
      'Enforce document-level access control inside the retrieval query, never in post-processing.',
      'Pair dense embeddings with BM25 lexical search for exact policy IDs, SKUs, and Bangla proper nouns.',
      'Build a 50-question golden evaluation set before tuning prompts or swapping models.',
    ],
    sections: [
      {
        heading: 'The Problem with Naive Top-K Similarity',
        body: 'Most prototype RAG pipelines embed PDFs into fixed 500-token chunks, take the top 5 cosine-similarity matches, and ask an LLM to summarize. In real enterprise environments, that fails in two dangerous ways: exact identifiers (invoice numbers, legal clauses, error codes) get lost in semantic averaging, and users can inadvertently surface snippets from documents they lack clearance to view.',
      },
      {
        heading: 'Permission Filtering at the Index Boundary',
        body: 'Before scoring similarity, every retrieval query should carry the caller’s verified tenant and role claims directly into the database filter (for example, PostgreSQL Row-Level Security or scoped metadata predicates). If a user has no matching readable chunks, the system must return an explicit abstention rather than letting the language model improvise from parametric memory.',
      },
      {
        heading: 'Measuring Quality Like Software, Not Magic',
        body: 'We treat AI workflows like deterministic APIs: every change to chunking, reranking, or model version runs against a curated golden evaluation suite measuring citation faithfulness, refusal accuracy, and p95 latency.',
      },
    ],
  },
  {
    slug: 'zero-trust-api-boundaries-saas',
    category: 'Security',
    readTime: '4 min read',
    date: 'Engineering Note · 02',
    title: 'Eliminating Cross-Tenant Leaks with PostgreSQL Row-Level Security',
    excerpt:
      'Relying on developers to remember tenantId in every ORM query eventually fails. Moving isolation into the database engine eliminates the entire bug class.',
    takeaways: [
      'Application-level WHERE clauses are fragile under complex joins and background workers.',
      'PostgreSQL RLS enforces tenant isolation even on ad-hoc queries and reporting endpoints.',
      'Test isolation explicitly with negative integration tests in CI.',
    ],
    sections: [
      {
        heading: 'Defense in Depth for Multi-Tenant Data',
        body: 'In multi-tenant B2B software, one forgotten filter in a new endpoint or background report can expose one customer’s records to another. Relying purely on code-review discipline does not scale as a team ships faster.',
      },
      {
        heading: 'Binding Session Context at Transaction Start',
        body: 'By setting a transaction-scoped session variable (SET LOCAL app.tenant_id = ...) at the start of each database transaction and enabling PostgreSQL Row-Level Security policies on tenant-owned tables, the database engine itself refuses to return or mutate rows outside the active tenant.',
      },
    ],
  },
  {
    slug: 'architectural-decision-records-velocity',
    category: 'Architecture',
    readTime: '4 min read',
    date: 'Engineering Note · 03',
    title: 'Why Written Architecture Decisions Make Small Teams Ship Faster',
    excerpt:
      'Lightweight one-page ADRs prevent circular debates, protect client ownership, and keep codebases understandable years after launch.',
    takeaways: [
      'Document the context, alternatives considered, and trade-offs in 300 words or less.',
      'Store ADRs directly inside the Git repository alongside the code they govern.',
      'Clients gain complete clarity on why their system is structured the way it is.',
    ],
    sections: [
      {
        heading: 'The Hidden Cost of Undocumented Choices',
        body: 'When an engineering team chooses a queue broker, auth provider, or database schema pattern in a verbal call, future engineers inevitably waste weeks re-litigating the same decision — or worse, introducing an incompatible pattern alongside it.',
      },
      {
        heading: 'The 1-Page ADR Habit',
        body: 'At QARVETH, every significant technical choice lives as a short Markdown ADR inside /docs/adr/ in the client’s own repository: Status, Context, Decision, and Consequences. It takes twenty minutes to write and saves months of maintenance friction.',
      },
    ],
  },
  {
    slug: 'reproducible-terraform-cloud-cost-control',
    category: 'Infrastructure',
    readTime: '5 min read',
    date: 'Engineering Note · 04',
    title: 'Stopping Cloud Sprawl Before Series A: GitOps & FinOps Basics',
    excerpt:
      'Practical infrastructure patterns for startups: reproducible staging environments, automated teardown, and resource tagging from day one.',
    takeaways: [
      'Provision staging from the exact same Terraform modules as production with smaller instance profiles.',
      'Eliminate static IAM access keys by authenticating CI/CD via OIDC federation.',
      'Tag every cloud resource with environment and owner to catch idle spend early.',
    ],
    sections: [
      {
        heading: 'Why Console-Clicked Infrastructure Breaks',
        body: 'Clicking together cloud resources in a web console feels fast on day one, until a staging outage cannot be reproduced or nobody remembers which security group rules are safe to delete. Codifying infrastructure in modular Terraform turns disaster recovery into a repeatable command.',
      },
      {
        heading: 'Cost Governance Built Into Provisioning',
        body: 'Every environment we ship enforces mandatory cost-allocation tags, automated budget threshold alerts, and right-sized autoscaling — keeping cloud spend aligned with actual customer traffic.',
      },
    ],
  },
];

export const SECURITY_COMMITMENTS = [
  { label: 'IP Ownership', value: '100% Client-Owned', detail: 'Full source code, IaC, and design token assignment in every contract.' },
  { label: 'Confidentiality', value: 'NDA Before Discovery', detail: 'Mutual non-disclosure executed prior to sharing repositories or specs.' },
  { label: 'Security Baseline', value: 'OWASP & Least Privilege', detail: 'TLS 1.3, AES-256 at rest, OIDC CI/CD, and zero hardcoded secrets.' },
  { label: 'Documentation', value: 'ADRs & Runbooks', detail: 'Every architectural choice and deployment procedure lives in your repo.' },
];

export const FAQ_ITEMS = [
  {
    question: 'What kinds of engagements does QARVETH take on?',
    answer:
      'We build custom web platforms, SaaS products, mobile applications, applied AI workflows (such as RAG search and document automation), cloud infrastructure, and authorized security assessments.',
  },
  {
    question: 'How do we kick off a project together?',
    answer:
      'Submit a brief on our Contact page. We review your technical goals, sign a mutual NDA if requested, hold a focused discovery session, and deliver a written scope, architecture plan, and milestone schedule.',
  },
  {
    question: 'Who owns the source code, infrastructure, and IP?',
    answer:
      'You own 100% of all source code, architecture documents, Terraform modules, and design assets created for your engagement. Everything is developed directly inside clean repositories ready for full handover.',
  },
  {
    question: 'Do you work with international teams outside Bangladesh?',
    answer:
      'Yes. We are headquartered in Dhaka (GMT+6), serving organizations across Bangladesh first while partnering remotely with select international teams in English.',
  },
  {
    question: 'Can you audit or stabilize an existing codebase or cloud setup?',
    answer:
      'Yes. Through an Architecture & Security Advisory engagement, we audit your existing application code, database schema, security posture, and cloud spend, then execute a prioritized remediation plan.',
  },
];
