import { Hero } from "@/components/sections/hero";
import { About } from "@/components/sections/about";
import { Experience } from "@/components/sections/experience";
import { Project } from "@/components/sections/project";
import { Skills } from "@/components/sections/skills";
import { Education } from "@/components/sections/education";
import { Contact } from "@/components/sections/contact";

export default function HomePage() {
    return (
        <>
            <Hero />
            <About />
            <Experience />
            <Project />
            <Skills />
            <Education />
            <Contact />
        </>
    );
}
