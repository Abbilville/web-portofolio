import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { SpotlightBackground } from "@/components/ui/spotlight-background";
import { personalInfo } from "@/data/personal";

const geistSans = Geist({
    variable: "--font-geist-sans",
    subsets: ["latin"],
    display: "swap"
});

const geistMono = Geist_Mono({
    variable: "--font-geist-mono",
    subsets: ["latin"],
    display: "swap"
});

export const metadata: Metadata = {
    title: `${personalInfo.name} — ${personalInfo.role}`,
    description: personalInfo.summary,
    authors: [{ name: personalInfo.name }],
    creator: personalInfo.name,
    keywords: [
        "Software Engineer",
        "AI Engineer",
        "Backend Engineer",
        "Go",
        "C++",
        "Java",
        "Spring Boot",
        "Python",
        "PyTorch",
        "PostgreSQL",
        "Apache Kafka",
        "AWS Bedrock",
        "Model Context Protocol",
        "Universitas Indonesia"
    ],
    openGraph: {
        type: "website",
        locale: "en_US",
        title: `${personalInfo.name} — ${personalInfo.role}`,
        description: personalInfo.tagline,
        siteName: personalInfo.name
    },
    twitter: {
        card: "summary_large_image",
        title: `${personalInfo.name} — ${personalInfo.role}`,
        description: personalInfo.tagline
    }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
    return (
        <html lang="en" suppressHydrationWarning>
            <body className={`${geistSans.variable} ${geistMono.variable} font-sans antialiased`}>
                <ThemeProvider attribute="class" defaultTheme="dark" enableSystem disableTransitionOnChange>
                    <SpotlightBackground />
                    <div className="relative flex min-h-screen flex-col">
                        <Header />
                        <main id="main-content" className="flex-1">
                            {children}
                        </main>
                        <Footer />
                    </div>
                </ThemeProvider>
            </body>
        </html>
    );
}
