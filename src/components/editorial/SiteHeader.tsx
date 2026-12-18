"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useSession } from "next-auth/react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { EditorialSignInButton } from "./EditorialSignInButton";
import { EditorialThemeToggle } from "./EditorialThemeToggle";
import { Logo } from "./Logo";

const sectionLinks = [
    { label: "The desk", href: "/#desk" },
    { label: "How it works", href: "/#rhythm" },
    { label: "Features", href: "/features" },
    { label: "Guides", href: "/guides" },
];

const navLinkClass =
    "relative py-2 text-[0.8rem] font-bold tracking-[-0.005em] text-[var(--ink-soft)] transition-colors duration-150 after:absolute after:inset-x-0 after:bottom-[3px] after:h-0.5 after:origin-left after:scale-x-0 after:rounded-full after:bg-[var(--primary)] after:transition-transform after:duration-200 hover:text-[var(--ink)] hover:after:scale-x-100 aria-[current=page]:text-[var(--ink)] aria-[current=page]:after:scale-x-100";

const actionButtonClass =
    "inline-flex min-h-[38px] items-center justify-center gap-2 rounded-full px-4 text-[0.8125rem] font-bold leading-none tracking-[-0.01em] transition duration-150 hover:-translate-y-px";

export function SiteHeader() {
    const pathname = usePathname();
    const { status } = useSession();
    const [menuOpen, setMenuOpen] = useState(false);
    const isSignedIn = status === "authenticated";

    return (
        <header className="sticky top-0 z-50 border-b border-[var(--line)] bg-[var(--bg)]/95">
            <div className="mx-auto flex h-[76px] w-[min(1340px,calc(100%-48px))] items-center gap-[34px] max-[900px]:gap-3 max-sm:h-[68px] max-sm:w-[min(100%-28px,1340px)]">
                <Logo href="/" onClick={() => setMenuOpen(false)} />

                <nav
                    className="ml-[18px] flex items-center gap-7 max-[1080px]:ml-0 max-[1080px]:gap-[18px] max-[900px]:hidden"
                    aria-label="Primary navigation"
                >
                    {sectionLinks.map((link) => (
                        <Link
                            key={link.href}
                            href={link.href}
                            className={navLinkClass}
                            aria-current={
                                link.href === pathname &&
                                (pathname === "/features" || pathname === "/guides")
                                    ? "page"
                                    : undefined
                            }
                        >
                            {link.label}
                        </Link>
                    ))}
                </nav>

                <div className="ml-auto flex items-center gap-2">
                    <EditorialThemeToggle />
                    {isSignedIn ? (
                        <Link
                            href="/dashboard"
                            className={cn(
                                actionButtonClass,
                                "bg-[var(--primary)] text-[var(--on-primary)] shadow-[0_10px_24px_-18px_var(--primary)] hover:bg-[var(--primary-hover)] max-[900px]:hidden",
                            )}
                            prefetch={false}
                        >
                            Open your desk <ArrowUpRight size={15} />
                        </Link>
                    ) : (
                        <>
                            <EditorialSignInButton
                                className={cn(
                                    actionButtonClass,
                                    "bg-transparent text-[var(--ink-soft)] hover:bg-[var(--surface-3)] hover:text-[var(--ink)] max-[900px]:hidden",
                                )}
                            >
                                Sign in
                            </EditorialSignInButton>
                            <EditorialSignInButton
                                className={cn(
                                    actionButtonClass,
                                    "bg-[var(--primary)] text-[var(--on-primary)] shadow-[0_10px_24px_-18px_var(--primary)] hover:bg-[var(--primary-hover)] max-[900px]:hidden",
                                )}
                            >
                                Start for free
                            </EditorialSignInButton>
                        </>
                    )}
                    <button
                        type="button"
                        className="hidden size-10 flex-none items-center justify-center rounded-full border border-[var(--line)] bg-[var(--surface-2)] text-[var(--ink-soft)] transition hover:bg-[var(--surface-3)] hover:text-[var(--ink)] active:scale-95 max-[900px]:inline-flex"
                        aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
                        aria-expanded={menuOpen}
                        aria-controls="mobile-site-menu"
                        onClick={() => setMenuOpen((open) => !open)}
                    >
                        {menuOpen ? <X size={19} /> : <Menu size={19} />}
                    </button>
                </div>
            </div>

            {menuOpen && (
                <div
                    id="mobile-site-menu"
                    className="absolute inset-x-0 top-full border-b border-[var(--line)] bg-[var(--surface-2)] shadow-2xl [animation:rise-in_200ms_ease-out]"
                >
                    <nav
                        className="mx-auto grid w-[min(1340px,calc(100%-48px))] gap-1 pb-[22px] pt-4 max-sm:w-[min(100%-28px,1340px)]"
                        aria-label="Mobile navigation"
                    >
                        {sectionLinks.map((link) => (
                            <Link
                                key={link.href}
                                href={link.href}
                                onClick={() => setMenuOpen(false)}
                                className="border-b border-[var(--line)] px-1 py-[13px] font-editorial text-[1.4rem] text-[var(--ink)]"
                            >
                                {link.label}
                            </Link>
                        ))}
                        {isSignedIn ? (
                            <Link
                                href="/dashboard"
                                className="mt-2.5 inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full bg-[var(--primary)] px-5 text-sm font-bold text-[var(--on-primary)] transition hover:bg-[var(--primary-hover)]"
                                onClick={() => setMenuOpen(false)}
                                prefetch={false}
                            >
                                Open your desk <ArrowUpRight size={16} />
                            </Link>
                        ) : (
                            <EditorialSignInButton
                                className="mt-2.5 inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full bg-[var(--primary)] px-5 text-sm font-bold text-[var(--on-primary)] transition hover:bg-[var(--primary-hover)]"
                            >
                                Continue with Google
                            </EditorialSignInButton>
                        )}
                    </nav>
                </div>
            )}
        </header>
    );
}

