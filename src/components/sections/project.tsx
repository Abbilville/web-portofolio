"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
    ChevronLeft,
    ChevronRight,
    ExternalLink,
    FileText,
    Image as ImageIcon,
    Maximize2,
    Users
} from "lucide-react";
import { SiGithub } from "react-icons/si";
import { projects } from "@/data/projects";
import type { Project as ProjectItem } from "@/types/index";
import { SpotlightCard } from "@/components/ui/spotlight-card";
import { Badge } from "@/components/ui/badge";
import { Reveal } from "@/components/ui/reveal";
import { LightboxModal } from "@/components/ui/lightbox-modal";

type CategoryFilter = "all" | ProjectItem["category"];

const FILTER_OPTIONS: { value: CategoryFilter; label: string }[] = [
    { value: "all", label: "All" },
    { value: "systems", label: "Systems & Tools" },
    { value: "fullstack", label: "Full-Stack" },
    { value: "ai", label: "AI & ML" },
    { value: "web", label: "Knowledge Graph" },
    { value: "design", label: "UX Design" }
];

function ShowcaseVisual({
    project,
    onExpandImages
}: {
    project: ProjectItem;
    onExpandImages: (images: string[], startIndex: number) => void;
}) {
    const hasImages = Boolean(project.images && project.images.length > 0);
    const hasSlides = Boolean(project.slidesUrl);

    // Default to Slides whenever slidesUrl exists; otherwise Photos
    const [mode, setMode] = useState<"slides" | "photos">(hasSlides ? "slides" : "photos");
    const [photoIndex, setPhotoIndex] = useState(0);

    const images = project.images ?? [];
    const currentPhoto = images[photoIndex] ?? images[0];

    return (
        <div className="flex flex-col gap-3">
            {/* Mode Bar */}
            <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-1.5">
                    {hasSlides && (
                        <button
                            type="button"
                            onClick={() => setMode("slides")}
                            className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-medium transition-colors ${
                                mode === "slides"
                                    ? "bg-foreground text-background"
                                    : "border border-border bg-background/70 text-muted-foreground hover:text-foreground"
                            }`}
                        >
                            <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Slides</span>
                        </button>
                    )}
                    {hasImages && (
                        <button
                            type="button"
                            onClick={() => setMode("photos")}
                            className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-medium transition-colors ${
                                mode === "photos"
                                    ? "bg-foreground text-background"
                                    : "border border-border bg-background/70 text-muted-foreground hover:text-foreground"
                            }`}
                        >
                            <ImageIcon className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Photos{images.length > 1 ? ` (${images.length})` : ""}</span>
                        </button>
                    )}
                </div>

                {mode === "photos" && currentPhoto && (
                    <button
                        type="button"
                        onClick={() => onExpandImages(images, photoIndex)}
                        aria-label="Expand project photo"
                        className="inline-flex items-center gap-1 rounded-lg border border-border bg-background/70 px-2.5 py-1 text-xs text-muted-foreground transition-colors hover:border-border-strong hover:text-foreground"
                    >
                        <Maximize2 className="h-3 w-3" aria-hidden="true" />
                        <span>Expand</span>
                    </button>
                )}
            </div>

            {/* Wide 16:9 Stage */}
            <div className="relative aspect-video w-full overflow-hidden rounded-xl border border-border bg-muted/40">
                {mode === "slides" && project.slidesUrl ? (
                    <iframe
                        src={project.slidesUrl}
                        title={`${project.title} interactive slides`}
                        allowFullScreen
                        loading="lazy"
                        className="absolute inset-0 h-full w-full border-0"
                    />
                ) : currentPhoto ? (
                    <>
                        <Image
                            key={currentPhoto}
                            src={currentPhoto}
                            alt={`${project.title} preview ${photoIndex + 1}`}
                            fill
                            priority
                            unoptimized
                            sizes="(max-width: 1024px) 100vw, 640px"
                            className="cursor-zoom-in object-cover transition-transform duration-300 hover:scale-[1.02]"
                            onClick={() => onExpandImages(images, photoIndex)}
                        />

                        {images.length > 1 && (
                            <>
                                <button
                                    type="button"
                                    onClick={() =>
                                        setPhotoIndex((p) => (p === 0 ? images.length - 1 : p - 1))
                                    }
                                    aria-label="Previous photo"
                                    className="absolute left-2.5 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full border border-border bg-background/85 text-foreground backdrop-blur-sm transition-transform hover:scale-105"
                                >
                                    <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                                </button>
                                <button
                                    type="button"
                                    onClick={() =>
                                        setPhotoIndex((p) => (p === images.length - 1 ? 0 : p + 1))
                                    }
                                    aria-label="Next photo"
                                    className="absolute right-2.5 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full border border-border bg-background/85 text-foreground backdrop-blur-sm transition-transform hover:scale-105"
                                >
                                    <ChevronRight className="h-4 w-4" aria-hidden="true" />
                                </button>

                                <div className="absolute right-3 bottom-2.5 rounded-full bg-background/80 px-2.5 py-0.5 font-mono text-[11px] text-foreground backdrop-blur-sm tabular-nums">
                                    {photoIndex + 1} / {images.length}
                                </div>
                            </>
                        )}
                    </>
                ) : null}
            </div>
        </div>
    );
}

export function Project() {
    const [activeFilter, setActiveFilter] = useState<CategoryFilter>("all");
    const [activeIndex, setActiveIndex] = useState(0);
    const [direction, setDirection] = useState(1);
    const [lightbox, setLightbox] = useState<{
        title: string;
        images: string[];
        index: number;
    } | null>(null);

    const filteredProjects =
        activeFilter === "all"
            ? projects
            : projects.filter((project) => project.category === activeFilter);

    const safeIndex = activeIndex < filteredProjects.length ? activeIndex : 0;
    const activeProject = filteredProjects[safeIndex] ?? filteredProjects[0];

    const goToSlide = (nextIndex: number) => {
        if (filteredProjects.length <= 1) return;
        const normalized =
            ((nextIndex % filteredProjects.length) + filteredProjects.length) %
            filteredProjects.length;
        setDirection(nextIndex >= safeIndex ? 1 : -1);
        setActiveIndex(normalized);
    };

    const handleFilterChange = (category: CategoryFilter) => {
        setActiveFilter(category);
        setActiveIndex(0);
        setDirection(1);
    };

    const openSlidesUrl = activeProject?.slidesUrl
        ? activeProject.slidesUrl.replace(/\/view\?embed.*/, "/view").replace("/embed", "/view")
        : undefined;

    return (
        <section id="projects" className="border-t border-border/60 py-20 sm:py-24">
            <div className="mx-auto max-w-6xl px-6 lg:px-8">
                {/* Header & Animated Filter Tabs */}
                <Reveal>
                    <div className="mb-10 flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
                        <div className="max-w-xl">
                            <h2 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
                                Featured Projects
                            </h2>
                            <p className="mt-2.5 text-base text-muted-foreground">
                                Developer tooling, full-stack platforms, AI research, and UX design work.
                            </p>
                        </div>

                        <div className="flex flex-wrap items-center gap-1.5 lg:shrink-0">
                            {FILTER_OPTIONS.map((option) => {
                                const isActive = activeFilter === option.value;
                                return (
                                    <button
                                        key={option.value}
                                        type="button"
                                        onClick={() => handleFilterChange(option.value)}
                                        className={`relative rounded-xl px-3 py-1.5 text-xs font-medium whitespace-nowrap transition-colors ${
                                            isActive
                                                ? "text-background"
                                                : "border border-border bg-surface text-muted-foreground hover:border-border-strong hover:text-foreground"
                                        }`}
                                    >
                                        {isActive && (
                                            <motion.span
                                                layoutId="projectFilterPill"
                                                transition={{ type: "spring", bounce: 0.15, duration: 0.35 }}
                                                className="absolute inset-0 -z-10 rounded-xl bg-foreground"
                                            />
                                        )}
                                        {option.label}
                                    </button>
                                );
                            })}
                        </div>
                    </div>
                </Reveal>

                {/* Wide Split Showcase Carousel Stage */}
                {activeProject && (
                    <Reveal delay={0.05}>
                        <SpotlightCard hover={false} className="p-5 sm:p-7">
                            <div className="overflow-hidden">
                                <AnimatePresence mode="wait" initial={false}>
                                    <motion.div
                                        key={activeProject.slug}
                                        initial={{ opacity: 0, x: direction > 0 ? 28 : -28 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        exit={{ opacity: 0, x: direction > 0 ? -28 : 28 }}
                                        transition={{ type: "spring", bounce: 0, duration: 0.32 }}
                                        className="grid items-center gap-7 px-0.5 lg:grid-cols-12 lg:gap-8"
                                    >
                                        {/* Left Visual Stage (7 cols) */}
                                        <div className="lg:col-span-7">
                                            <ShowcaseVisual
                                                key={activeProject.slug}
                                                project={activeProject}
                                                onExpandImages={(imgs, idx) =>
                                                    setLightbox({
                                                        title: activeProject.title,
                                                        images: imgs,
                                                        index: idx
                                                    })
                                                }
                                            />
                                        </div>

                                        {/* Right Details Panel (5 cols) */}
                                        <div className="flex h-full flex-col justify-between lg:col-span-5">
                                            <div>
                                                <div className="flex items-center justify-between gap-2 text-xs text-muted-foreground">
                                                    <span className="inline-flex items-center gap-1.5 font-mono text-accent tabular-nums">
                                                        {String(safeIndex + 1).padStart(2, "0")} /{" "}
                                                        {String(filteredProjects.length).padStart(2, "0")}
                                                    </span>
                                                    {activeProject.period && (
                                                        <span className="font-mono tabular-nums">
                                                            {activeProject.period}
                                                        </span>
                                                    )}
                                                </div>

                                                <h3 className="mt-3 text-xl font-semibold tracking-tight text-foreground sm:text-2xl">
                                                    {activeProject.title}
                                                </h3>

                                                {activeProject.teamSize && (
                                                    <p className="mt-1.5 inline-flex items-center gap-1.5 text-xs text-muted-foreground">
                                                        <Users className="h-3.5 w-3.5" aria-hidden="true" />
                                                        <span>{activeProject.teamSize}</span>
                                                    </p>
                                                )}

                                                <p className="mt-4 text-sm leading-relaxed text-muted-foreground sm:text-[0.9375rem]">
                                                    {activeProject.description}
                                                </p>

                                                <div className="mt-5 flex flex-wrap gap-1.5">
                                                    {activeProject.tags.map((tag) => (
                                                        <Badge key={tag} translate="no">
                                                            {tag}
                                                        </Badge>
                                                    ))}
                                                </div>
                                            </div>

                                            {/* Actions & Prev/Next Controls */}
                                            <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-border/70 pt-5">
                                                <div className="flex flex-wrap items-center gap-3">
                                                    {activeProject.githubUrl && (
                                                        <a
                                                            href={activeProject.githubUrl}
                                                            target="_blank"
                                                            rel="noopener noreferrer"
                                                            className="inline-flex items-center gap-1.5 rounded-xl bg-foreground px-3.5 py-2 text-xs font-medium text-background transition-opacity hover:opacity-90"
                                                        >
                                                            <SiGithub className="h-3.5 w-3.5" aria-hidden="true" />
                                                            <span>Repository</span>
                                                        </a>
                                                    )}
                                                    {activeProject.liveUrl && (
                                                        <a
                                                            href={activeProject.liveUrl}
                                                            target="_blank"
                                                            rel="noopener noreferrer"
                                                            className="inline-flex items-center gap-1.5 rounded-xl border border-border bg-background px-3.5 py-2 text-xs font-medium text-foreground transition-colors hover:border-accent hover:text-accent"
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
                                                            <span>Slides</span>
                                                        </a>
                                                    )}
                                                </div>

                                                {filteredProjects.length > 1 && (
                                                    <div className="flex items-center gap-2">
                                                        <button
                                                            type="button"
                                                            onClick={() => goToSlide(safeIndex - 1)}
                                                            aria-label="Previous project"
                                                            className="flex h-9 w-9 items-center justify-center rounded-xl border border-border bg-background text-foreground transition-colors hover:border-border-strong hover:bg-surface-hover active:scale-95"
                                                        >
                                                            <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                                                        </button>
                                                        <button
                                                            type="button"
                                                            onClick={() => goToSlide(safeIndex + 1)}
                                                            aria-label="Next project"
                                                            className="flex h-9 w-9 items-center justify-center rounded-xl border border-border bg-background text-foreground transition-colors hover:border-border-strong hover:bg-surface-hover active:scale-95"
                                                        >
                                                            <ChevronRight className="h-4 w-4" aria-hidden="true" />
                                                        </button>
                                                    </div>
                                                )}
                                            </div>
                                        </div>
                                    </motion.div>
                                </AnimatePresence>
                            </div>
                        </SpotlightCard>
                    </Reveal>
                )}

                {/* Clickable Thumbnail Filmstrip Below (prefers slideThumbnail when slides exist) */}
                {filteredProjects.length > 1 && (
                    <div className="mt-4 grid grid-cols-3 gap-2 sm:grid-cols-5 lg:grid-cols-9">
                        {filteredProjects.map((project, idx) => {
                            const isActive = idx === safeIndex;
                            const thumb = project.slideThumbnail || project.images?.[0];
                            return (
                                <button
                                    key={project.slug}
                                    type="button"
                                    onClick={() => goToSlide(idx)}
                                    aria-current={isActive ? "true" : undefined}
                                    className={`group/film relative flex flex-col overflow-hidden rounded-xl border p-1.5 text-left transition-all duration-200 ${
                                        isActive
                                            ? "border-accent bg-surface shadow-sm"
                                            : "border-border bg-surface/60 opacity-75 hover:border-border-strong hover:opacity-100"
                                    }`}
                                >
                                    <div className="relative aspect-video w-full overflow-hidden rounded-lg bg-muted">
                                        {thumb ? (
                                            <Image
                                                src={thumb}
                                                alt={project.title}
                                                fill
                                                unoptimized
                                                sizes="140px"
                                                className="object-cover transition-transform duration-300 group-hover/film:scale-105"
                                            />
                                        ) : (
                                            <div className="bg-dot-grid flex h-full w-full items-center justify-center text-muted-foreground">
                                                <FileText className="h-4 w-4 text-accent/80" aria-hidden="true" />
                                            </div>
                                        )}
                                    </div>
                                    <p
                                        className={`mt-1.5 truncate text-[11px] font-medium ${
                                            isActive ? "text-foreground" : "text-muted-foreground"
                                        }`}
                                    >
                                        {project.title}
                                    </p>
                                    {isActive && (
                                        <span
                                            aria-hidden="true"
                                            className="absolute right-1.5 bottom-0 left-1.5 h-[2px] rounded-full bg-accent"
                                        />
                                    )}
                                </button>
                            );
                        })}
                    </div>
                )}
            </div>

            <LightboxModal
                open={Boolean(lightbox)}
                title={lightbox?.title ?? ""}
                items={
                    lightbox?.images.map((src, i) => ({
                        src,
                        alt: `${lightbox.title} photo ${i + 1}`
                    })) ?? []
                }
                initialIndex={lightbox?.index ?? 0}
                onClose={() => setLightbox(null)}
            />
        </section>
    );
}
