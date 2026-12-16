import Link from "next/link";
import { cn } from "@/lib/utils";

interface LogoProps {
    href?: string;
    className?: string;
    compact?: boolean;
    onClick?: () => void;
}

export function Logo({ href = "/", className, compact = false, onClick }: LogoProps) {
    return (
        <Link
            href={href}
            className={cn("brand", className)}
            aria-label="Eton Note home"
            onClick={onClick}
            prefetch={false}
        >
            <span className="brand-mark" aria-hidden="true">
                <svg viewBox="0 0 38 38" fill="none">
                    <path
                        d="M7 8.5C7 6.6 8.5 5 10.4 5h16.1c1.9 0 3.5 1.6 3.5 3.5v20.8c0 2-1.6 3.7-3.6 3.7H10.7c-2 0-3.7-1.6-3.7-3.7V8.5Z"
                        fill="currentColor"
                    />
                    <path
                        d="M12 12.2h12.3M12 17h9.3M12 21.8h11"
                        stroke="var(--surface-2)"
                        strokeWidth="2.1"
                        strokeLinecap="round"
                    />
                    <path d="M27.8 8.5h2.7c.6 0 1 .5 1 1v4.8l-3.7-2v-3.8Z" fill="var(--accent)" />
                    <path d="M27.8 27.4v5.6l4.7-3.2-4.7-2.4Z" fill="var(--accent)" />
                </svg>
            </span>
            {!compact && (
                <span className="brand-word" aria-hidden="true">
                    <span className="brand-word-main">Eton</span>
                    <span className="brand-word-sub">Note</span>
                </span>
            )}
        </Link>
    );
}
