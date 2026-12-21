import Image from "next/image";
import Link from "next/link";
import ThemeToggle from "@/components/ThemeToggle";
import { SignInButton } from "@/components/auth/sign-in-button";

const links = [
    { href: "/features", label: "Features" },
    { href: "/guides", label: "Study guides" },
    { href: "/faq", label: "FAQ" },
    { href: "/about", label: "About" },
];

export default function PublicHeader() {
    return (
        <header className="sticky top-0 z-50 border-b border-[var(--border)] bg-[var(--background)]">
            <div className="mx-auto flex min-h-[76px] w-[min(100%-64px,1120px)] items-center justify-between gap-6 max-[719px]:min-h-[68px] max-[719px]:w-[calc(100%-48px)] max-[719px]:gap-3 max-[359px]:w-[calc(100%-40px)]">
                <Link
                    href="/"
                    prefetch={false}
                    className="inline-flex min-h-[44px] shrink-0 items-center gap-2.5 rounded-md text-base [font-weight:650] tracking-[-0.025em] whitespace-nowrap max-[719px]:gap-2 max-[719px]:text-[15px] max-[359px]:text-sm"
                    aria-label="Eton Note home"
                >
                    <Image
                        src="/logo.png"
                        width={34}
                        height={33}
                        alt=""
                        className="h-auto shrink-0 max-[359px]:w-[29px]"
                    />
                    <span>Eton Note</span>
                </Link>
                <nav
                    aria-label="Main navigation"
                    className="flex items-center justify-center gap-[26px] max-[1099px]:gap-[18px] max-[899px]:hidden"
                >
                    {links.map((link) => (
                        <Link
                            key={link.href}
                            href={link.href}
                            prefetch={false}
                            className="inline-flex min-h-[44px] items-center rounded text-[13px] text-[var(--landing-copy,var(--foreground))] no-underline transition-colors duration-150 hover:text-[var(--foreground)] hover:underline"
                        >
                            {link.label}
                        </Link>
                    ))}
                </nav>
                <div className="flex items-center gap-2.5 max-[719px]:gap-2">
                    <ThemeToggle className="size-11 border-[var(--border)] bg-transparent text-[var(--landing-copy,var(--foreground))]" />
                    <SignInButton
                        label="Sign in"
                        size="sm"
                        variant="outline"
                        className="h-11 border-[var(--border)] bg-transparent px-3.5 text-[13px] text-[var(--foreground)] max-[719px]:px-3 max-[359px]:gap-1.5 max-[359px]:px-2.5 max-[359px]:text-xs"
                    />
                </div>
            </div>
        </header>
    );
}
