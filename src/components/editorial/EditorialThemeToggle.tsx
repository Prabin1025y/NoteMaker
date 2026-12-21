"use client";

import { Moon, Sun } from "lucide-react";
import { cn } from "@/lib/utils";
import { useEditorialThemeStore } from "./theme-store";

export function EditorialThemeToggle({
    className,
    showLabel = false,
}: {
    className?: string;
    showLabel?: boolean;
}) {
    const mode = useEditorialThemeStore((state) => state.mode);
    const toggleMode = useEditorialThemeStore((state) => state.toggleMode);
    const nextMode = mode === "light" ? "dark" : "light";

    return (
        <button
            type="button"
            className={cn(
                "inline-flex size-[42px] flex-none items-center justify-center gap-2.5 rounded-full border border-[var(--line)] bg-[var(--surface-2)] text-[var(--ink-soft)] transition duration-150 hover:-translate-y-px hover:border-[var(--ink-soft)] hover:bg-[var(--surface)] hover:text-[var(--ink)]",
                showLabel && "w-auto rounded-xl px-3.5 text-xs font-bold",
                className,
            )}
            onClick={toggleMode}
            aria-label={`Switch to ${nextMode} mode`}
            title={`Switch to ${nextMode} mode`}
        >
            <span className="inline-flex items-center justify-center" aria-hidden="true">
                {mode === "light" ? <Sun size={17} /> : <Moon size={17} />}
            </span>
            {showLabel && <span>{mode === "light" ? "Light mode" : "Dark mode"}</span>}
        </button>
    );
}
