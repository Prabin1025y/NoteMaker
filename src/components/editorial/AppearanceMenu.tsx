"use client";

import { useState } from "react";
import { Dialog } from "radix-ui";
import {
    Check,
    Moon,
    Palette,
    Settings2,
    SlidersHorizontal,
    Sun,
    Type,
    X,
} from "lucide-react";
import { cn } from "@/lib/utils";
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

const paletteSwatchClasses: Record<EditorialPalette, string> = {
    ivory: "[background:linear-gradient(135deg,#f2ecdf_0_55%,#c94322_55%_77%,#23211d_77%)]",
    sage: "[background:linear-gradient(135deg,#eaeade_0_55%,#af462a_55%_77%,#1f2b25_77%)]",
    tomato: "[background:linear-gradient(135deg,#f5ecd8_0_55%,#ca3828_55%_77%,#2e251f_77%)]",
    lavender: "[background:linear-gradient(135deg,#eeecf5_0_55%,#5147b6_55%_77%,#282537_77%)]",
};

const dialogOverlayClass =
    "fixed inset-0 z-[80] [background-color:color-mix(in_srgb,#15120e_58%,transparent)] animate-[overlay-in_180ms_ease-out]";

const dialogContentBase =
    "fixed left-1/2 top-1/2 z-[81] w-[min(560px,calc(100vw-28px))] max-h-[min(780px,calc(100dvh-28px))] overflow-auto rounded-[22px] border border-ed-line bg-ed-surface-2 text-ed-ink shadow-[0_32px_80px_-28px_color-mix(in_srgb,#17120c_48%,transparent)] [transform:translate(-50%,-50%)] animate-[dialog-in_220ms_cubic-bezier(0.2,0.8,0.2,1)]";

const btnBase =
    "inline-flex min-h-11 items-center justify-center gap-[9px] rounded-full border border-transparent px-5 text-[0.875rem] font-[750] leading-none tracking-[-0.01em] transition-[transform,background-color,border-color,color,box-shadow] duration-[180ms] ease-[cubic-bezier(0.2,0.8,0.2,1)] enabled:hover:-translate-y-px enabled:active:translate-y-0 disabled:opacity-[0.48]";

const btnSecondary =
    "border-ed-line-strong bg-ed-surface-2 text-ed-ink enabled:hover:border-ed-ink enabled:hover:bg-ed-surface";

const iconBtnBase =
    "inline-flex size-10 shrink-0 items-center justify-center rounded-full border-0 bg-transparent text-ed-ink-soft transition-[background-color,color,transform] duration-[160ms] ease-[ease] enabled:hover:bg-ed-surface-3 enabled:hover:text-ed-ink enabled:active:scale-[0.94] disabled:opacity-[0.45]";

const settingsNavButtonBase =
    "flex min-h-[42px] items-center gap-[9px] rounded-[11px] border-0 px-[11px] text-left text-[0.73rem] font-[750] transition-[background-color,color] duration-150 ease-[ease] max-[720px]:justify-center";

const settingsNavButtonInactive =
    "bg-transparent text-ed-ink-soft hover:bg-ed-surface-3 hover:text-ed-ink";

const settingsNavButtonActive = "bg-ed-ink text-ed-bg";

const choiceCardBase =
    "relative flex min-w-0 items-center gap-[10px] rounded-[14px] border text-left text-ed-ink transition-[border-color,background-color,box-shadow,transform] duration-150 ease-[ease]";

const choiceCardInactive =
    "border-ed-line bg-ed-surface-2 hover:border-ed-line-strong hover:bg-ed-surface";

const choiceCardSelected =
    "border-ed-ink [background-color:color-mix(in_srgb,var(--ink)_5%,var(--surface-2))] shadow-[0_0_0_2px_color-mix(in_srgb,var(--ink)_10%,transparent)]";

const choiceCheckBase =
    "inline-flex size-[22px] shrink-0 items-center justify-center rounded-full border text-ed-bg";

const choiceCheckInactive = "border-ed-line-strong";

const choiceCheckSelected = "border-ed-ink bg-ed-ink";

const choiceCopyClass =
    "flex min-w-0 flex-1 flex-col leading-[1.3]";

const settingsGridClass =
    "grid grid-cols-2 gap-[10px] max-[560px]:grid-cols-1";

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
                <button
                    type="button"
                    className="flex h-[42px] items-center gap-[7px] rounded-xl border border-ed-line bg-ed-surface-2 px-[10px] text-[0.7rem] font-[750] text-ed-ink-soft transition-[border-color,background-color,color] duration-[150ms] ease-[ease] hover:border-ed-ink-soft hover:bg-ed-surface hover:text-ed-ink data-[state=open]:border-ed-ink-soft data-[state=open]:bg-ed-surface data-[state=open]:text-ed-ink"
                >
                    <Settings2 size={17} />
                    <span>Settings</span>
                </button>
            </Dialog.Trigger>
            <Dialog.Portal>
                <EditorialWorld className="bg-transparent">
                    <Dialog.Overlay className={dialogOverlayClass} />
                    <Dialog.Content
                        className={cn(
                            dialogContentBase,
                            "w-[min(880px,calc(100vw-28px))] max-h-[min(740px,calc(100dvh-28px))] overflow-hidden p-0",
                        )}
                    >
                        <div className="grid h-[min(620px,calc(100dvh-28px))] min-h-0 grid-cols-[215px_minmax(0,1fr)] max-[720px]:h-[min(680px,calc(100dvh-28px))] max-[720px]:grid-cols-1 max-[720px]:grid-rows-[auto_minmax(0,1fr)]">
                            <aside className="flex min-w-0 flex-col border-r border-ed-line bg-ed-surface px-[14px] pb-[18px] pt-[23px] max-[720px]:border-b max-[720px]:border-r-0 max-[720px]:border-ed-line max-[720px]:px-4 max-[720px]:pb-3 max-[720px]:pt-[14px]">
                                <div className="flex items-center gap-[10px] px-[7px] pb-[22px] pt-0 max-[720px]:px-0.5 max-[720px]:pb-3">
                                    <span
                                        className="inline-flex size-9 shrink-0 rotate-[-3deg] items-center justify-center rounded-[11px] bg-ed-primary text-ed-on-primary"
                                        aria-hidden="true"
                                    >
                                        <SlidersHorizontal size={17} />
                                    </span>
                                    <span className="flex min-w-0 flex-col leading-[1.25]">
                                        <strong className="text-[0.84rem] font-extrabold">
                                            Settings
                                        </strong>
                                        <small className="mt-0.5 text-[0.61rem] font-semibold text-ed-muted">
                                            Personalize your desk
                                        </small>
                                    </span>
                                </div>
                                <nav
                                    className="grid gap-1 max-[720px]:grid-cols-2"
                                    aria-label="Settings sections"
                                >
                                    <button
                                        type="button"
                                        className={cn(
                                            settingsNavButtonBase,
                                            section === "appearance"
                                                ? settingsNavButtonActive
                                                : settingsNavButtonInactive,
                                        )}
                                        aria-current={section === "appearance" ? "page" : undefined}
                                        onClick={() => setSection("appearance")}
                                    >
                                        <Palette size={16} />
                                        Appearance
                                    </button>
                                    <button
                                        type="button"
                                        className={cn(
                                            settingsNavButtonBase,
                                            section === "typography"
                                                ? settingsNavButtonActive
                                                : settingsNavButtonInactive,
                                        )}
                                        aria-current={section === "typography" ? "page" : undefined}
                                        onClick={() => setSection("typography")}
                                    >
                                        <Type size={16} />
                                        Typography
                                    </button>
                                </nav>
                            </aside>

                            <div className="flex min-h-0 min-w-0 flex-col">
                                <div className="flex items-start justify-between gap-[18px] border-b border-ed-line px-[26px] pb-[19px] pt-[23px] max-[720px]:px-[19px] max-[720px]:pb-[15px] max-[720px]:pt-[18px]">
                                    <div>
                                        <Dialog.Title className="m-0 font-editorial text-[clamp(1.7rem,3vw,2.15rem)] font-normal leading-[1.05] tracking-[-0.025em]">
                                            {section === "appearance" ? "Appearance" : "Typography"}
                                        </Dialog.Title>
                                        <Dialog.Description className="mb-0 mt-[5px] max-w-[52ch] text-[0.75rem] leading-[1.5] text-ed-muted">
                                            {section === "appearance"
                                                ? "Choose the palette and screen mode that feel right for your study space."
                                                : "Pick how editorial accents and headings are displayed around your notes."}
                                        </Dialog.Description>
                                    </div>
                                    <Dialog.Close asChild>
                                        <button
                                            type="button"
                                            className={cn(
                                                iconBtnBase,
                                                "-mr-2 -mt-1.5",
                                            )}
                                            aria-label="Close settings"
                                        >
                                            <X size={19} />
                                        </button>
                                    </Dialog.Close>
                                </div>

                                <div className="min-h-0 flex-1 overflow-x-hidden overflow-y-auto px-[26px] pb-[28px] pt-[22px] [scrollbar-gutter:stable] max-[720px]:px-[19px] max-[720px]:pb-6 max-[720px]:pt-[18px]">
                                    {section === "appearance" ? (
                                        <div className="grid gap-[15px] animate-[rise-in_180ms_ease-out]">
                                            <div>
                                                <h3 className="m-0 font-editorial text-[1.35rem] font-normal leading-[1.1] tracking-[-0.015em] text-ed-ink">
                                                    Color palette
                                                </h3>
                                                <p className="mb-0 mt-[5px] text-[0.68rem] leading-[1.5] text-ed-muted">
                                                    Each palette adjusts paper, ink, and accent colors together.
                                                </p>
                                            </div>
                                            <div
                                                className={settingsGridClass}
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
                                                            className={cn(
                                                                choiceCardBase,
                                                                "min-h-[66px] p-[11px]",
                                                                selected
                                                                    ? choiceCardSelected
                                                                    : choiceCardInactive,
                                                            )}
                                                            onClick={() => setPalette(item.id)}
                                                        >
                                                            <span
                                                                className={cn(
                                                                    "block h-10 w-12 shrink-0 rounded-[10px] border [border-color:color-mix(in_srgb,var(--ink)_22%,transparent)] shadow-[inset_0_0_0_2px_color-mix(in_srgb,#fff_44%,transparent)]",
                                                                    paletteSwatchClasses[item.id],
                                                                )}
                                                                aria-hidden="true"
                                                            />
                                                            <span className={choiceCopyClass}>
                                                                <strong className="text-[0.72rem] font-extrabold">
                                                                    {item.label}
                                                                </strong>
                                                                <small className="mt-0.5 text-[0.59rem] leading-[1.4] text-ed-muted">
                                                                    {item.detail}
                                                                </small>
                                                            </span>
                                                            <span
                                                                className={cn(
                                                                    choiceCheckBase,
                                                                    selected
                                                                        ? choiceCheckSelected
                                                                        : choiceCheckInactive,
                                                                )}
                                                                aria-hidden="true"
                                                            >
                                                                {selected && <Check size={14} />}
                                                            </span>
                                                        </button>
                                                    );
                                                })}
                                            </div>

                                            <div className="mb-0.5 mt-1.5 h-px bg-ed-line" />

                                            <div>
                                                <h3 className="m-0 font-editorial text-[1.35rem] font-normal leading-[1.1] tracking-[-0.015em] text-ed-ink">
                                                    Interface mode
                                                </h3>
                                                <p className="mb-0 mt-[5px] text-[0.68rem] leading-[1.5] text-ed-muted">
                                                    Switch between bright daylight paper and a quiet dark desk.
                                                </p>
                                            </div>
                                            <div
                                                className={settingsGridClass}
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
                                                            className={cn(
                                                                choiceCardBase,
                                                                "min-h-[66px] p-[11px]",
                                                                selected
                                                                    ? choiceCardSelected
                                                                    : choiceCardInactive,
                                                            )}
                                                            onClick={() => setMode(item.id)}
                                                        >
                                                            <span
                                                                className="inline-flex size-[38px] shrink-0 items-center justify-center rounded-[11px] bg-ed-surface-3 text-ed-primary"
                                                                aria-hidden="true"
                                                            >
                                                                <Icon size={18} />
                                                            </span>
                                                            <span className={choiceCopyClass}>
                                                                <strong className="text-[0.72rem] font-extrabold">
                                                                    {item.label}
                                                                </strong>
                                                                <small className="mt-0.5 text-[0.59rem] leading-[1.4] text-ed-muted">
                                                                    {item.detail}
                                                                </small>
                                                            </span>
                                                            <span
                                                                className={cn(
                                                                    choiceCheckBase,
                                                                    selected
                                                                        ? choiceCheckSelected
                                                                        : choiceCheckInactive,
                                                                )}
                                                                aria-hidden="true"
                                                            >
                                                                {selected && <Check size={14} />}
                                                            </span>
                                                        </button>
                                                    );
                                                })}
                                            </div>
                                        </div>
                                    ) : (
                                        <div className="grid gap-[15px] animate-[rise-in_180ms_ease-out]">
                                            <div>
                                                <h3 className="m-0 font-editorial text-[1.35rem] font-normal leading-[1.1] tracking-[-0.015em] text-ed-ink">
                                                    Typeface style
                                                </h3>
                                                <p className="mb-0 mt-[5px] text-[0.68rem] leading-[1.5] text-ed-muted">
                                                    This changes accent typography while your note content stays exactly as it is.
                                                </p>
                                            </div>
                                            <div
                                                className={settingsGridClass}
                                                role="radiogroup"
                                                aria-label="Typeface style"
                                            >
                                                {fontStyles.map((item) => {
                                                    const selected = fontStyle === item.id;
                                                    const stylized = item.id === "stylized";
                                                    return (
                                                        <button
                                                            key={item.id}
                                                            type="button"
                                                            role="radio"
                                                            aria-checked={selected}
                                                            className={cn(
                                                                choiceCardBase,
                                                                "flex-col items-stretch gap-0 overflow-hidden p-0",
                                                                selected
                                                                    ? choiceCardSelected
                                                                    : choiceCardInactive,
                                                            )}
                                                            onClick={() => setFontStyle(item.id)}
                                                        >
                                                            <span
                                                                className="flex min-h-[92px] flex-col justify-center border-b border-ed-line bg-ed-surface px-4 py-[14px] [background-image:radial-gradient(color-mix(in_srgb,var(--ink)_7%,transparent)_1px,transparent_1px)] [background-size:16px_16px]"
                                                                aria-hidden="true"
                                                            >
                                                                <span
                                                                    className={cn(
                                                                        "text-[1.8rem] leading-none",
                                                                        stylized
                                                                            ? "font-editorial-face font-normal"
                                                                            : "font-body font-[750] tracking-[-0.03em]",
                                                                    )}
                                                                >
                                                                    Aa
                                                                </span>
                                                                <small
                                                                    className={cn(
                                                                        "mt-[7px] text-[0.69rem] text-ed-ink-soft",
                                                                        stylized
                                                                            ? "font-hand-face text-[0.9rem]"
                                                                            : "font-body",
                                                                    )}
                                                                >
                                                                    Quiet ideas, kept close.
                                                                </small>
                                                            </span>
                                                            <span className="flex items-center gap-2 p-3">
                                                                <span className={choiceCopyClass}>
                                                                    <strong className="text-[0.72rem] font-extrabold">
                                                                        {item.label}
                                                                    </strong>
                                                                    <small className="mt-0.5 text-[0.59rem] leading-[1.4] text-ed-muted">
                                                                        {item.detail}
                                                                    </small>
                                                                </span>
                                                                <span
                                                                    className={cn(
                                                                        choiceCheckBase,
                                                                        selected
                                                                            ? choiceCheckSelected
                                                                            : choiceCheckInactive,
                                                                    )}
                                                                    aria-hidden="true"
                                                                >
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

                                <div className="flex items-center justify-end gap-3 border-t border-ed-line bg-ed-surface px-[26px] py-[13px] max-[720px]:px-[19px] max-[720px]:py-3">
                                    <Dialog.Close asChild>
                                        <button
                                            type="button"
                                            className={cn(
                                                btnBase,
                                                btnSecondary,
                                                "min-h-[38px] px-[15px] text-[0.8125rem]",
                                            )}
                                        >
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
