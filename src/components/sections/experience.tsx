"use client";

import { useState } from "react";
import Image from "next/image";
import { experiences } from "@/data/experience";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ExternalLink, ChevronDown, ChevronUp, Images } from "lucide-react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

export function Experience() {
    const [expandedGallery, setExpandedGallery] = useState<number | null>(null);
    const [showCourses, setShowCourses] = useState(false);

    const toggleGallery = (index: number) => {
        setExpandedGallery((prev) => (prev === index ? null : index));
    };

    return (
        <section id="experience" className="border-t border-border/60 py-20 sm:py-24">
            <div className="mx-auto max-w-6xl px-6 lg:px-8">
                <div className="mb-12 max-w-2xl">
                    <h2 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
                        Experience
                    </h2>
                    <p className="mt-3 text-base text-muted-foreground">
                        Engineering roles across backend systems, AI workflows, and computer science instruction.
                    </p>
                </div>

                {/* Clean left-aligned vertical timeline */}
                <div className="relative space-y-6 before:absolute before:top-3 before:bottom-3 before:left-[7px] before:hidden before:w-px before:bg-border md:pl-8 md:before:block">
                    {experiences.map((exp, index) => (
                        <div key={`${exp.company}-${exp.startDate}`} className="relative">
                            {/* Subtle timeline node */}
                            <span
                                aria-hidden="true"
                                className={`absolute top-7 -left-8 hidden h-[15px] w-[15px] rounded-full border-2 border-background md:block ${
                                    exp.current ? "bg-accent" : "bg-border-strong"
                                }`}
                            />

                            <Card hover>
                                <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-start">
                                    <div>
                                        <h3 className="text-lg font-semibold text-foreground sm:text-xl">
                                            {exp.position}
                                        </h3>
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

                                {/* Full bullet list */}
                                <ul className="mt-4 space-y-2 text-sm leading-relaxed text-muted-foreground">
                                    {exp.description.map((desc, i) => (
                                        <li key={i} className="flex items-start gap-2.5">
                                            <span
                                                aria-hidden="true"
                                                className="mt-2 h-1 w-1 shrink-0 rounded-full bg-muted-foreground/70"
                                            />
                                            <span>{desc}</span>
                                        </li>
                                    ))}
                                </ul>

                                {/* Optional expandable 10-course list for Teaching Assistant */}
                                {exp.courses && exp.courses.length > 0 && (
                                    <div className="mt-4">
                                        <button
                                            type="button"
                                            onClick={() => setShowCourses((prev) => !prev)}
                                            aria-expanded={showCourses}
                                            className="inline-flex items-center gap-1.5 text-xs font-medium text-accent hover:underline"
                                        >
                                            <span>
                                                {showCourses ? "Hide 10 taught courses" : "View all 10 taught courses"}
                                            </span>
                                            {showCourses ? (
                                                <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
                                            ) : (
                                                <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
                                            )}
                                        </button>

                                        {showCourses && (
                                            <ol className="mt-3 grid grid-cols-1 gap-x-6 gap-y-1.5 rounded-xl border border-border bg-muted/50 p-4 text-xs text-muted-foreground sm:grid-cols-2">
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

                                {/* Tech stack */}
                                {exp.techStack && exp.techStack.length > 0 && (
                                    <div className="mt-5 flex flex-wrap gap-1.5">
                                        {exp.techStack.map((tech) => (
                                            <Badge key={tech} translate="no">
                                                {tech}
                                            </Badge>
                                        ))}
                                    </div>
                                )}

                                {/* Certificate & Expandable Photo/Video Gallery */}
                                {(exp.certificateUrl || (exp.images && exp.images.length > 0)) && (
                                    <div className="mt-5 flex flex-wrap items-center gap-4 border-t border-border/70 pt-4">
                                        {exp.certificateUrl && (
                                            <a
                                                href={exp.certificateUrl}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="inline-flex items-center gap-1.5 text-xs font-medium text-accent hover:underline"
                                            >
                                                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                                                <span>{exp.certificateLabel || "View Certificate"}</span>
                                            </a>
                                        )}

                                        {exp.images && exp.images.length > 0 && (
                                            <button
                                                type="button"
                                                onClick={() => toggleGallery(index)}
                                                aria-expanded={expandedGallery === index}
                                                className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground"
                                            >
                                                <Images className="h-3.5 w-3.5" aria-hidden="true" />
                                                <span>
                                                    {expandedGallery === index
                                                        ? `Hide Media (${exp.images.length})`
                                                        : `View Media (${exp.images.length})`}
                                                </span>
                                                {expandedGallery === index ? (
                                                    <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
                                                ) : (
                                                    <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
                                                )}
                                            </button>
                                        )}
                                    </div>
                                )}

                                {exp.images && exp.images.length > 0 && expandedGallery === index && (
                                    <div className="mt-4 overflow-hidden rounded-xl border border-border bg-muted/40 p-2">
                                        <Swiper
                                            modules={[Navigation, Pagination]}
                                            navigation
                                            pagination={{ clickable: true }}
                                            spaceBetween={12}
                                            slidesPerView={1}
                                        >
                                            {exp.images.map((img, imgIndex) => {
                                                const isVideo = /\.(mp4|webm|mov)$/i.test(img);
                                                return (
                                                    <SwiperSlide key={img}>
                                                        <div className="relative flex h-80 w-full items-center justify-center overflow-hidden rounded-lg bg-background">
                                                            {isVideo ? (
                                                                <video
                                                                    src={img}
                                                                    className="h-full w-full object-contain"
                                                                    controls
                                                                    loop
                                                                    muted
                                                                    playsInline
                                                                />
                                                            ) : (
                                                                <Image
                                                                    src={img}
                                                                    alt={`${exp.company} documentation ${imgIndex + 1}`}
                                                                    fill
                                                                    sizes="(max-width: 768px) 100vw, 800px"
                                                                    className="object-contain"
                                                                />
                                                            )}
                                                        </div>
                                                    </SwiperSlide>
                                                );
                                            })}
                                        </Swiper>
                                    </div>
                                )}
                            </Card>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
