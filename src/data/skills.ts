import { Skill } from "@/types/index";

export const skills: Skill[] = [
    // Backend & Systems
    { name: "Go (Golang)", category: "backend" },
    { name: "C++", category: "backend" },
    { name: "Java", category: "backend" },
    { name: "Python", category: "backend" },
    { name: "Spring Boot", category: "backend" },
    { name: "Node.js & Express", category: "backend" },
    { name: "Django", category: "backend" },
    { name: "REST APIs", category: "backend" },
    { name: "MCP & Tree-sitter", category: "backend" },
    { name: "BPMN / Low-Code", category: "backend" },
    { name: "FFmpeg", category: "backend" },
    { name: "Rust", category: "backend" },

    // Frontend
    { name: "TypeScript", category: "frontend" },
    { name: "JavaScript", category: "frontend" },
    { name: "React", category: "frontend" },
    { name: "Next.js", category: "frontend" },
    { name: "Vue.js", category: "frontend" },
    { name: "Tailwind CSS", category: "frontend" },
    { name: "Vite", category: "frontend" },

    // Database & Messaging
    { name: "PostgreSQL", category: "database" },
    { name: "SQL", category: "database" },
    { name: "Apache Kafka", category: "database" },
    { name: "OpenSearch", category: "database" },
    { name: "MongoDB", category: "database" },
    { name: "RDF / Knowledge Graphs", category: "database" },
    { name: "libpqxx", category: "database" },

    // AI & Machine Learning
    { name: "PyTorch", category: "ml" },
    { name: "HuggingFace Transformers", category: "ml" },
    { name: "AWS Bedrock & Claude API", category: "ml" },
    { name: "Mistral & RAG", category: "ml" },
    { name: "OpenCV", category: "ml" },
    { name: "Diffusion Models & GANs", category: "ml" },
    { name: "Google Earth Engine", category: "ml" },
    { name: "Scikit-learn", category: "ml" },

    // Cloud & DevOps
    { name: "AWS", category: "cloud" },
    { name: "Google Cloud (GCP)", category: "cloud" },
    { name: "Docker", category: "cloud" },
    { name: "Kubernetes", category: "cloud" },
    { name: "CI/CD Pipelines", category: "cloud" },
    { name: "Linux", category: "cloud" },

    // Engineering & Design Tools
    { name: "Git & GitHub", category: "tools" },
    { name: "Test-Driven Development", category: "tools" },
    { name: "SOLID Principles", category: "tools" },
    { name: "Mockito", category: "tools" },
    { name: "Exiv2 & vcpkg", category: "tools" },
    { name: "Figma", category: "tools" }
];

export const getSkillsByCategory = (category: Skill["category"]) =>
    skills.filter((s) => s.category === category);
