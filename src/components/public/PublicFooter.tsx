import Image from "next/image";
import Link from "next/link";
import { LEGAL_DETAILS } from "@/lib/legal";

const groups = [
    {
        title: "Explore",
        links: [
            { href: "/features", label: "Features" },
            { href: "/guides", label: "Study guides" },
            { href: "/faq", label: "FAQ" },
            { href: "/about", label: "About Eton Note" },
            { href: "/contact", label: "Contact" },
        ],
    },
    {
        title: "Policies",
        links: [
            { href: "/privacy", label: "Privacy Policy" },
            { href: "/terms", label: "Terms of Service" },
            { href: "/cookies", label: "Cookie Policy" },
        ],
    },
];

const containerClass =
    "mx-auto w-[min(100%-64px,1120px)] max-[719px]:w-[calc(100%-48px)] max-[359px]:w-[calc(100%-40px)]";

export default function PublicFooter({ homeHref = "/" }: { homeHref?: string }) {
    return (
        <footer className="border-t border-[var(--border)]">
            <div
                className={`${containerClass} grid grid-cols-[1.5fr_1fr_1fr] gap-10 max-[719px]:grid-cols-2 max-[719px]:gap-6`}
            >
                <div className="max-[719px]:col-span-2">
                    <a
                        href={homeHref}
                        className="inline-flex min-h-[44px] shrink-0 items-center gap-2.5 rounded-md text-sm [font-weight:650] tracking-[-0.025em] whitespace-nowrap max-[719px]:gap-2"
                    >
                        <Image
                            src="/logo.png"
                            width={28}
                            height={27}
                            alt=""
                            className="h-auto shrink-0 max-[359px]:h-auto max-[359px]:w-[29px]"
                        />
                        <span>Eton Note</span>
                    </a>
                    <p className="mb-0 mt-3.5 max-w-[32ch] text-[13px] leading-[1.8] text-[var(--landing-copy,var(--foreground))]">
                        Mixed-content study notes.<br />More room for understanding.
                    </p>
                </div>
                {groups.map((group) => (
                    <nav key={group.title} aria-label={`${group.title} links`}>
                        <h2 className="mb-3 mt-2.5 text-sm font-bold leading-normal tracking-normal">
                            {group.title}
                        </h2>
                        <ul className="m-0 list-none p-0">
                            {group.links.map((link) => (
                                <li key={link.href}>
                                    <Link
                                        href={link.href}
                                        prefetch={false}
                                        className="inline-flex min-h-[44px] items-center text-[13px] text-[var(--landing-copy,var(--foreground))] no-underline hover:text-[var(--foreground)] hover:underline"
                                    >
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </nav>
                ))}
            </div>
            <div
                className={`${containerClass} mt-8 flex flex-wrap justify-between gap-x-8 gap-y-3 border-t border-[var(--border)] py-6 text-[12px] text-[var(--landing-meta,var(--muted-foreground))] max-[719px]:mt-6`}
            >
                <p>© {new Date().getFullYear()} Eton Note</p>
                {LEGAL_DETAILS.draft && <p>Policies are drafts pending operator details and legal review.</p>}
            </div>
        </footer>
    );
}
