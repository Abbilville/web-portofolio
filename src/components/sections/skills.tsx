"use client";

import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { getSkillsByCategory } from "@/data/skills";
import { Code2, Database, Cloud, Wrench, Brain, Globe } from "lucide-react";

const skillCategories = [
    {
        title: "Backend & Systems",
        skills: getSkillsByCategory("backend"),
        icon: Code2,
        description: "Services, APIs, developer tooling, and low-latency engines"
    },
    {
        title: "Frontend",
        skills: getSkillsByCategory("frontend"),
        icon: Globe,
        description: "Responsive web interfaces and component architecture"
    },
    {
        title: "Databases & Messaging",
        skills: getSkillsByCategory("database"),
        icon: Database,
        description: "Relational storage, full-text search, graphs, and event streams"
    },
    {
        title: "AI & Machine Learning",
        skills: getSkillsByCategory("ml"),
        icon: Brain,
        description: "Deep learning pipelines, computer vision, and LLM workflows"
    },
    {
        title: "Cloud & DevOps",
        skills: getSkillsByCategory("cloud"),
        icon: Cloud,
        description: "Containerized deployments, cloud infrastructure, and CI/CD"
    },
    {
        title: "Engineering & Tools",
        skills: getSkillsByCategory("tools"),
        icon: Wrench,
        description: "Testing practices, software design principles, and prototyping"
    }
];

export function Skills() {
    return (
        <section id="skills" className="border-t border-border/60 py-20 sm:py-24">
            <div className="mx-auto max-w-6xl px-6 lg:px-8">
                <div className="mb-12 max-w-2xl">
                    <h2 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
                        Skills
                    </h2>
                    <p className="mt-3 text-base text-muted-foreground">
                        Languages, frameworks, infrastructure, and practices across my engineering work.
                    </p>
                </div>

                <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
                    {skillCategories.map((category) => {
                        const Icon = category.icon;
                        return (
                            <Card key={category.title} hover className="flex h-full flex-col">
                                <div className="mb-5 flex items-start gap-3.5">
                                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-border bg-muted text-foreground">
                                        <Icon className="h-5 w-5" aria-hidden="true" />
                                    </div>
                                    <div>
                                        <h3 className="text-base font-semibold text-foreground">
                                            {category.title}
                                        </h3>
                                        <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                                            {category.description}
                                        </p>
                                    </div>
                                </div>
                                <div className="flex flex-wrap gap-1.5">
                                    {category.skills.map((skill) => (
                                        <Badge key={skill.name} translate="no">
                                            {skill.name}
                                        </Badge>
                                    ))}
                                </div>
                            </Card>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
