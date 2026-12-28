import { Experience } from "@/types/index";

export const experiences: Experience[] = [
    {
        company: "PT Telekomunikasi Indonesia",
        companyContext: "OSS & Internal Developer Platforms",
        position: "Developer Intern",
        location: "Jakarta, Indonesia · Hybrid",
        startDate: "Aug 2026",
        endDate: "Present",
        current: true,
        techStack: ["Go", "MCP", "Tree-sitter", "Knowledge Graph", "BPMN", "Low-Code"],
        description: [
            "Built two Model Context Protocol (MCP) servers enabling AI agents to explore and query code across multiple enterprise repositories.",
            "Developed a Go and Tree-sitter indexing workflow that extracts repository structure and dependencies into a knowledge graph for onboarding and cross-repository debugging.",
            "Contributed to CaseFlux, an internal low-code platform enabling teams to visually design and directly execute BPMN business workflows."
        ]
    },
    {
        company: "PT Tani Bersama Estate",
        companyContext: "Agritech Decision Systems",
        position: "AI Engineer Intern",
        location: "Jakarta, Indonesia · Remote",
        startDate: "Feb 2026",
        endDate: "Jun 2026",
        current: false,
        techStack: ["C++", "PostgreSQL", "libpqxx", "OpenCV", "Exiv2", "vcpkg"],
        description: [
            "Engineered a configuration-driven Decision Support System (DSS) core engine in C++, evaluating dynamic agronomic parameters across rice growth phases for automated recommendations.",
            "Re-architected legacy Python inference logic into low-latency native C++ for real-time batch execution.",
            "Built a dual-layer data validation pipeline combining OpenCV image verification and schema validation with an automated test harness."
        ]
    },
    {
        company: "PT Global Chemindo Megatrading",
        companyContext: "Kalbe Group Subsidiary",
        position: "Fullstack Developer Intern",
        location: "Jakarta, Indonesia · On-site",
        startDate: "Aug 2025",
        endDate: "Jan 2026",
        current: false,
        techStack: ["Node.js", "React", "PostgreSQL", "AWS Bedrock", "Claude API", "Docker"],
        description: [
            "Engineered an automated purchase order (PO) processing platform transforming unstructured enterprise PDFs into structured B2B transactions.",
            "Integrated Generative AI document extraction powered by AWS Bedrock and Claude API across enterprise pharmaceutical and B2B client accounts, including Kalbe Group workflows.",
            "Designed relational PostgreSQL schemas and containerized Node.js and React services for real-time order and shipment operations."
        ],
        certificateUrl: "https://drive.google.com/file/d/13Wvh9EfodFUwWFjw4Kg74H1s1ffPzgS-/view?usp=drive_link",
        certificateLabel: "View Certificate",
        images: [
            "/images/experience/gcm/1.jpeg",
            "/images/experience/gcm/2.jpeg",
            "/images/experience/gcm/3.jpeg",
            "/images/experience/gcm/4.jpeg"
        ]
    },
    {
        company: "Videfly",
        companyContext: "Automated Video Advertising Platform",
        position: "Backend Engineer Intern",
        location: "Jakarta, Indonesia · Remote",
        startDate: "Jun 2024",
        endDate: "Dec 2024",
        current: false,
        techStack: ["Node.js", "FFmpeg", "Canvas2Video", "Apache Kafka", "Docker", "AWS", "CI/CD"],
        description: [
            "Developed a scalable Node.js, FFmpeg, and Canvas2Video backend service automating dynamic video advertisement synthesis directly from e-commerce product links.",
            "Implemented asynchronous inter-service messaging and workload decoupling via Apache Kafka for burst video rendering traffic.",
            "Authored structured JSON layout templates, containerized rendering services with Docker, and set up automated CI/CD deployment pipelines on AWS."
        ],
        certificateUrl: "https://drive.google.com/file/d/1xaOjtHQW1JSkDjqYEh9AdCdoIL6Ci2Ik/view?usp=drive_link",
        certificateLabel: "View Certificate",
        images: [
            "/images/experience/videfly/1.mp4",
            "/images/experience/videfly/2.jpeg",
            "/images/experience/videfly/3.jpeg"
        ]
    },
    {
        company: "Faculty of Computer Science, Universitas Indonesia",
        position: "Teaching Assistant",
        location: "Depok, Indonesia · Hybrid",
        startDate: "Aug 2023",
        endDate: "Jun 2026",
        current: false,
        techStack: ["Python", "Java", "SQL", "Data Structures", "Algorithms", "Database Systems", "AI"],
        description: [
            "Instructed undergraduate students across 10 Computer Science courses covering systems fundamentals, algorithms, databases, platform programming, and artificial intelligence.",
            "Authored laboratory modules and practical assignments, evaluated code submissions, and provided guidance on memory management, SQL query planning, and API architecture."
        ],
        courses: [
            "Research Methodology & Scientific Writing",
            "Introduction to AI & Data Science",
            "Data Structures & Algorithms",
            "Database Systems",
            "Calculus II",
            "Design & Analysis of Algorithms",
            "Platform-Based Programming",
            "Introduction to Computer Organization",
            "Programming Foundations 2",
            "Introduction to Digital Systems"
        ],
        certificateUrl: "https://drive.google.com/file/d/1R7NKlHG1EMohBhQOX07PqPm9l1DXacTe/view?usp=drive_link",
        certificateLabel: "View Certificate",
        images: [
            "/images/experience/asdos/1.jpeg",
            "/images/experience/asdos/2.jpeg",
            "/images/experience/asdos/3.jpeg",
            "/images/experience/asdos/4.jpeg",
            "/images/experience/asdos/5.jpeg"
        ]
    }
];
