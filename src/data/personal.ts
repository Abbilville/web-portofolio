import { NavItem, PersonalInfo, SocialLink } from "@/types/index";

export const personalInfo: PersonalInfo = {
    name: "Abbilhaidar Farras Zulfikar",
    role: "Software & AI Engineer",
    tagline: "Backend systems, developer tooling, and production AI workflows.",
    location: "Jakarta, Indonesia",
    email: "abbilville@gmail.com",
    phone: "(+62) 82110884760",
    summary:
        "Software & AI Engineer and Computer Science graduate from Universitas Indonesia. Focused on backend architectures, distributed systems, developer tooling, and building reliable applied AI software.",
    about:
        "Computer Science graduate from Universitas Indonesia (GPA 3.93/4.00) with experience across backend engineering, full-stack systems, and production AI pipelines. I work primarily with Go, C++, Java (Spring Boot), Node.js, React, Python, and PostgreSQL—building everything from Tree-sitter knowledge graphs and low-latency C++ engines to event-driven media pipelines and generative AI document workflows.",
    resumeUrl: "/Resume_Abbilhaidar Farras Zulfikar.pdf"
};

export const socialLinks: SocialLink[] = [
    {
        name: "GitHub",
        url: "https://github.com/Abbilville",
        icon: "Github"
    },
    {
        name: "LinkedIn",
        url: "https://linkedin.com/in/abbilville",
        icon: "Linkedin"
    },
    {
        name: "Medium",
        url: "https://medium.com/@Abbilville",
        icon: "Medium"
    },
    {
        name: "Instagram",
        url: "https://instagram.com/abbilville",
        icon: "Instagram"
    },
    {
        name: "Email",
        url: "mailto:abbilville@gmail.com",
        icon: "Mail"
    }
];

export const navItems: NavItem[] = [
    { label: "Home", href: "#home" },
    { label: "About", href: "#about" },
    { label: "Experience", href: "#experience" },
    { label: "Projects", href: "#projects" },
    { label: "Skills", href: "#skills" },
    { label: "Education", href: "#education" },
    { label: "Contact", href: "#contact" }
];
