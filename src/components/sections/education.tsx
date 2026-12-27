"use client";

import Image from "next/image";
import { awards, education } from "@/data/education";
import { organizationExperiences } from "@/data/organizations";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Award, Calendar, ExternalLink, MapPin } from "lucide-react";

export function Education() {
    return (
        <section id="education" className="border-t border-border/60 py-20 sm:py-24">
            <div className="mx-auto max-w-6xl space-y-16 px-6 lg:px-8">
                {/* Formal Education */}
                <div>
                    <div className="mb-10 max-w-2xl">
                        <h2 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
                            Education
                        </h2>
                        <p className="mt-3 text-base text-muted-foreground">
                            Academic background in Computer Science and machine learning research.
                        </p>
                    </div>

                    <div className="space-y-5">
                        {education.map((edu) => (
                            <Card key={edu.institution} hover>
                                <div className="flex flex-col gap-5 sm:flex-row">
                                    {/* Clean Institution Emblem (no icon collision) */}
                                    <div className="flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-border bg-white p-1.5">
                                        <Image
                                            src={edu.logo}
                                            alt={`${edu.institution} logo`}
                                            width={48}
                                            height={48}
                                            className="h-full w-full object-contain"
                                        />
                                    </div>

                                    <div className="min-w-0 flex-1">
                                        <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-start">
                                            <div>
                                                <h3 className="text-lg font-semibold text-foreground sm:text-xl">
                                                    {edu.institution}
                                                </h3>
                                                <p className="mt-0.5 text-sm font-medium text-muted-foreground">
                                                    {edu.degree}
                                                </p>
                                            </div>
                                            {edu.gpa && (
                                                <Badge variant="accent" className="w-fit font-mono tabular-nums">
                                                    GPA {edu.gpa}
                                                </Badge>
                                            )}
                                        </div>

                                        <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-xs text-muted-foreground">
                                            <span className="inline-flex items-center gap-1.5 font-mono tabular-nums">
                                                <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                                                {edu.startDate} – {edu.endDate}
                                            </span>
                                            {edu.location && (
                                                <span className="inline-flex items-center gap-1.5">
                                                    <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                                                    {edu.location}
                                                </span>
                                            )}
                                            {edu.transcriptUrl && (
                                                <a
                                                    href={edu.transcriptUrl}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="inline-flex items-center gap-1 font-medium text-accent hover:underline"
                                                >
                                                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                                                    <span>Transcript</span>
                                                </a>
                                            )}
                                        </div>

                                        {edu.thesis && (
                                            <div className="mt-5 rounded-xl border border-border bg-muted/40 p-4">
                                                <p className="text-xs font-medium text-muted-foreground">
                                                    Undergraduate Thesis
                                                </p>
                                                <h4 className="mt-1 text-sm font-semibold text-foreground">
                                                    {edu.thesis.title}
                                                </h4>
                                                <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground sm:text-sm">
                                                    {edu.thesis.description}
                                                </p>
                                                <div className="mt-3 flex flex-wrap gap-4">
                                                    {edu.thesis.repoUrl && (
                                                        <a
                                                            href={edu.thesis.repoUrl}
                                                            target="_blank"
                                                            rel="noopener noreferrer"
                                                            className="inline-flex items-center gap-1 text-xs font-medium text-accent hover:underline"
                                                        >
                                                            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                                                            <span>Code Repository</span>
                                                        </a>
                                                    )}
                                                    {edu.thesis.slidesUrl && (
                                                        <a
                                                            href={edu.thesis.slidesUrl}
                                                            target="_blank"
                                                            rel="noopener noreferrer"
                                                            className="inline-flex items-center gap-1 text-xs font-medium text-accent hover:underline"
                                                        >
                                                            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                                                            <span>Defense Slides</span>
                                                        </a>
                                                    )}
                                                </div>
                                            </div>
                                        )}

                                        {edu.coursework && edu.coursework.length > 0 && (
                                            <div className="mt-4 flex flex-wrap gap-1.5">
                                                {edu.coursework.map((course) => (
                                                    <Badge key={course}>{course}</Badge>
                                                ))}
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </Card>
                        ))}
                    </div>
                </div>

                {/* Honors & Awards */}
                <div>
                    <h3 className="mb-5 text-2xl font-semibold tracking-tight text-foreground">
                        Honors &amp; Awards
                    </h3>
                    <div className="space-y-4">
                        {awards.map((award) => (
                            <Card key={award.title} hover>
                                <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-start">
                                    <div className="flex items-start gap-3">
                                        <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-border bg-muted text-foreground">
                                            <Award className="h-4 w-4" aria-hidden="true" />
                                        </div>
                                        <div>
                                            <h4 className="text-base font-semibold text-foreground">
                                                {award.title}
                                            </h4>
                                            <p className="mt-0.5 text-sm text-muted-foreground">
                                                {award.event} · {award.issuer}
                                            </p>
                                        </div>
                                    </div>
                                    <span className="font-mono text-xs text-muted-foreground tabular-nums">
                                        {award.date}
                                    </span>
                                </div>

                                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                                    {award.description}
                                </p>

                                <div className="mt-4 flex flex-wrap gap-4">
                                    {award.prototypeUrl && (
                                        <a
                                            href={award.prototypeUrl}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="inline-flex items-center gap-1 text-xs font-medium text-accent hover:underline"
                                        >
                                            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                                            <span>Live Prototype</span>
                                        </a>
                                    )}
                                    {award.slidesUrl && (
                                        <a
                                            href={award.slidesUrl}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="inline-flex items-center gap-1 text-xs font-medium text-muted-foreground hover:text-foreground"
                                        >
                                            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                                            <span>Presentation Slides</span>
                                        </a>
                                    )}
                                </div>
                            </Card>
                        ))}
                    </div>
                </div>

                {/* Leadership & Campus Organizations */}
                <div>
                    <h3 className="mb-5 text-2xl font-semibold tracking-tight text-foreground">
                        Leadership &amp; Community
                    </h3>
                    <div className="grid gap-4 md:grid-cols-2">
                        {organizationExperiences.map((org) => (
                            <Card key={`${org.organization}-${org.position}-${org.startDate}`} hover>
                                <div className="flex items-start justify-between gap-3">
                                    <div>
                                        <h4 className="text-sm font-semibold text-foreground">
                                            {org.position}
                                        </h4>
                                        <p className="mt-0.5 text-xs font-medium text-muted-foreground">
                                            {org.organization}
                                        </p>
                                    </div>
                                    <span className="shrink-0 font-mono text-[11px] text-muted-foreground tabular-nums">
                                        {org.startDate} – {org.endDate}
                                    </span>
                                </div>
                                <p className="mt-2.5 text-xs leading-relaxed text-muted-foreground sm:text-sm">
                                    {org.summary}
                                </p>
                            </Card>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
