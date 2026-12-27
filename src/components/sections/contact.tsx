"use client";

import { useState } from "react";
import { personalInfo } from "@/data/personal";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowUpRight, Check, Copy, Download, Mail } from "lucide-react";
import { SiLinkedin, SiInstagram, SiGithub, SiWhatsapp, SiMedium } from "react-icons/si";

const channels = [
    {
        name: "GitHub",
        handle: "github.com/Abbilville",
        url: "https://github.com/Abbilville",
        icon: SiGithub
    },
    {
        name: "LinkedIn",
        handle: "linkedin.com/in/abbilville",
        url: "https://linkedin.com/in/abbilville",
        icon: SiLinkedin
    },
    {
        name: "Medium",
        handle: "medium.com/@Abbilville",
        url: "https://medium.com/@Abbilville",
        icon: SiMedium
    },
    {
        name: "WhatsApp",
        handle: personalInfo.phone,
        url: `https://wa.me/${personalInfo.phone.replace(/\D/g, "")}`,
        icon: SiWhatsapp
    },
    {
        name: "Instagram",
        handle: "@abbilville",
        url: "https://instagram.com/abbilville",
        icon: SiInstagram
    }
];

export function Contact() {
    const [copied, setCopied] = useState(false);

    const handleCopyEmail = async () => {
        try {
            await navigator.clipboard.writeText(personalInfo.email);
            setCopied(true);
            window.setTimeout(() => setCopied(false), 2200);
        } catch {
            window.location.href = `mailto:${personalInfo.email}`;
        }
    };

    return (
        <section id="contact" className="border-t border-border/60 py-20 sm:py-24">
            <div className="mx-auto max-w-6xl px-6 lg:px-8">
                <div className="grid gap-8 lg:grid-cols-12">
                    {/* Left Column: Direct Email & Resume */}
                    <div className="lg:col-span-6">
                        <h2 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
                            Get in Touch
                        </h2>
                        <p className="mt-4 max-w-md text-base leading-relaxed text-muted-foreground">
                            Open to Software Engineering, Backend, Full-Stack, and AI Engineering roles or technical collaborations. Feel free to reach out directly by email.
                        </p>

                        <div className="mt-7 flex flex-wrap items-center gap-3">
                            <Button
                                type="button"
                                variant="primary"
                                size="lg"
                                onClick={handleCopyEmail}
                                className="gap-2 font-mono text-xs"
                            >
                                {copied ? (
                                    <Check className="h-4 w-4" aria-hidden="true" />
                                ) : (
                                    <Copy className="h-4 w-4" aria-hidden="true" />
                                )}
                                <span>{copied ? "Email Copied" : personalInfo.email}</span>
                            </Button>

                            <a href={`mailto:${personalInfo.email}`}>
                                <Button type="button" variant="outline" size="lg" className="gap-2">
                                    <Mail className="h-4 w-4" aria-hidden="true" />
                                    <span>Send Email</span>
                                </Button>
                            </a>

                            <a
                                href={personalInfo.resumeUrl}
                                download="CV_Abbilhaidar_Farras_Zulfikar.pdf"
                            >
                                <Button type="button" variant="ghost" size="lg" className="gap-2">
                                    <Download className="h-4 w-4" aria-hidden="true" />
                                    <span>Resume PDF</span>
                                </Button>
                            </a>
                        </div>

                        <span className="sr-only" aria-live="polite">
                            {copied ? "Email copied to clipboard." : ""}
                        </span>
                    </div>

                    {/* Right Column: Clean Links & Technical Writing */}
                    <div className="lg:col-span-6">
                        <Card className="divide-y divide-border p-2 sm:p-3">
                            {channels.map((channel) => {
                                const Icon = channel.icon;
                                return (
                                    <a
                                        key={channel.name}
                                        href={channel.url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="group flex items-center justify-between gap-4 rounded-xl px-4 py-3.5 transition-colors hover:bg-muted/60"
                                    >
                                        <div className="flex items-center gap-3">
                                            <Icon
                                                className="h-4 w-4 text-muted-foreground transition-colors group-hover:text-foreground"
                                                aria-hidden="true"
                                            />
                                            <span className="text-sm font-medium text-foreground">
                                                {channel.name}
                                            </span>
                                        </div>

                                        <div className="flex items-center gap-2 text-xs text-muted-foreground">
                                            <span className="font-mono transition-colors group-hover:text-foreground">
                                                {channel.handle}
                                            </span>
                                            <ArrowUpRight
                                                className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-foreground"
                                                aria-hidden="true"
                                            />
                                        </div>
                                    </a>
                                );
                            })}
                        </Card>
                    </div>
                </div>
            </div>
        </section>
    );
}
