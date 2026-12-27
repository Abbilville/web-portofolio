"use client";

import { useState, useEffect } from "react";
import { Download, Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import { navItems, personalInfo } from "@/data/personal";

export function Header() {
    const [scrolled, setScrolled] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [activeSection, setActiveSection] = useState("#home");

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 24);

            const sections = navItems.map((item) => item.href.replace("#", ""));
            let current = "home";
            for (const section of sections) {
                const element = document.getElementById(section);
                if (!element) continue;
                const rect = element.getBoundingClientRect();
                if (rect.top <= 140) {
                    current = section;
                }
            }
            setActiveSection(`#${current}`);
        };

        handleScroll();
        window.addEventListener("scroll", handleScroll, { passive: true });
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <header
            className={cn(
                "fixed top-0 right-0 left-0 z-50 transition-colors duration-200",
                scrolled
                    ? "border-b border-border/80 bg-background/80 backdrop-blur-md"
                    : "border-b border-transparent bg-transparent"
            )}
        >
            <a
                href="#main-content"
                className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-4 focus:z-[70] focus:rounded-lg focus:border focus:border-border focus:bg-surface focus:px-3 focus:py-2 focus:text-xs focus:font-medium"
            >
                Skip to content
            </a>

            <nav
                aria-label="Primary"
                className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6 lg:px-8"
            >
                <a
                    href="#home"
                    className="text-sm font-semibold tracking-tight text-foreground transition-opacity hover:opacity-80"
                    translate="no"
                >
                    Abbilhaidar FZ
                </a>

                {/* Desktop Navigation */}
                <div className="hidden items-center gap-6 md:flex">
                    {navItems.map((item) => {
                        const isActive = activeSection === item.href;
                        return (
                            <a
                                key={item.href}
                                href={item.href}
                                aria-current={isActive ? "page" : undefined}
                                className={cn(
                                    "text-sm transition-colors",
                                    isActive
                                        ? "font-medium text-foreground"
                                        : "text-muted-foreground hover:text-foreground"
                                )}
                            >
                                {item.label}
                            </a>
                        );
                    })}

                    <div className="h-4 w-px bg-border" aria-hidden="true" />

                    <a
                        href={personalInfo.resumeUrl}
                        download="CV_Abbilhaidar_Farras_Zulfikar.pdf"
                        className="inline-flex h-9 items-center gap-1.5 rounded-xl bg-foreground px-3.5 text-xs font-medium text-background transition-opacity hover:opacity-90"
                    >
                        <Download className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Resume</span>
                    </a>

                    <ThemeToggle />
                </div>

                {/* Mobile Menu Actions */}
                <div className="flex items-center gap-2 md:hidden">
                    <ThemeToggle />
                    <button
                        type="button"
                        onClick={() => setMobileMenuOpen((prev) => !prev)}
                        aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
                        aria-expanded={mobileMenuOpen}
                        className="flex h-9 w-9 items-center justify-center rounded-xl border border-border bg-surface text-foreground"
                    >
                        {mobileMenuOpen ? (
                            <X className="h-4 w-4" aria-hidden="true" />
                        ) : (
                            <Menu className="h-4 w-4" aria-hidden="true" />
                        )}
                    </button>
                </div>
            </nav>

            {/* Mobile Dropdown */}
            {mobileMenuOpen && (
                <div className="border-t border-border bg-background/95 px-6 py-4 backdrop-blur-md md:hidden">
                    <div className="flex flex-col gap-1">
                        {navItems.map((item) => {
                            const isActive = activeSection === item.href;
                            return (
                                <a
                                    key={item.href}
                                    href={item.href}
                                    onClick={() => setMobileMenuOpen(false)}
                                    className={cn(
                                        "rounded-lg px-3 py-2 text-sm transition-colors",
                                        isActive
                                            ? "bg-muted font-medium text-foreground"
                                            : "text-muted-foreground hover:bg-muted/60 hover:text-foreground"
                                    )}
                                >
                                    {item.label}
                                </a>
                            );
                        })}
                        <a
                            href={personalInfo.resumeUrl}
                            download="CV_Abbilhaidar_Farras_Zulfikar.pdf"
                            onClick={() => setMobileMenuOpen(false)}
                            className="mt-2 inline-flex h-10 items-center justify-center gap-2 rounded-xl bg-foreground px-4 text-sm font-medium text-background"
                        >
                            <Download className="h-4 w-4" aria-hidden="true" />
                            <span>Download Resume</span>
                        </a>
                    </div>
                </div>
            )}
        </header>
    );
}
