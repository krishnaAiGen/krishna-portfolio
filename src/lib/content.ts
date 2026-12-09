// ─── All page content lives here. Edit this file, not the component. ─────────

export const PROFILE = {
  name: "Krishna Yadav",
  tagline: "Founding AI Engineer · Multi-agent systems, RAG, and federated learning",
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
  { value: "600+", label: "Citations" },
  { value: "~45×", label: "AI editing cost cut" },
  { value: "A*", label: "NeurIPS, AAAI, ICDM, INFOCOM" },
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
      "Built a **multi-agent peer-review pipeline** (4 specialist reviewers plus a meta-reviewer over venue-aware RAG) returning a full, citation-grounded paper review in **under 5 minutes**.",
      "Benchmarked it against the field-standard single-agent baseline on 50 ICLR submissions: **~63% more distinct review points** per paper and **20% lower score-prediction error**. Accepted at NeurIPS AI4Science 2026.",
      "Shipped a **real-time collaborative LaTeX editor** with an agentic AI co-author: Yjs CRDTs over WebSockets, plus a ReAct loop for interactive edits and a parallel planner for document-wide revisions.",
      "Cut AI editing cost **~45×** by replacing full-file rewrites on frontier models with a tolerant unified-diff format on open-source models, at a ~98% first-try apply rate.",
    ],
    stack: "Next.js · TypeScript · Yjs · FastAPI · PostgreSQL · Redis · AWS · Docker · OpenRouter · LangSmith",
  },
  {
    org: "Polkassembly",
    url: "https://polkassembly.io",
    role: "Founding AI Engineer",
    where: "Singapore (Remote)",
    when: "May 2024 – November 2025",
    bullets: [
      "Led a team of three building **production conversational AI** for the Polkadot ecosystem: hybrid BM25 + semantic RAG, text-to-SQL over on-chain data, guardrails, and a ReAct loop. Small Language Models cut response time **2×**.",
      "Architected an **autonomous multi-agent delegate system** for governance, lifting proposal success rates **40%** and cutting manual effort **4×**.",
      "Built GPU-accelerated controllers for constrained LLM generation: **3× fewer conversational turns** and 2× better token utilization across LLaMA 7B, Mistral 7B, and Phi-3.",
    ],
    stack: "Python · LangChain · RAG · Fine-tuning · PostgreSQL · AWS · Ollama · Sentry",
  },
  {
    org: "Zyod",
    role: "Machine Learning Engineer",
    where: "Gurgaon, India",
    when: "December 2023 – May 2024",
    bullets: [
      "Built a production image search engine over **18,000+ images** (ResNet-50) at 95% match accuracy, with tree-based retrieval that cut inference time **8×** to sub-second.",
      "Awarded **Best Use of AI Technology, IREC Awards 2024** for reshaping e-commerce product discovery.",
    ],
    stack: "Python · PyTorch · ResNet-50 · CNNs · Docker",
  },
  {
    org: "Clearwater Analytics",
    role: "Software Engineer",
    where: "Noida, India",
    when: "June 2022 – November 2023",
    bullets: [
      "Led testing on Project Phoebe, raising code coverage from **30% to 81%** across 7,000+ lines, and cut financial report generation time **50%**.",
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
      "Federated learning and AI security: adaptive reparameterization, vertical FL, machine unlearning, data-poisoning attacks, and phishing detection. Published at **INFOCOM**, **IEEE ICDM**, and **AAAI** workshops (all rank A*), and in *Computers & Security* (IF 5.6) and *Computer Communications* (IF 5.0).",
      "Headline results: **88.88%** accuracy on underrepresented classes of CIC-IDS-2017 with FedGRAA, and **99.57%** phishing-detection accuracy from 9 optimized lexical features.",
    ],
  },
];

export const PUBLICATION_GROUPS = [
  {
    group: "Conference and Workshop Papers",
    items: [
      {
        authors: ["Krishna Yadav", "Dhruv Chawla", "Shishiranjan Thakur", "Kwok Tai Chui", "Brij Bhooshan Gupta"],
        title: "Verifying the Verifier: Agreement with Human Reviewers Does Not Measure the Validity of LLM-Generated Reviews",
        venue: "AI4Science, NeurIPS 2026",
        link: "https://sagitra.com/papers/verifying-the-verifier.pdf",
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
    ],
  },
  {
    group: "Journal Articles",
    items: [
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
    ],
  },
  {
    group: "Preprints",
    items: [
      {
        authors: ["Krishna Yadav", "Md. Abdur Razzaque", "Varsha Arya", "Brij B. Gupta", "George To Sum Ho"],
        title: "ClusterFed: Label-Free Federated Pseudo-Labeling for Zero-Day Attack Detection in Multimedia-Enabled Consumer IoT Networks",
        venue: "Under review, IEEE Transactions on Consumer Electronics",
        link: "https://drive.google.com/file/d/1XH-vzyGpy6z-oHsu1p2hFYyD3oj9Ju7O/view?usp=sharing",
      },
      {
        authors: ["Krishna Yadav", "Himashri Deka", "Mu-Yen Chen", "Kwok Tai Chui", "Brij B. Gupta"],
        title: "The Communication Cost of Label-Free Learning in Federated Intrusion Detection",
        venue: "Under review, IEEE ICC 2027",
        link: "https://drive.google.com/file/d/11-acumDVMUYU1o3a27kT_jer-wDESb6e/view?usp=sharing",
      },
      {
        authors: ["Krishna Yadav", "Kwok Tai Chui", "Brij Bhooshan Gupta"],
        title: "Severity Is Signal, Confidence Is Noise: Auditing the Verbalized Self-Assessments of an LLM Reviewer",
        link: "https://sagitra.com/papers/severity-is-signal-confidence-is-noise.pdf",
      },
      {
        authors: ["Krishna Yadav", "Kwok Tai Chui", "Brij Bhooshan Gupta"],
        title: "Measure the Instrument First: The Standard Evaluation of LLM-Generated Reviews Fails Test–Retest Reliability",
        link: "https://sagitra.com/papers/measure-the-instrument-first.pdf",
      },
    ],
  },
];

export const SKILLS = [
  {
    group: "LLM & Agentic Systems",
    items: "Multi-agent systems, ReAct, parallel planning, tool calling, RAG, cross-encoder reranking, hybrid BM25 + semantic retrieval, text-to-SQL, guardrails, fine-tuning, LoRA / QLoRA, quantization",
  },
  {
    group: "ML & Research",
    items: "Deep learning, federated learning, computer vision, NLP, reinforcement learning, A/B testing, statistical analysis",
  },
  {
    group: "Languages & Frameworks",
    items: "Python, TypeScript, Java, SQL · PyTorch, TensorFlow, Hugging Face Transformers, LangChain, LangGraph, FastAPI, Next.js, React, Yjs",
  },
  {
    group: "Models & Data",
    items: "GPT-4, Claude, Gemini, LLaMA, Mistral, Phi-3, DeepSeek, OpenRouter, Ollama · PostgreSQL, Redis, ChromaDB, Pinecone, Qdrant",
  },
  {
    group: "Infrastructure",
    items: "AWS (EC2, RDS, S3, Lambda, SageMaker), GCP Vertex AI, Docker, Nginx, ARQ, Celery, GitHub Actions, MLOps · LangSmith, Sentry, Grafana",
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
