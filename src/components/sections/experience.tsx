"use client";

import { useState } from "react";
import Image from "next/image";
import { experiences } from "@/data/experience";
import { SpotlightCard } from "@/components/ui/spotlight-card";
import { Badge } from "@/components/ui/badge";
import { Reveal } from "@/components/ui/reveal";
import { LightboxModal, type LightboxItem } from "@/components/ui/lightbox-modal";
import { ChevronDown, ChevronUp, ExternalLink, Play } from "lucide-react";

export function Experience() {
    const [showCourses, setShowCourses] = useState(false);
    const [lightbox, setLightbox] = useState<{
        title: string;
        items: LightboxItem[];
        index: number;
    } | null>(null);

    const openMedia = (company: string, images: string[], index: number) => {
        setLightbox({
            title: company,
            items: images.map((src, i) => ({
                src,
                alt: `${company} media ${i + 1}`,
                caption: `${company} — Documentation ${i + 1}`
            })),
            index
        });
    };

    return (
        <section id="experience" className="border-t border-border/60 py-20 sm:py-24">
            <div className="mx-auto max-w-6xl px-6 lg:px-8">
                <Reveal>
                    <div className="mb-12 max-w-2xl">
                        <h2 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
                            Experience
                        </h2>
                        <p className="mt-2.5 text-base text-muted-foreground">
                            Engineering internships across backend infrastructure, AI workflows, and computer science instruction.
                        </p>
                    </div>
                </Reveal>

                {/* Clean left-aligned vertical timeline with inline visual previews */}
                <div className="relative space-y-6 before:absolute before:top-4 before:bottom-4 before:left-[7px] before:hidden before:w-px before:bg-border md:pl-8 md:before:block">
                    {experiences.map((exp, index) => (
                        <Reveal key={`${exp.company}-${exp.startDate}`} delay={Math.min(index * 0.04, 0.16)}>
                            <div className="relative">
                                {/* Timeline Node */}
                                <span
                                    aria-hidden="true"
                                    className={`absolute top-7 -left-8 hidden h-[15px] w-[15px] rounded-full border-2 border-background md:block ${
                                        exp.current
                                            ? "bg-accent shadow-[0_0_12px_var(--accent)]"
                                            : "bg-border-strong"
                                    }`}
                                />

                                <SpotlightCard>
                                    <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-start">
                                        <div>
                                            <div className="flex flex-wrap items-center gap-2">
                                                <h3 className="text-lg font-semibold text-foreground sm:text-xl">
                                                    {exp.position}
                                                </h3>
                                                {exp.current && <Badge variant="accent">Current</Badge>}
                                            </div>
                                            <p className="mt-0.5 text-sm font-medium text-foreground/85">
                                                {exp.company}
                                                {exp.companyContext && (
                                                    <span className="font-normal text-muted-foreground">
                                                        {" "}· {exp.companyContext}
                                                    </span>
                                                )}
                                            </p>
                                        </div>

                                        <div className="shrink-0 text-left sm:text-right">
                                            <p className="font-mono text-xs font-medium text-foreground tabular-nums">
                                                {exp.startDate} – {exp.endDate}
                                            </p>
                                            {exp.location && (
                                                <p className="mt-0.5 text-xs text-muted-foreground">
                                                    {exp.location}
                                                </p>
                                            )}
                                        </div>
                                    </div>

                                    {/* Full bullet points */}
                                    <ul className="mt-4 space-y-2 text-sm leading-relaxed text-muted-foreground">
                                        {exp.description.map((desc, i) => (
                                            <li key={i} className="flex items-start gap-2.5">
                                                <span
                                                    aria-hidden="true"
                                                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent/70"
                                                />
                                                <span>{desc}</span>
                                            </li>
                                        ))}
                                    </ul>

                                    {/* Optional 10-course expandable syllabus for Teaching Assistant */}
                                    {exp.courses && exp.courses.length > 0 && (
                                        <div className="mt-4">
                                            <button
                                                type="button"
                                                onClick={() => setShowCourses((prev) => !prev)}
                                                aria-expanded={showCourses}
                                                className="inline-flex items-center gap-1.5 text-xs font-medium text-accent hover:underline"
                                            >
                                                <span>
                                                    {showCourses
                                                        ? "Hide 10 taught courses"
                                                        : "View all 10 taught courses"}
                                                </span>
                                                {showCourses ? (
                                                    <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
                                                ) : (
                                                    <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
                                                )}
                                            </button>

                                            {showCourses && (
                                                <ol className="mt-3 grid grid-cols-1 gap-x-6 gap-y-1.5 rounded-xl border border-border bg-background/70 p-4 text-xs text-muted-foreground sm:grid-cols-2">
                                                    {exp.courses.map((course, cIdx) => (
                                                        <li key={course} className="tabular-nums">
                                                            <span className="mr-2 font-mono text-muted-foreground/70">
                                                                {String(cIdx + 1).padStart(2, "0")}.
                                                            </span>
                                                            <span className="text-foreground/90">{course}</span>
                                                        </li>
                                                    ))}
                                                </ol>
                                            )}
                                        </div>
                                    )}

                                    {/* Inline Visual Photo/Video Thumbnails (visible immediately!) */}
                                    {exp.images && exp.images.length > 0 && (
                                        <div className="mt-5">
                                            <div className="flex flex-wrap gap-2.5">
                                                {exp.images.map((mediaSrc, mIdx) => {
                                                    const isVideo = /\.(mp4|webm|mov)$/i.test(mediaSrc);
                                                    return (
                                                        <button
                                                            key={mediaSrc}
                                                            type="button"
                                                            onClick={() =>
                                                                openMedia(exp.company, exp.images!, mIdx)
                                                            }
                                                            aria-label={`Open ${exp.company} media ${mIdx + 1}`}
                                                            className="group/thumb relative h-16 w-24 overflow-hidden rounded-xl border border-border bg-muted transition-all duration-200 hover:-translate-y-0.5 hover:border-accent sm:h-[72px] sm:w-28"
                                                        >
                                                            {isVideo ? (
                                                                <>
                                                                    <video
                                                                        src={mediaSrc}
                                                                        muted
                                                                        playsInline
                                                                        preload="metadata"
                                                                        className="h-full w-full object-cover opacity-85 transition-transform duration-300 group-hover/thumb:scale-105"
                                                                    />
                                                                    <span className="absolute inset-0 flex items-center justify-center bg-black/30">
                                                                        <span className="flex h-7 w-7 items-center justify-center rounded-full bg-background/90 text-foreground shadow-sm">
                                                                            <Play className="h-3.5 w-3.5 fill-current ml-0.5" aria-hidden="true" />
                                                                        </span>
                                                                    </span>
                                                                </>
                                                            ) : (
                                                                <Image
                                                                    src={mediaSrc}
                                                                    alt={`${exp.company} photo ${mIdx + 1}`}
                                                                    fill
                                                                    sizes="112px"
                                                                    className="object-cover transition-transform duration-300 group-hover/thumb:scale-105"
                                                                />
                                                            )}
                                                        </button>
                                                    );
                                                })}
                                            </div>
                                        </div>
                                    )}

                                    {/* Footer: Tech Stack & Certificate */}
                                    <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-border/70 pt-4">
                                        {exp.techStack && exp.techStack.length > 0 && (
                                            <div className="flex flex-wrap gap-1.5">
                                                {exp.techStack.map((tech) => (
                                                    <Badge key={tech} translate="no">
                                                        {tech}
                                                    </Badge>
                                                ))}
                                            </div>
                                        )}

                                        {exp.certificateUrl && (
                                            <a
                                                href={exp.certificateUrl}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="inline-flex shrink-0 items-center gap-1.5 text-xs font-medium text-accent hover:underline"
                                            >
                                                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                                                <span>{exp.certificateLabel || "Certificate"}</span>
                                            </a>
                                        )}
                                    </div>
                                </SpotlightCard>
                            </div>
                        </Reveal>
                    ))}
                </div>
            </div>

            <LightboxModal
                open={Boolean(lightbox)}
                title={lightbox?.title ?? ""}
                items={lightbox?.items ?? []}
                initialIndex={lightbox?.index ?? 0}
                onClose={() => setLightbox(null)}
            />
        </section>
    );
}
