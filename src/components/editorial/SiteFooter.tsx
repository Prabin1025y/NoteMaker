import type { CSSProperties } from "react";
import Link from "next/link";
import { ArrowUp } from "lucide-react";
import { LEGAL_DETAILS } from "@/lib/legal";
import { Logo } from "./Logo";

const footerGroups = [
    {
        title: "Explore",
        links: [
            { label: "The desk", href: "/#desk" },
            { label: "Features", href: "/features" },
            { label: "Study guides", href: "/guides" },
            { label: "FAQ", href: "/faq" },
        ],
    },
    {
        title: "Company & legal",
        links: [
            { label: "About", href: "/about" },
            { label: "Contact", href: "/contact" },
            { label: "Privacy", href: "/privacy" },
            { label: "Terms", href: "/terms" },
            { label: "Cookies", href: "/cookies" },
        ],
    },
];

const footerTheme = {
    "--bg": "#211e19",
    "--surface": "#28241e",
    "--surface-2": "#2c2822",
    "--surface-3": "#353029",
    "--ink": "#f3ecdf",
    "--ink-soft": "#ded4c4",
    "--muted": "#a79d8e",
    "--line": "rgba(243, 236, 223, 0.16)",
    "--line-strong": "rgba(243, 236, 223, 0.3)",
    "--primary": "#f37a59",
    "--primary-hover": "#ff9173",
    "--on-primary": "#28140d",
    "--accent": "#c8df55",
    "--accent-ink": "#28300d",
    "--focus": "#c8df55",
} as CSSProperties;

export function SiteFooter() {
    const year = new Date().getFullYear();

    return (
        <footer
            className="relative overflow-hidden bg-[#211e19] text-[#f3ecdf]"
            style={footerTheme}
        >
            <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-70 [background-image:repeating-linear-gradient(to_right,transparent_0,transparent_79px,rgba(243,236,223,0.045)_79px,rgba(243,236,223,0.045)_80px)] [mask-image:linear-gradient(to_bottom,black,transparent_78%)]"
            />
            <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-24 top-0 h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle,rgba(243,122,89,0.18),transparent_68%)]"
            />

            <div className="relative mx-auto w-[min(1180px,calc(100%-48px))] max-sm:w-[min(100%-28px,1180px)]">
                <div className="grid gap-14 border-b border-[rgba(243,236,223,0.14)] pb-14 pt-20 lg:grid-cols-[1.6fr_0.5fr_0.6fr] lg:gap-[70px] max-sm:pt-14">
                    <div>
                        <Logo href="/" />
                        <p className="mt-8 max-w-[18ch] font-editorial text-[clamp(2.4rem,4.6vw,4.2rem)] leading-[0.92] tracking-[-0.035em] text-[#f3ecdf]">
                            Keep the ideas worth{" "}
                            <em className="font-normal not-italic text-[#f37a59]">returning to.</em>
                        </p>
                        <p className="mt-7 max-w-[40ch] text-sm leading-7 text-[#bdb4a6]">
                            A quieter place to capture, shape, and find the ideas that
                            deserve another look.
                        </p>
                        <span className="mt-7 inline-flex rounded-full border border-[rgba(243,236,223,0.24)] px-3 py-1.5 text-[0.65rem] font-bold uppercase tracking-[0.08em] text-[#bdb4a6]">
                            Mixed-content study notes
                        </span>
                    </div>

                    {footerGroups.map((group) => (
                        <nav
                            className="flex flex-col items-start gap-2.5"
                            aria-label={`${group.title} links`}
                            key={group.title}
                        >
                            <h2 className="mb-2 text-[0.68rem] font-extrabold uppercase tracking-[0.11em] text-[#f3ecdf]">
                                {group.title}
                            </h2>
                            {group.links.map((link) => (
                                <Link
                                    href={link.href}
                                    key={link.href}
                                    prefetch={false}
                                    className="group inline-flex items-center gap-0 text-sm font-medium text-[#bdb4a6] transition-colors duration-150 hover:text-[#fff7ec]"
                                >
                                    <span className="h-px w-0 bg-current transition-all duration-200 group-hover:mr-2 group-hover:w-3" />
                                    {link.label}
                                </Link>
                            ))}
                        </nav>
                    ))}
                </div>

                <div className="flex flex-col gap-4 py-6 text-[0.69rem] font-medium text-[#a79d8e] sm:flex-row sm:items-center sm:justify-between">
                    <span>© {year} Eton Note. Built for the long study.</span>
                    <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
                        {LEGAL_DETAILS.draft && (
                            <span>Policies are drafts pending operator details and legal review.</span>
                        )}
                        <a
                            href="#top"
                            className="inline-flex items-center gap-1.5 font-bold text-[#ded4c4] transition-colors hover:text-[#fff7ec]"
                        >
                            Back to top <ArrowUp size={13} />
                        </a>
                    </div>
                </div>
            </div>
        </footer>
    );
}
