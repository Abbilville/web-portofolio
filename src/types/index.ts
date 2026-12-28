export interface Project {
    slug: string;
    title: string;
    description: string;
    longDescription?: string;
    image?: string;
    images?: string[];
    slidesUrl?: string;
    slideThumbnail?: string;
    pdfUrl?: string;
    tags: string[];
    features?: string[];
    liveUrl?: string;
    githubUrl?: string;
    featured?: boolean;
    category: "systems" | "ai" | "fullstack" | "web" | "design";
    period?: string;
    teamSize?: string;
}

export interface Skill {
    name: string;
    category: "backend" | "frontend" | "database" | "ml" | "cloud" | "tools";
}

export interface Experience {
    company: string;
    companyContext?: string;
    position: string;
    location?: string;
    startDate: string;
    endDate?: string;
    description: string[];
    techStack?: string[];
    courses?: string[];
    current?: boolean;
    certificateUrl?: string;
    certificateLabel?: string;
    images?: string[];
}

export interface Education {
    institution: string;
    logo: string;
    degree: string;
    location?: string;
    startDate: string;
    endDate?: string;
    gpa?: string;
    transcriptUrl?: string;
    thesis?: {
        title: string;
        repoUrl?: string;
        slidesUrl?: string;
        description: string;
        technologies: string[];
    };
    coursework?: string[];
    current?: boolean;
}

export interface OrganizationExperience {
    organization: string;
    position: string;
    startDate: string;
    endDate?: string;
    summary: string;
}

export interface Award {
    title: string;
    event: string;
    issuer: string;
    date: string;
    description: string;
    prototypeUrl?: string;
    slidesUrl?: string;
}

export interface NavItem {
    label: string;
    href: string;
}

export interface SocialLink {
    name: string;
    url: string;
    icon: "Github" | "Linkedin" | "Medium" | "Instagram" | "Mail";
}

export interface PersonalInfo {
    name: string;
    role: string;
    tagline: string;
    location: string;
    email: string;
    phone: string;
    summary: string;
    about: string;
    resumeUrl: string;
}
