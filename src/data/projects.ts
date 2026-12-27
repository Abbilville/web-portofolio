import { Project } from "@/types/index";

export const projects: Project[] = [
    {
        slug: "cb-indexer",
        title: "cb-indexer — Multi-Repo Topology & AST Knowledge Graph",
        description:
            "Autonomous microservice topology control plane and real-time AST knowledge graph daemon compiled into a single Go binary with an embedded Next.js + Three.js 3D Galaxy explorer and 11 Model Context Protocol (MCP) tools.",
        tags: ["Go", "MCP", "Three.js", "Next.js", "SQLite", "Docker"],
        featured: true,
        category: "systems",
        githubUrl: "https://github.com/Abbilville/cb-indexer",
        period: "2026 – Present",
        teamSize: "Open-Source Project",
        images: [
            "/images/project/cb-indexer/ast-galaxy.png",
            "/images/project/cb-indexer/dashboard.png"
        ]
    },
    {
        slug: "learning-fz",
        title: "LearningFZ — Local-First Backend Study Wiki & Practice Lab",
        description:
            "Local-first backend engineering study platform featuring 12 interactive DSA visualizers (Dijkstra, A*, AVL, Heap, Trie), a Monaco coding workbench with a sandboxed local Java runner, FSRS 6.0 spaced repetition, and data-driven mock exams.",
        tags: ["Next.js", "TypeScript", "Dexie.js", "Monaco Editor", "FSRS", "Go"],
        featured: true,
        category: "fullstack",
        githubUrl: "https://github.com/Abbilville/learning-fz",
        period: "2026 – Present",
        teamSize: "Personal Project",
        images: [
            "/images/project/learning-fz/1.png",
            "/images/project/learning-fz/2.png",
            "/images/project/learning-fz/3.png",
            "/images/project/learning-fz/4.png"
        ]
    },
    {
        slug: "satellite-cloud-removal-thesis",
        title: "Deep Learning for Cloud Removal in Satellite Imagery",
        description:
            "Undergraduate thesis pipeline restoring cloud-obscured Landsat 8/9 multispectral imagery by benchmarking Diffusion models, GANs, and CNNs for downstream semantic segmentation and land-surface temperature estimation.",
        tags: ["Python", "PyTorch", "Diffusion Models", "GANs", "Google Earth Engine"],
        featured: true,
        category: "ai",
        githubUrl: "https://github.com/fathonidf/tugas-akhir-esempeha-jago-nge-skripsi",
        slidesUrl: "https://www.canva.com/design/DAHL99gVVUg/YLKwkXKtrqnMggPf9ro0Ug/view?embed",
        slideThumbnail: "/images/project/slides/thesis.png",
        period: "Jan 2026 – Jun 2026",
        teamSize: "Undergraduate Thesis"
    },
    {
        slug: "talent-pool-rencanakan",
        title: "Talent Pool Rencanakan.id",
        description:
            "Professional talent and contractor matching platform built with Java Spring Boot, PostgreSQL, and React following SOLID principles, strict Test-Driven Development with Mockito, and production monitoring.",
        tags: ["Spring Boot", "Java", "PostgreSQL", "React", "TypeScript", "Mockito"],
        featured: true,
        category: "fullstack",
        liveUrl: "https://rencanakanid-stg.netlify.app/",
        period: "Feb 2025 – Jun 2025",
        teamSize: "Team of 6",
        slidesUrl: "https://www.canva.com/design/DAGoEhRvM4w/WrOz9num55xeZ0AEdMLxYw/view?embed",
        slideThumbnail: "/images/project/slides/rencanakan.png",
        images: ["/images/project/ppl/1.jpeg", "/images/project/ppl/2.jpeg"]
    },
    {
        slug: "esempeha-search-engine",
        title: "ESEMPEHA Scientific Search Engine",
        description:
            "Hybrid information retrieval engine over the BeIR/SciFact corpus pairing OpenSearch BM25 and Sentence Transformers vector search with Mistral-7B multi-document summaries and evaluation metrics.",
        tags: ["Django", "OpenSearch", "Sentence Transformers", "Mistral-7B", "Tailwind CSS"],
        featured: true,
        category: "ai",
        githubUrl: "https://github.com/Abbilville/esempeha-se",
        period: "Apr 2025 – May 2025",
        teamSize: "Team of 3",
        images: ["/images/project/tbi/1.png"]
    },
    {
        slug: "knowledge-graph-recipes",
        title: "katsuSort() — Knowledge Graph Recipe Search",
        description:
            "Semantic web application for international food recipe search backed by a custom Protégé RDF ontology and linked open data enrichment from Wikidata.",
        tags: ["Protégé", "RDF Graph", "Wikidata", "Django", "Python"],
        featured: true,
        category: "web",
        liveUrl: "https://drive.google.com/drive/u/0/folders/1dCGPUaGHjijG7Hj0zoOXXAc-kslvcKIp",
        period: "Oct 2024 – Dec 2024",
        teamSize: "Team of 4",
        slidesUrl: "https://www.canva.com/design/DAGYccIbmos/AkBPPxSsasdBwReQ-YolLw/view?embed",
        slideThumbnail: "/images/project/slides/kg.png",
        images: ["/images/project/kg/1.jpeg"]
    },
    {
        slug: "multilingual-nli",
        title: "Multilingual NLI with Transformers",
        description:
            "Comparative deep learning study fine-tuning and benchmarking mBERT, XLM-RoBERTa, and DeBERTa on code-switched Indonesian–English natural language inference datasets.",
        tags: ["HuggingFace Transformers", "PyTorch", "Scikit-learn", "Python"],
        featured: true,
        category: "ai",
        liveUrl: "https://drive.google.com/drive/u/0/folders/1PKr4KqpRAI75Jbym0w0RjgcQRjHtofES",
        period: "Mar 2025 – Jun 2025",
        teamSize: "Team of 3",
        slidesUrl: "https://www.canva.com/design/DAGpr5tBgXU/YpiMRikj6n7TdknGrE14Sw/view?embed",
        slideThumbnail: "/images/project/slides/nli.png",
        images: ["/images/project/dl/1.jpeg"]
    },
    {
        slug: "cc-fraud-detection-rl",
        title: "Credit Card Fraud Detection using RL",
        description:
            "Research reproduction modeling adversarial interactions between fraudsters and detection thresholds as a Markov Decision Process using Monte Carlo and SARSA reinforcement learning.",
        tags: ["Python", "Reinforcement Learning", "Monte Carlo", "SARSA"],
        featured: true,
        category: "ai",
        githubUrl: "https://github.com/Abbilville/cc-fraud-sl-rl",
        period: "Mar 2025 – May 2025",
        teamSize: "Team of 2",
        slidesUrl: "https://www.canva.com/design/DAGnzJsjpPI/baKX3E25_bAiSVLlZT-wCw/view?embed",
        slideThumbnail: "/images/project/slides/fraud.png"
    },
    {
        slug: "sibansos-ux-design",
        title: "SiBansos — Social Welfare App (GEMASTIK XVII)",
        description:
            "AI- and OCR-assisted social aid distribution platform designed with User-Centered Design and validated via two rounds of SUS usability testing. Top 20 National Finalist out of 615 teams.",
        tags: ["Figma", "UX Design", "UCD", "Prototyping", "SUS Testing"],
        featured: true,
        category: "design",
        liveUrl: "https://ristek.link/PrototypeSiBansos",
        period: "Jan 2024 – Sep 2024",
        teamSize: "Team of 3",
        slidesUrl: "https://www.canva.com/design/DAGN1KVjuWw/6Ail76jxo9WDywzVo7hFsg/view?embed",
        slideThumbnail: "/images/project/slides/sibansos.png",
        images: [
            "/images/project/gemastik/1.jpeg",
            "/images/project/gemastik/2.jpeg",
            "/images/project/gemastik/3.jpeg"
        ]
    }
];
