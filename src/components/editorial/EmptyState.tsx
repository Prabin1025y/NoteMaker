import type { ReactNode } from "react";
import { ArrowRight } from "lucide-react";

interface EmptyStateProps {
    title: string;
    description: string;
    actionLabel?: string;
    onAction?: () => void;
    icon: ReactNode;
    secondaryActionLabel?: string;
    onSecondaryAction?: () => void;
    compact?: boolean;
}

const btnBase =
    "inline-flex min-h-11 items-center justify-center gap-[9px] rounded-full border border-transparent px-5 text-[0.875rem] font-[750] leading-none tracking-[-0.01em] transition-[transform,background-color,border-color,color,box-shadow] duration-[180ms] ease-[cubic-bezier(0.2,0.8,0.2,1)] enabled:hover:-translate-y-px enabled:active:translate-y-0 disabled:opacity-[0.48]";

const btnPrimary =
    "bg-ed-primary text-ed-on-primary shadow-[0_10px_24px_-18px_color-mix(in_srgb,var(--primary)_80%,transparent)] enabled:hover:bg-ed-primary-hover";

const btnGhost =
    "bg-transparent text-ed-ink-soft enabled:hover:bg-ed-surface-3 enabled:hover:text-ed-ink";

export function EmptyState({
    title,
    description,
    actionLabel,
    onAction,
    icon,
    secondaryActionLabel,
    onSecondaryAction,
}: EmptyStateProps) {
    return (
        <div className="mt-4 flex min-h-[360px] flex-col items-center justify-center rounded-[21px] border border-dashed border-ed-line-strong bg-ed-surface px-6 pb-[44px] pt-[42px] text-center [background-image:radial-gradient(color-mix(in_srgb,var(--ink)_8%,transparent)_1px,transparent_1px)] [background-size:20px_20px] max-[520px]:min-h-[330px] max-[520px]:px-[18px]">
            <div className="relative mb-6 h-[105px] w-[140px]" aria-hidden="true">
                <span className="absolute left-[25px] top-[7px] block h-[82px] w-[94px] rotate-[8deg] rounded-[5px_13px_13px_5px] border border-ed-line bg-ed-surface-3" />
                <span className="absolute left-[19px] top-[9px] block h-[82px] w-[94px] rotate-[-4deg] rounded-[5px_13px_13px_5px] border border-ed-line bg-ed-surface-2 px-[14px] py-[13px] shadow-[0_15px_24px_-20px_color-mix(in_srgb,var(--ink)_45%,transparent)]">
                    <span className="inline-flex text-ed-primary">{icon}</span>
                    <i className="mt-[7px] block h-0.5 w-full rounded-full bg-ed-line" />
                    <i className="mt-[7px] block h-0.5 w-full rounded-full bg-ed-line" />
                    <i className="mt-[7px] block h-0.5 w-[62%] rounded-full bg-ed-line" />
                </span>
            </div>
            <h3 className="m-0 font-editorial text-[2rem] font-normal leading-[1.05] tracking-[-0.02em]">
                {title}
            </h3>
            <p className="mb-0 mt-3 max-w-[54ch] text-[0.82rem] leading-[1.65] text-ed-muted">
                {description}
            </p>
            {(actionLabel || secondaryActionLabel) && (
                <div className="mt-[22px] flex flex-wrap justify-center gap-[7px] max-[520px]:w-full max-[520px]:flex-col">
                    {actionLabel && onAction && (
                        <button
                            type="button"
                            className={`${btnBase} ${btnPrimary} max-[520px]:w-full`}
                            onClick={onAction}
                        >
                            {actionLabel} <ArrowRight size={15} />
                        </button>
                    )}
                    {secondaryActionLabel && onSecondaryAction && (
                        <button
                            type="button"
                            className={`${btnBase} ${btnGhost} max-[520px]:w-full`}
                            onClick={onSecondaryAction}
                        >
                            {secondaryActionLabel}
                        </button>
                    )}
                </div>
            )}
        </div>
    );
}
