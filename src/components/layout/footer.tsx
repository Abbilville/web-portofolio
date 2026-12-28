import { SiGithub, SiLinkedin, SiInstagram, SiMedium, SiGmail } from "react-icons/si";
import { personalInfo, socialLinks } from "@/data/personal";

const iconMap = {
    Github: SiGithub,
    Linkedin: SiLinkedin,
    Mail: SiGmail,
    Medium: SiMedium,
    Instagram: SiInstagram
} as const;

export function Footer() {
    return (
        <footer className="border-t border-border bg-background">
            <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-6 py-10 sm:flex-row lg:px-8">
                <div className="text-center sm:text-left">
                    <p className="text-sm font-semibold text-foreground" translate="no">
                        {personalInfo.name}
                    </p>
                    <p className="mt-1 text-xs text-muted-foreground">
                        {personalInfo.role} · {personalInfo.location}
                    </p>
                </div>

                <div className="flex items-center gap-2">
                    {socialLinks.map((social) => {
                        const Icon = iconMap[social.icon];
                        return (
                            <a
                                key={social.name}
                                href={social.url}
                                target={social.icon === "Mail" ? undefined : "_blank"}
                                rel={social.icon === "Mail" ? undefined : "noopener noreferrer"}
                                aria-label={social.name}
                                className="flex h-9 w-9 items-center justify-center rounded-xl border border-border bg-surface text-muted-foreground transition-colors hover:border-border-strong hover:bg-surface-hover hover:text-foreground"
                            >
                                <Icon className="h-4 w-4" aria-hidden="true" />
                            </a>
                        );
                    })}
                </div>
            </div>

            <div className="border-t border-border/60 py-5 text-center">
                <p className="text-xs text-muted-foreground tabular-nums">
                    © 2026 {personalInfo.name}
                </p>
            </div>
        </footer>
    );
}
