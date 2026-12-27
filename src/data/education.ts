import { Award, Education } from "@/types/index";

export const education: Education[] = [
    {
        institution: "Universitas Indonesia",
        logo: "/images/education/universitas-indonesia.png",
        degree: "Bachelor of Computer Science",
        location: "Depok, Indonesia",
        startDate: "Aug 2022",
        endDate: "Aug 2026",
        gpa: "3.93 / 4.00",
        transcriptUrl: "https://drive.google.com/file/d/1ly1oSE0t4lv7ldsLktXyGczWS97OW87W/view?usp=sharing",
        current: false,
        thesis: {
            title: "DL Approaches for Cloud Removal in Satellite Imagery",
            repoUrl: "https://github.com/fathonidf/tugas-akhir-esempeha-jago-nge-skripsi",
            slidesUrl: "https://canva.link/d90zk5gzx67fg18",
            description:
                "Engineered a scalable deep learning pipeline restoring cloud-obscured Landsat 8/9 imagery, benchmarking Diffusion models, GANs, and CNNs for semantic segmentation and land-surface temperature estimation.",
            technologies: ["Python", "PyTorch", "Google Earth Engine"]
        },
        coursework: [
            "Software Engineering",
            "Data Structures & Algorithms",
            "Database Systems",
            "Platform-Based Programming",
            "Machine & Reinforcement Learning",
            "Information Retrieval",
            "Deep Learning"
        ]
    },
    {
        institution: "SMA Negeri 21 Jakarta",
        logo: "/images/education/sman-21-jakarta.png",
        degree: "Mathematics & Natural Sciences",
        location: "Jakarta, Indonesia",
        startDate: "Jul 2019",
        endDate: "Jul 2022",
        current: false
    }
];

export const awards: Award[] = [
    {
        title: "Top 20 National Finalist in UX Design",
        event: "GEMASTIK XVII (out of 615 teams)",
        issuer: "Puspresnas · Kemendikbudristek",
        date: "Sep 2024",
        description:
            "Designed SiBansos, an AI- and OCR-driven social welfare distribution platform iterated in Figma through two rounds of SUS-based usability testing.",
        prototypeUrl: "https://ristek.link/PrototypeSiBansos",
        slidesUrl: "https://www.canva.com/design/DAGN1KVjuWw/6Ail76jxo9WDywzVo7hFsg/view"
    }
];
