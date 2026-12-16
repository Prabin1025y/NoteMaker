import Link from "next/link";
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

export function SiteFooter() {
    const year = new Date().getFullYear();

    return (
        <footer className="site-footer">
            <div className="site-container site-footer-grid">
                <div className="site-footer-brand">
                    <Logo href="/" />
                    <p>A quieter place to capture, shape, and find the ideas worth returning to.</p>
                    <span className="site-footer-stamp">Mixed-content study notes</span>
                </div>

                {footerGroups.map((group) => (
                    <nav className="site-footer-column" aria-label={`${group.title} links`} key={group.title}>
                        <h2>{group.title}</h2>
                        {group.links.map((link) => (
                            <Link href={link.href} key={link.href} prefetch={false}>
                                {link.label}
                            </Link>
                        ))}
                    </nav>
                ))}
            </div>

            <div className="site-container site-footer-bottom">
                <span>© {year} Eton Note</span>
                {LEGAL_DETAILS.draft && (
                    <span>Policies are drafts pending operator details and legal review.</span>
                )}
            </div>
        </footer>
    );
}
