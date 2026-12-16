"use client";

import { AlertDialog } from "radix-ui";
import { AlertTriangle, X } from "lucide-react";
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
                <EditorialWorld className="editorial-portal">
                    <AlertDialog.Overlay className="dialog-overlay" />
                    <AlertDialog.Content className="dialog-content confirm-dialog">
                    <AlertDialog.Cancel asChild>
                        <button
                            className="icon-btn dialog-close confirm-dialog-close"
                            aria-label="Close confirmation"
                            disabled={loading}
                        >
                            <X size={19} />
                        </button>
                    </AlertDialog.Cancel>
                    <div className="confirm-dialog-icon" aria-hidden="true">
                        <AlertTriangle size={23} />
                    </div>
                    <AlertDialog.Title className="dialog-title confirm-dialog-title">
                        {title}
                    </AlertDialog.Title>
                    <AlertDialog.Description className="dialog-description confirm-dialog-description">
                        {description}
                    </AlertDialog.Description>
                    <div className="dialog-actions confirm-dialog-actions">
                        <AlertDialog.Cancel asChild>
                            <button
                                type="button"
                                className="btn btn-secondary"
                                disabled={loading}
                            >
                                Keep it
                            </button>
                        </AlertDialog.Cancel>
                        <AlertDialog.Action asChild>
                            <button
                                type="button"
                                className={
                                    tone === "danger"
                                        ? "btn btn-danger"
                                        : "btn btn-primary"
                                }
                                disabled={loading}
                                onClick={(event) => {
                                    event.preventDefault();
                                    void onConfirm();
                                }}
                            >
                                {loading && (
                                    <span className="spinner" aria-hidden="true" />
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
