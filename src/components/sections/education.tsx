"use client";

import { useState } from "react";
import Image from "next/image";
import { awards, education } from "@/data/education";
import { organizationExperiences } from "@/data/organizations";
import { SpotlightCard } from "@/components/ui/spotlight-card";
import { Badge } from "@/components/ui/badge";
import { Reveal } from "@/components/ui/reveal";
import { LightboxModal } from "@/components/ui/lightbox-modal";
import {
    Award,
    BookOpen,
    Calendar,
    Code2,
    ExternalLink,
    GraduationCap,
    MapPin,
    Sparkles,
    Trophy,
    Users
} from "lucide-react";

const GEMASTIK_PHOTOS = [
    "/images/project/gemastik/1.jpeg",
    "/images/project/gemastik/2.jpeg",
    "/images/project/gemastik/3.jpeg"
];

const ORG_ICONS = [Trophy, Code2, BookOpen, Users, Sparkles, GraduationCap];

export function Education() {
    const [gemastikLightboxIndex, setGemastikLightboxIndex] = useState<number | null>(null);

    return (
        <section id="education" className="border-t border-border/60 py-20 sm:py-24">
            <div className="mx-auto max-w-6xl space-y-16 px-6 lg:px-8">
                {/* Part 1: Education */}
                <div>
                    <Reveal>
                        <div className="mb-10 max-w-2xl">
                            <h2 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
                                Education
                            </h2>
                            <p className="mt-2.5 text-base text-muted-foreground">
                                Academic background in Computer Science and machine learning research.
                            </p>
                        </div>
                    </Reveal>

                    <div className="space-y-5">
                        {education.map((edu, idx) => (
                            <Reveal key={edu.institution} delay={idx * 0.06}>
                                <SpotlightCard>
                                    <div className="flex flex-col gap-5 sm:flex-row">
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
                                                <div className="mt-5 rounded-xl border border-border bg-background/60 p-4">
                                                    <p className="font-mono text-[11px] uppercase tracking-wider text-accent">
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
                                                                className="inline-flex items-center gap-1 text-xs font-medium text-muted-foreground hover:text-foreground"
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
                                </SpotlightCard>
                            </Reveal>
                        ))}
                    </div>
                </div>

                {/* Part 2: Visual GEMASTIK XVII Award Feature */}
                <div>
                    <Reveal>
                        <h3 className="mb-5 text-2xl font-semibold tracking-tight text-foreground">
                            Honors &amp; Awards
                        </h3>
                    </Reveal>
                    {awards.map((award) => (
                        <Reveal key={award.title} delay={0.05}>
                            <SpotlightCard className="p-5 sm:p-6">
                                <div className="grid items-center gap-6 lg:grid-cols-12">
                                    {/* Real Finalist Team Photo + Mini Strip */}
                                    <div className="space-y-2.5 lg:col-span-5">
                                        <button
                                            type="button"
                                            onClick={() => setGemastikLightboxIndex(0)}
                                            aria-label="Open GEMASTIK XVII finalist photo gallery"
                                            className="group/photo relative block aspect-video w-full overflow-hidden rounded-xl border border-border bg-muted"
                                        >
                                            <Image
                                                src={GEMASTIK_PHOTOS[0]}
                                                alt="GEMASTIK XVII UX Design national finalist team"
                                                fill
                                                sizes="(max-width: 1024px) 100vw, 440px"
                                                className="object-cover transition-transform duration-300 group-hover/photo:scale-105"
                                            />
                                        </button>
                                        <div className="grid grid-cols-3 gap-2">
                                            {GEMASTIK_PHOTOS.map((src, pIdx) => (
                                                <button
                                                    key={src}
                                                    type="button"
                                                    onClick={() => setGemastikLightboxIndex(pIdx)}
                                                    aria-label={`View GEMASTIK photo ${pIdx + 1}`}
                                                    className="relative aspect-video overflow-hidden rounded-lg border border-border bg-muted transition-all hover:border-accent"
                                                >
                                                    <Image
                                                        src={src}
                                                        alt={`GEMASTIK XVII moment ${pIdx + 1}`}
                                                        fill
                                                        sizes="140px"
                                                        className="object-cover"
                                                    />
                                                </button>
                                            ))}
                                        </div>
                                    </div>

                                    {/* Award Story */}
                                    <div className="lg:col-span-7">
                                        <div className="flex flex-wrap items-center justify-between gap-2">
                                            <Badge variant="accent" className="gap-1.5">
                                                <Award className="h-3.5 w-3.5" aria-hidden="true" />
                                                <span>{award.event}</span>
                                            </Badge>
                                            <span className="font-mono text-xs text-muted-foreground tabular-nums">
                                                {award.date}
                                            </span>
                                        </div>

                                        <h4 className="mt-3 text-xl font-semibold text-foreground">
                                            {award.title}
                                        </h4>
                                        <p className="mt-1 text-xs font-medium text-muted-foreground">
                                            {award.issuer}
                                        </p>

                                        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                                            {award.description}
                                        </p>

                                        <div className="mt-5 flex flex-wrap gap-3">
                                            {award.prototypeUrl && (
                                                <a
                                                    href={award.prototypeUrl}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="inline-flex items-center gap-1.5 rounded-xl bg-foreground px-3.5 py-2 text-xs font-medium text-background transition-opacity hover:opacity-90"
                                                >
                                                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                                                    <span>Figma Prototype</span>
                                                </a>
                                            )}
                                            {award.slidesUrl && (
                                                <a
                                                    href={award.slidesUrl}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="inline-flex items-center gap-1.5 rounded-xl border border-border bg-background px-3.5 py-2 text-xs font-medium text-foreground transition-colors hover:border-border-strong hover:bg-surface-hover"
                                                >
                                                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                                                    <span>Presentation Slides</span>
                                                </a>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            </SpotlightCard>
                        </Reveal>
                    ))}
                </div>

                {/* Part 3: Leadership & Campus Organizations */}
                <div>
                    <Reveal>
                        <h3 className="mb-5 text-2xl font-semibold tracking-tight text-foreground">
                            Leadership &amp; Community
                        </h3>
                    </Reveal>
                    <div className="grid gap-4 md:grid-cols-2">
                        {organizationExperiences.map((org, idx) => {
                            const Icon = ORG_ICONS[idx % ORG_ICONS.length];
                            return (
                                <Reveal
                                    key={`${org.organization}-${org.position}-${org.startDate}`}
                                    delay={Math.min(idx * 0.04, 0.16)}
                                >
                                    <SpotlightCard className="h-full">
                                        <div className="flex items-start gap-3.5">
                                            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-border bg-muted text-accent">
                                                <Icon className="h-4 w-4" aria-hidden="true" />
                                            </div>
                                            <div className="min-w-0 flex-1">
                                                <div className="flex flex-wrap items-start justify-between gap-2">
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
                                            </div>
                                        </div>
                                    </SpotlightCard>
                                </Reveal>
                            );
                        })}
                    </div>
                </div>
            </div>

            <LightboxModal
                open={gemastikLightboxIndex !== null}
                title="GEMASTIK XVII — SiBansos National Finalist"
                items={GEMASTIK_PHOTOS.map((src, i) => ({
                    src,
                    alt: `GEMASTIK XVII UX Design national finals photo ${i + 1}`,
                    caption: `GEMASTIK XVII UX Design National Finals (${i + 1} / ${GEMASTIK_PHOTOS.length})`
                }))}
                initialIndex={gemastikLightboxIndex ?? 0}
                onClose={() => setGemastikLightboxIndex(null)}
            />
        </section>
    );
}
