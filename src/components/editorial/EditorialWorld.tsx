"use client";

import { useEffect } from "react";
import { useEditorialThemeStore } from "./theme-store";

export function EditorialThemeSync() {
    const hydrate = useEditorialThemeStore((state) => state.hydrate);

    useEffect(() => {
        hydrate();
    }, [hydrate]);

    return null;
}

export function EditorialWorld({
    children,
    className,
}: {
    children: React.ReactNode;
    className?: string;
}) {
    const palette = useEditorialThemeStore((state) => state.palette);
    const mode = useEditorialThemeStore((state) => state.mode);
    const fontStyle = useEditorialThemeStore((state) => state.fontStyle);

    return (
        <div
            className={className ? `editorial-world ${className}` : "editorial-world"}
            data-editorial-theme={palette}
            data-editorial-mode={mode}
            data-editorial-font={fontStyle}
        >
            <EditorialThemeSync />
            {children}
        </div>
    );
}

export function EditorialThemeScope({
    children,
}: {
    children: React.ReactNode;
}) {
    const palette = useEditorialThemeStore((state) => state.palette);
    const mode = useEditorialThemeStore((state) => state.mode);
    const fontStyle = useEditorialThemeStore((state) => state.fontStyle);

    return (
        <div
            className="note-editor-theme-scope contents"
            data-editorial-theme={palette}
            data-editorial-mode={mode}
            data-editorial-font={fontStyle}
        >
            {children}
        </div>
    );
}
