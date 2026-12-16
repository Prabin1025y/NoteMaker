"use client";

import { Moon, Sun } from "lucide-react";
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
            className={[
                "theme-toggle",
                showLabel ? "theme-toggle--labelled" : "",
                className ?? "",
            ]
                .filter(Boolean)
                .join(" ")}
            onClick={toggleMode}
            aria-label={`Switch to ${nextMode} mode`}
            title={`Switch to ${nextMode} mode`}
        >
            <span className="theme-toggle-icon" aria-hidden="true">
                {mode === "light" ? <Sun size={17} /> : <Moon size={17} />}
            </span>
            {showLabel && <span>{mode === "light" ? "Light mode" : "Dark mode"}</span>}
        </button>
    );
}
