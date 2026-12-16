"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useSession } from "next-auth/react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { EditorialSignInButton } from "./EditorialSignInButton";
import { EditorialThemeToggle } from "./EditorialThemeToggle";
import { Logo } from "./Logo";

const sectionLinks = [
    { label: "The desk", href: "/#desk" },
    { label: "How it works", href: "/#rhythm" },
    { label: "Features", href: "/features" },
    { label: "Guides", href: "/guides" },
];

export function SiteHeader() {
    const pathname = usePathname();
    const { status } = useSession();
    const [menuOpen, setMenuOpen] = useState(false);
    const isSignedIn = status === "authenticated";

    return (
        <header className="site-header">
            <div className="site-container--wide site-header-inner">
                <Logo href="/" onClick={() => setMenuOpen(false)} />

                <nav className="site-nav" aria-label="Primary navigation">
                    {sectionLinks.map((link) => (
                        <Link
                            key={link.href}
                            href={link.href}
                            className="site-nav-link"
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

                <div className="site-header-actions">
                    <EditorialThemeToggle />
                    {isSignedIn ? (
                        <Link
                            href="/dashboard"
                            className="btn btn-primary btn-sm site-header-cta"
                            prefetch={false}
                        >
                            Open your desk <ArrowUpRight size={15} />
                        </Link>
                    ) : (
                        <>
                            <EditorialSignInButton className="btn btn-ghost btn-sm site-header-signin">
                                Sign in
                            </EditorialSignInButton>
                            <EditorialSignInButton className="btn btn-primary btn-sm site-header-cta">
                                Start for free
                            </EditorialSignInButton>
                        </>
                    )}
                    <button
                        type="button"
                        className="icon-btn icon-btn--bordered site-menu-button"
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
                <div id="mobile-site-menu" className="mobile-site-menu">
                    <nav className="site-container mobile-site-menu-inner" aria-label="Mobile navigation">
                        {sectionLinks.map((link) => (
                            <Link key={link.href} href={link.href} onClick={() => setMenuOpen(false)}>
                                {link.label}
                            </Link>
                        ))}
                        {isSignedIn ? (
                            <Link
                                href="/dashboard"
                                className="btn btn-primary btn-block"
                                onClick={() => setMenuOpen(false)}
                                prefetch={false}
                            >
                                Open your desk <ArrowUpRight size={16} />
                            </Link>
                        ) : (
                            <EditorialSignInButton className="btn btn-primary btn-block">
                                Continue with Google
                            </EditorialSignInButton>
                        )}
                    </nav>
                </div>
            )}
        </header>
    );
}
