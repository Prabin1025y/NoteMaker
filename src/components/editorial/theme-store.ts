"use client";

import { create } from "zustand";

export type EditorialPalette = "ivory" | "sage" | "tomato" | "lavender";
export type EditorialMode = "light" | "dark";
export type EditorialFontStyle = "stylized" | "readable";

const STORAGE_KEY = "eton-note-editorial-theme-v1";

interface EditorialThemeState {
    palette: EditorialPalette;
    mode: EditorialMode;
    fontStyle: EditorialFontStyle;
    hydrated: boolean;
    hydrate: () => void;
    setPalette: (palette: EditorialPalette) => void;
    setMode: (mode: EditorialMode) => void;
    setFontStyle: (fontStyle: EditorialFontStyle) => void;
    toggleMode: () => void;
}

function isPalette(value: unknown): value is EditorialPalette {
    return value === "ivory" || value === "sage" || value === "tomato" || value === "lavender";
}

function isMode(value: unknown): value is EditorialMode {
    return value === "light" || value === "dark";
}

function isFontStyle(value: unknown): value is EditorialFontStyle {
    return value === "stylized" || value === "readable";
}

function applyThemeToDocument(
    palette: EditorialPalette,
    mode: EditorialMode,
    fontStyle: EditorialFontStyle,
) {
    if (typeof document === "undefined") return;
    const root = document.documentElement;
    root.dataset.editorialTheme = palette;
    root.dataset.editorialMode = mode;
    root.dataset.editorialFont = fontStyle;
    root.classList.toggle("dark", mode === "dark");
    root.style.colorScheme = mode;
}

function persistTheme(
    palette: EditorialPalette,
    mode: EditorialMode,
    fontStyle: EditorialFontStyle,
) {
    applyThemeToDocument(palette, mode, fontStyle);
    if (typeof window === "undefined") return;
    window.localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ palette, mode, fontStyle }),
    );
}

export const useEditorialThemeStore = create<EditorialThemeState>((set, get) => ({
    palette: "ivory",
    mode: "light",
    fontStyle: "stylized",
    hydrated: false,
    hydrate: () => {
        if (get().hydrated) return;
        let palette: EditorialPalette = "ivory";
        let mode: EditorialMode = "light";
        let fontStyle: EditorialFontStyle = "stylized";
        try {
            const saved = JSON.parse(window.localStorage.getItem(STORAGE_KEY) ?? "null") as {
                palette?: unknown;
                mode?: unknown;
                fontStyle?: unknown;
            } | null;
            if (isPalette(saved?.palette)) palette = saved.palette;
            if (isMode(saved?.mode)) mode = saved.mode;
            if (isFontStyle(saved?.fontStyle)) fontStyle = saved.fontStyle;
        } catch {
            // Ignore malformed local preference data and keep the paper default.
        }
        applyThemeToDocument(palette, mode, fontStyle);
        set({ palette, mode, fontStyle, hydrated: true });
    },
    setPalette: (palette) => {
        set({ palette });
        persistTheme(palette, get().mode, get().fontStyle);
    },
    setMode: (mode) => {
        set({ mode });
        persistTheme(get().palette, mode, get().fontStyle);
    },
    setFontStyle: (fontStyle) => {
        set({ fontStyle });
        persistTheme(get().palette, get().mode, fontStyle);
    },
    toggleMode: () => {
        const mode: EditorialMode = get().mode === "light" ? "dark" : "light";
        set({ mode });
        persistTheme(get().palette, mode, get().fontStyle);
    },
}));
