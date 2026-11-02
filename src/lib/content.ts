// ─── All page content lives here. Edit this file, not the component. ─────────

export const PROFILE = {
  name: "Krishna Yadav",
  tagline: "Founding AI Engineer — multi-agent systems, RAG, and federated learning",
  location: "Gurgaon, India",
  email: "krishna.nitkkr1@gmail.com",
  github: "https://github.com/krishnaAiGen",
  scholar: "https://scholar.google.com/citations?user=y6-LtiIAAAAJ",
  linkedin: "https://www.linkedin.com/in/krishna-yadav-434324192/",
  // Drop your PDF at public/krishna-yadav-cv.pdf for this to resolve.
  cv: "/krishna-yadav-cv.pdf",
};

export const HIGHLIGHTS = [
  { value: "4+ yrs", label: "Building production AI" },
  { value: "500+", label: "Citations" },
  { value: "~45×", label: "AI editing cost cut" },
  { value: "A*", label: "AAAI · INFOCOM · ICDM · NeurIPS" },
];

export const NAV = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Research", href: "#research" },
  { label: "Publications", href: "#publications" },
  { label: "Skills", href: "#skills" },
  { label: "Awards", href: "#awards" },
];

export const EXPERIENCE = [
  {
    org: "Sagitra",
    url: "https://sagitra.com",
    role: "Founding AI Engineer",
    where: "Remote",
    when: "April 2026 – Present",
    bullets: [
      "**Multi-agent peer-review pipeline:** 4 specialist reviewers + a meta-reviewer over venue-aware RAG across 25+ benchmark papers, returning a full review with inline citations in under 5 minutes. Multi-model routing through OpenRouter with automatic fallbacks; long jobs offloaded to an abortable, restart-safe ARQ/Redis worker queue.",
      "**Head-to-head reviewer benchmark:** Benchmarked the multi-agent reviewer against the field-standard single-agent baseline (Liang et al.) on 50 ICLR submissions on the same base model — ~63% more distinct review points per paper and 20% lower paper-score prediction error (MAE 0.90 vs 1.13). Accepted at NeurIPS AI4Science 2026.",
      "**Evaluation-reliability research:** Showed the standard LLM-review evaluation fails test–retest reliability — single-pass F1 swings flip the \"winner\" on 55% of papers — then built a 3-run consensus protocol that raised measurement reliability (ICC) to 0.88.",
      "**Real-time collaborative LaTeX editor with an agentic AI co-author:** Shipped a production full-stack platform with concurrent multi-user editing via Yjs CRDTs over WebSockets, plus an in-editor co-author combining a ReAct agent loop for interactive edits with an LLMCompiler-style parallel planner that turns one prompt into a DAG of concurrent edit tasks for document-wide revisions.",
      "**Cross-encoder RAG assistant:** Two-stage retrieval — embedding-based candidate recall followed by cross-encoder reranking — delivering grounded, citation-backed Q&A over papers and project documents with per-source attribution to curb hallucination.",
      "**Cost-efficient AI editing (~45×):** Cut editing cost ~45× by replacing full-file rewrites on heavy models with a tolerant unified-diff apply format on cheap open-source models, hitting a ~98% first-try apply rate with the remainder auto-recovered by a 4-tier fallback matcher.",
      "**Production hardening:** async FastAPI with SSE + WebSocket streaming over HTTP/2; eliminated DB deadlocks via advisory-lock and connection-pool fixes plus a self-healing 60s idle-in-transaction guard; Redis-backed rate limiting; load-tested under concurrent streaming; typewriter-paced rendering that removed UI freezes under high-frequency token streams.",
      "**Observability & CI/CD:** LangSmith for end-to-end LLM trace visibility, Sentry for production error monitoring, GitHub Actions CI/CD with automated Docker builds deploying to AWS (EC2/RDS/S3) behind Nginx for zero-downtime delivery.",
    ],
    stack: "Next.js · React · TypeScript · Yjs (CRDT) · FastAPI · Python · PostgreSQL (SQLAlchemy + Alembic) · Redis · ARQ · AWS · Nginx · Docker · OpenRouter · LangSmith · Sentry · GitHub Actions",
  },
  {
    org: "Polkassembly",
    url: "https://polkassembly.io",
    role: "Founding AI Engineer",
    where: "Singapore (Remote)",
    when: "May 2024 – November 2025",
    bullets: [
      "**Enterprise conversational AI:** Led a team of three building production conversational AI for the Polkadot ecosystem — a RAG system with hybrid BM25 + semantic retrieval, persistent conversation memory, web-search fallbacks, safety guardrails, a text-to-SQL pipeline for natural-language queries over on-chain data, an extended chain-of-thought \"deep thinking\" mode, and a ReAct loop for dynamic tool selection. Small Language Models cut overall response time 2×.",
      "**Performance optimization:** Built GPU-accelerated controllers for constrained LLM output generation — a 3× reduction in conversational turns and 2× better token utilization across LLaMA 7B, Mistral 7B, and Phi-3.",
      "**Cross-platform AI engagement:** Built and scaled a multi-platform chatbot with 10+ personas on GPT-4, Grok, and Mem0, featuring message triage, vector-based personality matching, and real-time data integration. Deployed across Telegram, Slack, Instagram, and WhatsApp; engagement up 60%.",
      "**Autonomous multi-agent delegate system:** Architected and shipped an autonomous delegate system for Polkassembly governance with an integrated chat platform, enabling informed proposal voting — proposal success rates up 40%, manual effort down 4×.",
      "**Data pipeline:** End-to-end automated sentiment pipeline scraping 6,000+ crypto news articles and fine-tuning BERT to 77% prediction accuracy, integrated with the Binance API to execute and backtest algorithmic trading strategies.",
      "**R&D and technical leadership:** Led internal research sessions on multi-agent systems, Transformers, LLMs, and SLMs; ran independent R&D on memory architectures and scalable AI infrastructure; delivered talks and workshops on federated learning, LLM optimization, and agentic architectures — moving a blockchain-first team to an AI-first one.",
    ],
    stack: "RAG · BM25 + semantic retrieval · ReAct · Fine-tuning · Multi-agent systems · Graph memory · LangChain · PostgreSQL · Firebase · Next.js · AWS (EC2/S3/DynamoDB) · Ollama · LangSmith · Sentry",
  },
  {
    org: "Zyod",
    role: "Machine Learning Engineer",
    where: "Gurgaon, India",
    when: "December 2023 – May 2024",
    bullets: [
      "**Computer vision system:** Production image search engine over 18,000+ images using ResNet-50 feature extraction, with real-time similarity matching at 95% accuracy.",
      "**Large-scale data processing:** Data pipeline scraping and processing 400K+ images from major e-commerce platforms, plus a custom CNN for real-time attribute extraction at 83% accuracy across 50+ features.",
      "**Algorithm optimization:** Tree-based image retrieval that cut inference time 8× while holding recommendation accuracy, enabling sub-second response.",
      "**Clustering:** k-means model for fabric and style differentiation using custom distance metrics, improving product categorization accuracy 25%.",
      "**Deployment:** GitHub Actions CI/CD for automated model retraining, validation, and containerized deployment via Docker.",
      "Awarded **Best Use of AI Technology at the IREC Awards 2024** for AI solutions that reshaped e-commerce product discovery.",
    ],
    stack: "Python · PyTorch · ResNet-50 · CNNs · scikit-learn · Docker · GitHub Actions",
  },
  {
    org: "Clearwater Analytics",
    role: "Software Engineer",
    where: "Noida, India",
    when: "June 2022 – November 2023",
    bullets: [
      "**Software quality:** Led the testing initiative for Project Phoebe, writing unit tests that raised code coverage from 30% to 81% across 7,000+ lines.",
      "**Cross-functional delivery:** Worked with product, engineering, and business teams on financial data analytics and reporting systems, cutting report generation time 50%.",
    ],
    stack: "Java · SQL · JUnit",
  },
];

export const RESEARCH = [
  {
    org: "Secure and Artificial Intelligence Lab (SAI Lab)",
    role: "Principal Researcher",
    where: "Remote, Taiwan",
    when: "June 2021 – Present",
    bullets: [
      "**Adaptive federated reparameterization** (INFOCOM IEILM 2025, rank A*): the FedGRAA framework with dynamic client weight adjustment, reaching 88.88% accuracy on underrepresented classes of CIC-IDS-2017 and outperforming FedAvg and static baselines.",
      "**Vertical federated learning** (IEEE ICDM 2024, rank A*): an autoencoder-based approach to feature-space unification that addresses system heterogeneity in federated environments through hard parameter sharing.",
      "**Federated machine unlearning** (AAAI 2025 DATASAFE Workshop, rank A*): targeted class unlearning via neural-network parameter partitioning, removing the need for full model retraining.",
      "**Data-poisoning attack framework** (Computers & Security, IF 5.6): an inverted-loss-function attack methodology for generating adversarial gradients in federated learning.",
      "**Phishing detection** (Computer Communications, IF 5.0): a lexical-feature detection system reaching 99.57% accuracy with a Random Forest classifier on 9 optimized features.",
    ],
  },
];

export const PUBLICATIONS = [
  {
    authors: ["Krishna Yadav", "Dhruv Chawla", "Shishiranjan Thakur", "Kwok Tai Chui", "Brij Bhooshan Gupta"],
    title: "Verifying the Verifier: Agreement with Human Reviewers Does Not Measure the Validity of LLM-Generated Reviews",
    venue: "AI4Science, NeurIPS 2026",
    link: "https://sagitra.com/papers/verifying-the-verifier.pdf",
  },
  {
    authors: ["Krishna Yadav", "Kwok Tai Chui", "Brij Bhooshan Gupta"],
    title: "Severity Is Signal, Confidence Is Noise: Auditing the Verbalized Self-Assessments of an LLM Reviewer",
    venue: "Under review, NeurIPS AI4Science 2026",
    link: "https://sagitra.com/papers/severity-is-signal-confidence-is-noise.pdf",
  },
  {
    authors: ["Krishna Yadav", "Kwok Tai Chui", "Brij Bhooshan Gupta"],
    title: "Measure the Instrument First: The Standard Evaluation of LLM-Generated Reviews Fails Test–Retest Reliability",
    venue: "Under review, NeurIPS AI4Science 2026",
    link: "https://sagitra.com/papers/measure-the-instrument-first.pdf",
  },
  {
    authors: ["Krishna Yadav", "Varala Nandu Swapnik", "Dhruv Chawla", "et al."],
    title: "Overcoming Data Skew: Adaptive Federated Reparameterization in Edge Intelligence",
    venue: "INFOCOM IEILM 2025",
    link: "https://drive.google.com/file/d/1iZ1x_F4uB-7BasyZYrpNIFwKCrztsbJv/view?usp=sharing",
  },
  {
    authors: ["Krishna Yadav", "Varala Nandu Swapnik", "Kwok Tai Chui", "Brij Bhooshan Gupta"],
    title: "Federated Unlearning via Subparameter Space Partitioning and Selective Freezing",
    venue: "DATASAFE workshop, AAAI 2025",
    link: "https://drive.google.com/file/d/1Rsh1eHz13WJzgyXGdbozvOleJQD1m4Az/view?usp=sharing",
  },
  {
    authors: ["Krishna Yadav", "Harshit Chaubey", "Rajesh Sah"],
    title: "Enhancing IoT Intrusion Detection through Vertical Federated Learning and Latent Space Mapping",
    venue: "ml4cyber, IEEE ICDM 2024",
    link: "https://drive.google.com/file/d/1b29dKCIKXatC_QlWFad-4MbGxDO1Wo-f/view?usp=sharing",
  },
  {
    authors: ["Prajjwal Gupta", "Krishna Yadav", "Brij B. Gupta", "et al."],
    title: "A Novel Data Poisoning Attack in Federated Learning based on Inverted Loss Function",
    venue: "Computers & Security 130 (2023): 103270",
    link: "https://drive.google.com/file/d/1IMJ1wizO1VNC1SAcrkoWCIeELcJVQIMW/view?usp=sharing",
  },
  {
    authors: ["Brij B. Gupta", "Krishna Yadav", "Imran Razzak", "et al."],
    title: "A novel approach for phishing URLs detection using lexical based machine learning",
    venue: "Computer Communications 175 (2021): 47–57",
    link: "https://drive.google.com/file/d/117jg_yXsCSHbpJEDi2xCc93G4cPzBzOv/view?usp=sharing",
  },
];

export const SKILLS = [
  {
    group: "LLM & Agentic Systems",
    items: "Multi-agent systems, ReAct, LLMCompiler-style parallel planning, tool calling, RAG, cross-encoder reranking, hybrid BM25 + semantic retrieval, text-to-SQL, guardrails, prompt engineering, fine-tuning, LoRA / QLoRA, RLHF, model compression & quantization",
  },
  {
    group: "ML & Research",
    items: "Deep learning, federated learning, computer vision, NLP, reinforcement learning, transfer learning, A/B testing, statistical analysis",
  },
  {
    group: "Languages",
    items: "Python, TypeScript, Java, SQL",
  },
  {
    group: "Frameworks & Libraries",
    items: "PyTorch, TensorFlow, scikit-learn, Keras, Hugging Face Transformers, LangChain, LangGraph, LlamaIndex, FastAPI, Flask, Next.js, React, Yjs (CRDT)",
  },
  {
    group: "Models & Providers",
    items: "OpenAI GPT-4, Anthropic Claude, Gemini, LLaMA, Mistral, Phi-3, DeepSeek, Grok, OpenRouter, Ollama",
  },
  {
    group: "Data & Vector Stores",
    items: "PostgreSQL (SQLAlchemy + Alembic), Redis, Firebase, DynamoDB, ChromaDB, Pinecone, Qdrant, embedding models",
  },
  {
    group: "Infrastructure & DevOps",
    items: "AWS (EC2, RDS, S3, Lambda, SageMaker), GCP Vertex AI, Docker, Nginx, ARQ, Celery, GitHub Actions, CI/CD, MLOps, MLflow, Kubeflow",
  },
  {
    group: "Observability",
    items: "LangSmith, Sentry, Prometheus, Grafana",
  },
];

export const AWARDS = [
  {
    title: "Session Chair, INFOCOM IEILM Workshop 2025",
    desc: "Chaired the federated learning and edge intelligence track.",
    link: "https://infocom2025.ieee-infocom.org/2nd-workshop-integrating-edge-intelligence-and-large-model-next-generation-networks-ieilm-program",
  },
  {
    title: "Reviewer, NeurIPS 2026 Workshops",
    desc: "Served as a peer reviewer for NeurIPS 2026 workshop submissions.",
  },
  {
    title: "Honourable Mention, Solana × Crossmint Hackathon",
    desc: "For building an MCP server during the hackathon.",
    link: "https://x.com/sendaifun/status/1902788136117407948",
  },
  {
    title: "Multi-Agent Delegation System Award",
    desc: "Awarded USD 5,000 for developing an autonomous delegation system.",
  },
  {
    title: "Best Use of AI Technology, IREC Awards 2024",
    desc: "For advanced AI solutions built at Zyod.",
    link: "https://www.linkedin.com/feed/update/urn:li:activity:7196041616229376000/",
  },
  {
    title: "First Student Publication Recognition, NIT Kurukshetra",
    desc: "First student of the 2018–2022 Computer Engineering batch to publish an SCI-indexed peer-reviewed journal paper.",
  },
];

export const EDUCATION = {
  org: "National Institute of Technology, Kurukshetra",
  role: "B.Tech in Computer Engineering",
  where: "India",
  when: "August 2018 – May 2022",
};
