"use client";

import { AlertDialog } from "radix-ui";
import { AlertTriangle, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { EditorialWorld } from "./EditorialWorld";

interface ConfirmDialogProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    title: string;
    description: string;
    confirmLabel: string;
    onConfirm: () => void | Promise<void>;
    loading?: boolean;
    tone?: "danger" | "primary";
}

const dialogOverlayClass =
    "fixed inset-0 z-[80] [background-color:color-mix(in_srgb,#15120e_58%,transparent)] animate-[overlay-in_180ms_ease-out]";

const dialogContentBase =
    "fixed left-1/2 top-1/2 z-[81] w-[min(560px,calc(100vw-28px))] max-h-[min(780px,calc(100dvh-28px))] overflow-auto rounded-[22px] border border-ed-line bg-ed-surface-2 text-ed-ink shadow-[0_32px_80px_-28px_color-mix(in_srgb,#17120c_48%,transparent)] [transform:translate(-50%,-50%)] animate-[dialog-in_220ms_cubic-bezier(0.2,0.8,0.2,1)]";

const btnBase =
    "inline-flex min-h-11 items-center justify-center gap-[9px] rounded-full border border-transparent px-5 text-[0.875rem] font-[750] leading-none tracking-[-0.01em] transition-[transform,background-color,border-color,color,box-shadow] duration-[180ms] ease-[cubic-bezier(0.2,0.8,0.2,1)] enabled:hover:-translate-y-px enabled:active:translate-y-0 disabled:opacity-[0.48]";

const btnPrimary = "bg-ed-primary text-ed-on-primary enabled:hover:bg-ed-primary-hover";

const btnSecondary =
    "border-ed-line-strong bg-ed-surface-2 text-ed-ink enabled:hover:border-ed-ink enabled:hover:bg-ed-surface";

const btnDanger = "bg-ed-danger text-[#fffaf5] enabled:hover:brightness-[0.92]";

const iconBtnBase =
    "inline-flex size-10 shrink-0 items-center justify-center rounded-full border-0 bg-transparent text-ed-ink-soft transition-[background-color,color,transform] duration-[160ms] ease-[ease] enabled:hover:bg-ed-surface-3 enabled:hover:text-ed-ink enabled:active:scale-[0.94] disabled:opacity-[0.45]";

const spinnerClass =
    "inline-block size-4 shrink-0 rounded-full border-2 border-current border-r-transparent animate-[spin_700ms_linear_infinite]";

export function ConfirmDialog({
    open,
    onOpenChange,
    title,
    description,
    confirmLabel,
    onConfirm,
    loading = false,
    tone = "danger",
}: ConfirmDialogProps) {
    return (
        <AlertDialog.Root
            open={open}
            onOpenChange={(next) => !loading && onOpenChange(next)}
        >
            <AlertDialog.Portal>
                <EditorialWorld className="bg-transparent">
                    <AlertDialog.Overlay className={dialogOverlayClass} />
                    <AlertDialog.Content
                        className={cn(
                            dialogContentBase,
                            "w-[min(470px,calc(100vw-28px))] px-7 pb-[26px] pt-[30px] max-[640px]:px-5 max-[640px]:pb-[22px] max-[640px]:pt-[26px]",
                        )}
                    >
                        <AlertDialog.Cancel asChild>
                            <button
                                className={cn(iconBtnBase, "-mr-2.5 -mt-2")}
                                aria-label="Close confirmation"
                                disabled={loading}
                            >
                                <X size={19} />
                            </button>
                        </AlertDialog.Cancel>
                        <div
                            className="inline-flex size-12 rotate-[-3deg] items-center justify-center rounded-[15px] bg-ed-danger-soft text-ed-danger"
                            aria-hidden="true"
                        >
                            <AlertTriangle size={23} />
                        </div>
                        <AlertDialog.Title className="mt-[19px] font-editorial text-[2rem] font-normal leading-[1.05] tracking-[-0.025em]">
                            {title}
                        </AlertDialog.Title>
                        <AlertDialog.Description className="mb-0 mt-[9px] max-w-[40ch] text-[0.84rem] leading-[1.55] text-ed-muted">
                            {description}
                        </AlertDialog.Description>
                        <div className="mt-[25px] flex justify-end gap-[10px] max-[640px]:flex-col-reverse">
                            <AlertDialog.Cancel asChild>
                                <button
                                    type="button"
                                    className={cn(
                                        btnBase,
                                        btnSecondary,
                                        "max-[640px]:w-full",
                                    )}
                                    disabled={loading}
                                >
                                    Keep it
                                </button>
                            </AlertDialog.Cancel>
                            <AlertDialog.Action asChild>
                                <button
                                    type="button"
                                    className={cn(
                                        btnBase,
                                        tone === "danger" ? btnDanger : btnPrimary,
                                        "max-[640px]:w-full",
                                    )}
                                    disabled={loading}
                                    onClick={(event) => {
                                        event.preventDefault();
                                        void onConfirm();
                                    }}
                                >
                                    {loading && (
                                        <span className={spinnerClass} aria-hidden="true" />
                                    )}
                                    {loading ? "Working..." : confirmLabel}
                                </button>
                            </AlertDialog.Action>
                        </div>
                    </AlertDialog.Content>
                </EditorialWorld>
            </AlertDialog.Portal>
        </AlertDialog.Root>
    );
}
