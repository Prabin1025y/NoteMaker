"use client";

import { useState } from "react";
import { Dialog } from "radix-ui";
import {
    Check,
    ChevronUp,
    Moon,
    Palette,
    Settings2,
    SlidersHorizontal,
    Sun,
    Type,
    X,
} from "lucide-react";
import { EditorialWorld } from "./EditorialWorld";
import {
    useEditorialThemeStore,
    type EditorialFontStyle,
    type EditorialMode,
    type EditorialPalette,
} from "./theme-store";

type SettingsSection = "appearance" | "typography";

const palettes: Array<{
    id: EditorialPalette;
    label: string;
    detail: string;
}> = [
    { id: "ivory", label: "Ivory & Ink", detail: "Warm paper, classic ink" },
    { id: "sage", label: "Sage & Linen", detail: "Quiet greens, oat paper" },
    { id: "tomato", label: "Tomato & Butter", detail: "Bright tomato, cream page" },
    { id: "lavender", label: "Lavender & Slate", detail: "Cool violet, crisp slate" },
];

const modes: Array<{
    id: EditorialMode;
    label: string;
    detail: string;
    icon: typeof Sun;
}> = [
    { id: "light", label: "Light", detail: "Bright paper and ink", icon: Sun },
    { id: "dark", label: "Dark", detail: "Low-glare evening mode", icon: Moon },
];

const fontStyles: Array<{
    id: EditorialFontStyle;
    label: string;
    detail: string;
}> = [
    {
        id: "stylized",
        label: "Editorial",
        detail: "Expressive serif headings and handwritten accents.",
    },
    {
        id: "readable",
        label: "Clean & readable",
        detail: "A calm sans-serif everywhere for easier reading.",
    },
];

export function AppearanceMenu() {
    const palette = useEditorialThemeStore((state) => state.palette);
    const mode = useEditorialThemeStore((state) => state.mode);
    const fontStyle = useEditorialThemeStore((state) => state.fontStyle);
    const setPalette = useEditorialThemeStore((state) => state.setPalette);
    const setMode = useEditorialThemeStore((state) => state.setMode);
    const setFontStyle = useEditorialThemeStore((state) => state.setFontStyle);
    const [section, setSection] = useState<SettingsSection>("appearance");

    return (
        <Dialog.Root>
            <Dialog.Trigger asChild>
                <button type="button" className="sidebar-settings-trigger">
                    <Settings2 size={17} />
                    <span>Settings</span>
                    {/* <ChevronUp size={14} className="sidebar-settings-chevron" /> */}
                </button>
            </Dialog.Trigger>
            <Dialog.Portal>
                <EditorialWorld className="editorial-portal">
                    <Dialog.Overlay className="dialog-overlay" />
                    <Dialog.Content className="dialog-content settings-dialog">
                        <div className="settings-shell">
                            <aside className="settings-sidebar">
                                <div className="settings-brand">
                                    <span className="settings-brand-icon" aria-hidden="true">
                                        <SlidersHorizontal size={17} />
                                    </span>
                                    <span>
                                        <strong>Settings</strong>
                                        <small>Personalize your desk</small>
                                    </span>
                                </div>
                                <nav className="settings-nav" aria-label="Settings sections">
                                    <button
                                        type="button"
                                        className={section === "appearance" ? "is-active" : ""}
                                        aria-current={section === "appearance" ? "page" : undefined}
                                        onClick={() => setSection("appearance")}
                                    >
                                        <Palette size={16} />
                                        Appearance
                                    </button>
                                    <button
                                        type="button"
                                        className={section === "typography" ? "is-active" : ""}
                                        aria-current={section === "typography" ? "page" : undefined}
                                        onClick={() => setSection("typography")}
                                    >
                                        <Type size={16} />
                                        Typography
                                    </button>
                                </nav>
                                {/* <p className="settings-sidebar-note">
                                    More preferences will appear here as Eton Note grows.
                                </p> */}
                            </aside>

                            <div className="settings-main">
                                <div className="settings-header">
                                    <div>
                                        <Dialog.Title className="dialog-title settings-title">
                                            {section === "appearance" ? "Appearance" : "Typography"}
                                        </Dialog.Title>
                                        <Dialog.Description className="dialog-description settings-description">
                                            {section === "appearance"
                                                ? "Choose the palette and screen mode that feel right for your study space."
                                                : "Pick how editorial accents and headings are displayed around your notes."}
                                        </Dialog.Description>
                                    </div>
                                    <Dialog.Close asChild>
                                        <button
                                            type="button"
                                            className="icon-btn dialog-close settings-close"
                                            aria-label="Close settings"
                                        >
                                            <X size={19} />
                                        </button>
                                    </Dialog.Close>
                                </div>

                                <div className="settings-content">
                                    {section === "appearance" ? (
                                        <div className="settings-section">
                                            <div className="settings-section-heading">
                                                <h3>Color palette</h3>
                                                <p>Each palette adjusts paper, ink, and accent colors together.</p>
                                            </div>
                                            <div
                                                className="settings-palette-grid"
                                                role="radiogroup"
                                                aria-label="Color palette"
                                            >
                                                {palettes.map((item) => {
                                                    const selected = palette === item.id;
                                                    return (
                                                        <button
                                                            key={item.id}
                                                            type="button"
                                                            role="radio"
                                                            aria-checked={selected}
                                                            className={`settings-choice-card settings-palette-card ${selected ? "is-selected" : ""}`}
                                                            onClick={() => setPalette(item.id)}
                                                        >
                                                            <span
                                                                className={`settings-palette-swatch settings-palette-swatch--${item.id}`}
                                                                aria-hidden="true"
                                                            />
                                                            <span className="settings-choice-copy">
                                                                <strong>{item.label}</strong>
                                                                <small>{item.detail}</small>
                                                            </span>
                                                            <span className="settings-choice-check" aria-hidden="true">
                                                                {selected && <Check size={14} />}
                                                            </span>
                                                        </button>
                                                    );
                                                })}
                                            </div>

                                            <div className="settings-divider" />

                                            <div className="settings-section-heading">
                                                <h3>Interface mode</h3>
                                                <p>Switch between bright daylight paper and a quiet dark desk.</p>
                                            </div>
                                            <div
                                                className="settings-mode-grid"
                                                role="radiogroup"
                                                aria-label="Interface mode"
                                            >
                                                {modes.map((item) => {
                                                    const selected = mode === item.id;
                                                    const Icon = item.icon;
                                                    return (
                                                        <button
                                                            key={item.id}
                                                            type="button"
                                                            role="radio"
                                                            aria-checked={selected}
                                                            className={`settings-choice-card settings-mode-card ${selected ? "is-selected" : ""}`}
                                                            onClick={() => setMode(item.id)}
                                                        >
                                                            <span className="settings-mode-icon" aria-hidden="true">
                                                                <Icon size={18} />
                                                            </span>
                                                            <span className="settings-choice-copy">
                                                                <strong>{item.label}</strong>
                                                                <small>{item.detail}</small>
                                                            </span>
                                                            <span className="settings-choice-check" aria-hidden="true">
                                                                {selected && <Check size={14} />}
                                                            </span>
                                                        </button>
                                                    );
                                                })}
                                            </div>
                                        </div>
                                    ) : (
                                        <div className="settings-section">
                                            <div className="settings-section-heading">
                                                <h3>Typeface style</h3>
                                                <p>This changes accent typography while your note content stays exactly as it is.</p>
                                            </div>
                                            <div
                                                className="settings-type-grid"
                                                role="radiogroup"
                                                aria-label="Typeface style"
                                            >
                                                {fontStyles.map((item) => {
                                                    const selected = fontStyle === item.id;
                                                    return (
                                                        <button
                                                            key={item.id}
                                                            type="button"
                                                            role="radio"
                                                            aria-checked={selected}
                                                            className={`settings-choice-card settings-type-card ${selected ? "is-selected" : ""}`}
                                                            onClick={() => setFontStyle(item.id)}
                                                        >
                                                            <span
                                                                className={`settings-type-preview settings-type-preview--${item.id}`}
                                                                aria-hidden="true"
                                                            >
                                                                <span>Aa</span>
                                                                <small>Quiet ideas, kept close.</small>
                                                            </span>
                                                            <span className="settings-type-copy">
                                                                <span className="settings-choice-copy">
                                                                    <strong>{item.label}</strong>
                                                                    <small>{item.detail}</small>
                                                                </span>
                                                                <span className="settings-choice-check" aria-hidden="true">
                                                                    {selected && <Check size={14} />}
                                                                </span>
                                                            </span>
                                                        </button>
                                                    );
                                                })}
                                            </div>
                                        </div>
                                    )}
                                </div>

                                <div className="settings-footer">
                                    {/* <span className="settings-saved-note">
                                        <Check size={14} aria-hidden="true" />
                                        Saved automatically on this device
                                    </span> */}
                                    <Dialog.Close asChild>
                                        <button type="button" className="btn btn-secondary btn-sm">
                                            Done
                                        </button>
                                    </Dialog.Close>
                                </div>
                            </div>
                        </div>
                    </Dialog.Content>
                </EditorialWorld>
            </Dialog.Portal>
        </Dialog.Root>
    );
}
