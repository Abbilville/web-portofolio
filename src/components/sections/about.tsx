"use client";

import { Card } from "@/components/ui/card";
import { personalInfo } from "@/data/personal";
import { Code2, Database, Brain, GraduationCap } from "lucide-react";

const highlights = [
    {
        icon: Code2,
        title: "Backend & Systems",
        description:
            "Building services and developer tools with Go, C++, Java Spring Boot, Node.js, and Django."
    },
    {
        icon: Database,
        title: "Data & Messaging",
        description:
            "Designing relational schemas, search indices, and event pipelines with PostgreSQL, Kafka, and OpenSearch."
    },
    {
        icon: Brain,
        title: "Production AI & ML",
        description:
            "Integrating AWS Bedrock, Claude API, PyTorch models, OpenCV validation, and MCP agent servers."
    },
    {
        icon: GraduationCap,
        title: "Engineering & Teaching",
        description:
            "Computer Science graduate from Universitas Indonesia (GPA 3.93/4.00) and Teaching Assistant across 10 courses."
    }
];

export function About() {
    return (
        <section id="about" className="border-t border-border/60 py-20 sm:py-24">
            <div className="mx-auto max-w-6xl px-6 lg:px-8">
                <div className="mb-12 max-w-2xl">
                    <h2 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
                        About
                    </h2>
                    <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
                        {personalInfo.about}
                    </p>
                </div>

                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    {highlights.map((item) => {
                        const Icon = item.icon;
                        return (
                            <Card key={item.title} hover className="flex flex-col">
                                <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-muted text-foreground">
                                    <Icon className="h-5 w-5" aria-hidden="true" />
                                </div>
                                <h3 className="text-base font-semibold text-foreground">
                                    {item.title}
                                </h3>
                                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                                    {item.description}
                                </p>
                            </Card>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
