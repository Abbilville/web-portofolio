"use client";

import { ArrowRight, Download, Mail, MapPin } from "lucide-react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { personalInfo } from "@/data/personal";

export function Hero() {
    return (
        <section id="home" className="relative flex min-h-[88vh] items-center pt-24 pb-16">
            <div className="mx-auto w-full max-w-6xl px-6 lg:px-8">
                <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
                    {/* Left Column: Clean Intro */}
                    <div className="lg:col-span-7">
                        <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3 py-1 text-xs font-medium text-muted-foreground">
                            <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
                            <span>{personalInfo.role}</span>
                            <span aria-hidden="true">·</span>
                            <span className="inline-flex items-center gap-1">
                                <MapPin className="h-3 w-3" aria-hidden="true" />
                                {personalInfo.location}
                            </span>
                        </div>

                        <h1 className="text-4xl font-semibold tracking-tight text-foreground sm:text-5xl lg:text-[3.5rem] lg:leading-[1.08]">
                            {personalInfo.name}
                        </h1>

                        <p className="mt-5 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
                            {personalInfo.summary}
                        </p>

                        <div className="mt-8 flex flex-wrap items-center gap-3">
                            <a href="#projects">
                                <Button size="lg" variant="primary" className="group gap-2">
                                    <span>View Projects</span>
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
                                    <span>Resume</span>
                                </Button>
                            </a>
                            <a href="#contact">
                                <Button size="lg" variant="ghost" className="gap-2">
                                    <Mail className="h-4 w-4" aria-hidden="true" />
                                    <span>Contact</span>
                                </Button>
                            </a>
                        </div>
                    </div>

                    {/* Right Column: Clean Rounded Portrait */}
                    <div className="lg:col-span-5">
                        <div className="mx-auto w-full max-w-sm rounded-3xl border border-border bg-surface p-2.5 shadow-sm lg:ml-auto lg:mr-0">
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
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
