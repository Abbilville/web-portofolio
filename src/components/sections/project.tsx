"use client";

import { useState } from "react";
import Image from "next/image";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { projects } from "@/data/projects";
import type { Project as ProjectItem } from "@/types/index";
import { ExternalLink, FileText, Image as ImageIcon, Users } from "lucide-react";
import { SiGithub } from "react-icons/si";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

type CategoryFilter = "all" | ProjectItem["category"];

const FILTER_OPTIONS: { value: CategoryFilter; label: string }[] = [
    { value: "all", label: "All" },
    { value: "ai", label: "AI & ML" },
    { value: "fullstack", label: "Full-Stack" },
    { value: "web", label: "Knowledge Graph" },
    { value: "design", label: "UX Design" }
];

function ProjectCard({ project }: { project: ProjectItem }) {
    const hasImages = Boolean(project.images && project.images.length > 0);
    const hasSlides = Boolean(project.slidesUrl);
    const [viewMode, setViewMode] = useState<"images" | "slides">(
        hasImages ? "images" : "slides"
    );
    const [slidesLoaded, setSlidesLoaded] = useState(false);

    const openSlidesUrl = project.slidesUrl
        ? project.slidesUrl.replace(/\/view\?embed.*/, "/view").replace("/embed", "/view")
        : undefined;

    return (
        <Card hover className="flex h-full flex-col justify-between p-5 sm:p-6">
            <div>
                {/* Media Preview Area */}
                {(hasImages || hasSlides) && (
                    <div className="mb-5">
                        <div className="mb-2.5 flex min-h-[28px] items-center gap-1.5">
                            {hasImages && (
                                <button
                                    type="button"
                                    onClick={() => setViewMode("images")}
                                    className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-medium transition-colors ${
                                        viewMode === "images"
                                            ? "bg-foreground text-background"
                                            : "bg-muted text-muted-foreground hover:text-foreground"
                                    }`}
                                >
                                    <ImageIcon className="h-3.5 w-3.5" aria-hidden="true" />
                                    <span>Photos</span>
                                </button>
                            )}
                            {hasSlides && (
                                <button
                                    type="button"
                                    onClick={() => {
                                        setViewMode("slides");
                                        setSlidesLoaded(true);
                                    }}
                                    className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-medium transition-colors ${
                                        viewMode === "slides"
                                            ? "bg-foreground text-background"
                                            : "bg-muted text-muted-foreground hover:text-foreground"
                                    }`}
                                >
                                    <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                                    <span>Slides</span>
                                </button>
                            )}
                        </div>

                        <div className="relative aspect-video overflow-hidden rounded-xl border border-border bg-muted/50">
                            {viewMode === "images" && project.images && project.images.length > 0 ? (
                                project.images.length > 1 ? (
                                    <Swiper
                                        modules={[Navigation, Pagination]}
                                        navigation
                                        pagination={{ clickable: true }}
                                        spaceBetween={8}
                                        slidesPerView={1}
                                        className="h-full w-full"
                                    >
                                        {project.images.map((img, i) => (
                                            <SwiperSlide key={img}>
                                                <div className="relative h-full w-full">
                                                    <Image
                                                        src={img}
                                                        alt={`${project.title} preview ${i + 1}`}
                                                        fill
                                                        sizes="(max-width: 768px) 100vw, 520px"
                                                        className="object-cover"
                                                    />
                                                </div>
                                            </SwiperSlide>
                                        ))}
                                    </Swiper>
                                ) : (
                                    <Image
                                        src={project.images[0]}
                                        alt={`${project.title} preview`}
                                        fill
                                        sizes="(max-width: 768px) 100vw, 520px"
                                        className="object-cover"
                                    />
                                )
                            ) : project.slidesUrl ? (
                                slidesLoaded ? (
                                    <iframe
                                        src={project.slidesUrl}
                                        title={`${project.title} slides`}
                                        allowFullScreen
                                        loading="lazy"
                                        className="absolute inset-0 h-full w-full border-0"
                                    />
                                ) : (
                                    <div className="flex h-full w-full flex-col items-center justify-center gap-3 p-6 text-center">
                                        <FileText
                                            className="h-7 w-7 text-muted-foreground"
                                            aria-hidden="true"
                                        />
                                        <p className="text-xs text-muted-foreground">
                                            Interactive presentation slides available
                                        </p>
                                        <button
                                            type="button"
                                            onClick={() => setSlidesLoaded(true)}
                                            className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-surface px-3 py-1.5 text-xs font-medium text-foreground transition-colors hover:border-border-strong hover:bg-surface-hover"
                                        >
                                            Load Slides Preview
                                        </button>
                                    </div>
                                )
                            ) : null}
                        </div>
                    </div>
                )}

                {/* Meta */}
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-muted-foreground">
                    {project.teamSize && (
                        <span className="inline-flex items-center gap-1.5">
                            <Users className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>{project.teamSize}</span>
                        </span>
                    )}
                    {project.period && (
                        <span className="font-mono tabular-nums">{project.period}</span>
                    )}
                </div>

                {/* Title & Description */}
                <h3 className="mt-2.5 text-lg font-semibold text-foreground">
                    {project.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {project.description}
                </p>
            </div>

            {/* Footer: Tags & Links */}
            <div className="mt-5 border-t border-border/70 pt-4">
                <div className="flex flex-wrap gap-1.5">
                    {project.tags.map((tag) => (
                        <Badge key={tag} translate="no">
                            {tag}
                        </Badge>
                    ))}
                </div>

                <div className="mt-4 flex flex-wrap items-center gap-4">
                    {project.githubUrl && (
                        <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 text-xs font-medium text-foreground transition-colors hover:text-accent"
                        >
                            <SiGithub className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Repository</span>
                        </a>
                    )}
                    {project.liveUrl && (
                        <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 text-xs font-medium text-accent hover:underline"
                        >
                            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Live / Files</span>
                        </a>
                    )}
                    {openSlidesUrl && (
                        <a
                            href={openSlidesUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground"
                        >
                            <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Open Slides</span>
                        </a>
                    )}
                </div>
            </div>
        </Card>
    );
}

export function Project() {
    const [activeFilter, setActiveFilter] = useState<CategoryFilter>("all");

    const filteredProjects =
        activeFilter === "all"
            ? projects
            : projects.filter((project) => project.category === activeFilter);

    return (
        <section id="projects" className="border-t border-border/60 py-20 sm:py-24">
            <div className="mx-auto max-w-6xl px-6 lg:px-8">
                <div className="mb-10 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
                    <div className="max-w-2xl">
                        <h2 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
                            Projects
                        </h2>
                        <p className="mt-3 text-base text-muted-foreground">
                            Selected engineering projects across AI, search, full-stack systems, and UX design.
                        </p>
                    </div>

                    {/* Clean minimal category filter */}
                    <div className="flex flex-wrap gap-1.5">
                        {FILTER_OPTIONS.map((option) => {
                            const isActive = activeFilter === option.value;
                            return (
                                <button
                                    key={option.value}
                                    type="button"
                                    onClick={() => setActiveFilter(option.value)}
                                    className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                                        isActive
                                            ? "bg-foreground text-background"
                                            : "border border-border bg-surface text-muted-foreground hover:border-border-strong hover:text-foreground"
                                    }`}
                                >
                                    {option.label}
                                </button>
                            );
                        })}
                    </div>
                </div>

                <div className="grid gap-6 md:grid-cols-2">
                    {filteredProjects.map((project) => (
                        <ProjectCard key={project.slug} project={project} />
                    ))}
                </div>
            </div>
        </section>
    );
}
