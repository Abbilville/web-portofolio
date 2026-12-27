"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, Download, Mail } from "lucide-react";
import { SiGithub, SiLinkedin, SiMedium } from "react-icons/si";
import { Button } from "@/components/ui/button";
import { personalInfo } from "@/data/personal";

const quickSocials = [
    { name: "GitHub", url: "https://github.com/Abbilville", icon: SiGithub },
    { name: "LinkedIn", url: "https://linkedin.com/in/abbilville", icon: SiLinkedin },
    { name: "Medium", url: "https://medium.com/@Abbilville", icon: SiMedium }
];

export function Hero() {
    const itemMotion = (delay: number) => ({
        initial: { opacity: 0, y: 14 },
        animate: { opacity: 1, y: 0 },
        transition: { type: "spring" as const, bounce: 0, duration: 0.5, delay }
    });

    return (
        <section id="home" className="relative flex min-h-[90vh] items-center pt-24 pb-16">
            <div className="mx-auto w-full max-w-6xl px-6 lg:px-8">
                <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
                    {/* Left Column */}
                    <div className="lg:col-span-7">
                        <motion.div {...itemMotion(0.03)}>
                            <div className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-border bg-surface/90 px-3.5 py-1.5 text-xs font-medium text-muted-foreground backdrop-blur-sm">
                                <span className="relative flex h-2 w-2" aria-hidden="true">
                                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60" />
                                    <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
                                </span>
                                <span className="text-foreground">Developer Intern @ Telkom Indonesia</span>
                                <span aria-hidden="true">·</span>
                                <span>{personalInfo.location}</span>
                            </div>
                        </motion.div>

                        <motion.h1
                            {...itemMotion(0.08)}
                            className="text-4xl font-semibold tracking-tight text-foreground sm:text-5xl lg:text-[3.65rem] lg:leading-[1.06]"
                        >
                            <span className="text-accent">Abbil</span>haidar Farras Zulfikar
                        </motion.h1>

                        <motion.p
                            {...itemMotion(0.13)}
                            className="mt-4 flex flex-wrap items-center gap-2 text-lg font-medium text-foreground/90 sm:text-xl"
                        >
                            <span className="text-accent">{personalInfo.role}</span>
                            <span className="text-muted-foreground" aria-hidden="true">
                                —
                            </span>
                            <span className="text-muted-foreground font-normal">
                                {personalInfo.tagline}
                            </span>
                        </motion.p>

                        <motion.p
                            {...itemMotion(0.18)}
                            className="mt-4 max-w-xl text-base leading-relaxed text-muted-foreground"
                        >
                            {personalInfo.summary}
                        </motion.p>

                        <motion.div
                            {...itemMotion(0.23)}
                            className="mt-8 flex flex-wrap items-center gap-3"
                        >
                            <a href="#projects">
                                <Button size="lg" variant="primary" className="group gap-2">
                                    <span>Explore Projects</span>
                                    <ArrowRight
                                        className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5"
                                        aria-hidden="true"
                                    />
                                </Button>
                            </a>
                            <a
                                href={personalInfo.resumeUrl}
                                download="CV_Abbilhaidar_Farras_Zulfikar.pdf"
                            >
                                <Button size="lg" variant="outline" className="gap-2">
                                    <Download className="h-4 w-4" aria-hidden="true" />
                                    <span>Resume PDF</span>
                                </Button>
                            </a>
                            <a href="#contact">
                                <Button size="lg" variant="ghost" className="gap-2">
                                    <Mail className="h-4 w-4" aria-hidden="true" />
                                    <span>Contact</span>
                                </Button>
                            </a>
                        </motion.div>

                        <motion.div
                            {...itemMotion(0.28)}
                            className="mt-7 flex items-center gap-2.5"
                        >
                            {quickSocials.map((social) => {
                                const Icon = social.icon;
                                return (
                                    <a
                                        key={social.name}
                                        href={social.url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        aria-label={social.name}
                                        className="inline-flex h-9 items-center gap-2 rounded-xl border border-border bg-surface px-3 text-xs font-medium text-muted-foreground transition-colors hover:border-border-strong hover:bg-surface-hover hover:text-foreground"
                                    >
                                        <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                                        <span>{social.name}</span>
                                    </a>
                                );
                            })}
                        </motion.div>
                    </div>

                    {/* Right Column: Portrait with Subtle Sky Rim & Floating Credential Badge */}
                    <motion.div {...itemMotion(0.16)} className="lg:col-span-5">
                        <div className="relative mx-auto w-full max-w-sm lg:ml-auto lg:mr-0">
                            {/* Restrained ambient sky glow behind portrait */}
                            <div
                                aria-hidden="true"
                                className="pointer-events-none absolute -inset-3 rounded-[2rem] opacity-60 blur-2xl"
                                style={{
                                    background:
                                        "radial-gradient(circle at 50% 40%, var(--spotlight-color), transparent 72%)"
                                }}
                            />

                            <motion.div
                                whileHover={{ y: -4 }}
                                transition={{ type: "spring", bounce: 0, duration: 0.35 }}
                                className="relative rounded-3xl border border-border bg-surface p-2.5 shadow-lg"
                            >
                                <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl bg-white">
                                    <Image
                                        src="/images/profile/profile.jpg"
                                        alt={personalInfo.name}
                                        fill
                                        sizes="(max-width: 1024px) 360px, 384px"
                                        className="object-cover object-top"
                                        priority
                                    />
                                </div>
                            </motion.div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
