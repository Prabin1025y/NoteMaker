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
            className={cn(
                "group inline-flex flex-none items-center gap-2.5 leading-none text-[var(--ink)]",
                className,
            )}
            aria-label="Eton Note home"
            onClick={onClick}
            prefetch={false}
        >
            <span
                className="inline-flex size-9 items-center justify-center text-[var(--primary)] transition-transform duration-200 ease-out group-hover:-translate-y-px group-hover:-rotate-3 max-sm:size-8"
                aria-hidden="true"
            >
                <svg viewBox="0 0 38 38" fill="none" className="size-full">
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
                <span className="inline-flex items-center gap-1.5" aria-hidden="true">
                    <span className="font-editorial text-[1.72rem] tracking-[-0.025em] max-sm:text-[1.55rem]">
                        Eton
                    </span>
                    <span className="translate-y-px rounded-[5px] bg-[var(--ink)] px-1.5 pb-[3px] pt-1 text-[0.56rem] font-extrabold uppercase tracking-[0.11em] text-[var(--bg)]">
                        Note
                    </span>
                </span>
            )}
        </Link>
    );
}
