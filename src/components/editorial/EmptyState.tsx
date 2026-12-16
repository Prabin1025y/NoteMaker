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

export function EmptyState({
    title,
    description,
    actionLabel,
    onAction,
    icon,
    secondaryActionLabel,
    onSecondaryAction,
    compact = false,
}: EmptyStateProps) {
    return (
        <div className={`empty-state ${compact ? "empty-state--compact" : ""}`}>
            <div className="empty-state-art" aria-hidden="true">
                <span className="empty-state-paper empty-state-paper--back" />
                <span className="empty-state-paper empty-state-paper--front">
                    <span className="empty-state-icon">{icon}</span>
                    <i />
                    <i />
                    <i />
                </span>
            </div>
            <h3>{title}</h3>
            <p>{description}</p>
            {(actionLabel || secondaryActionLabel) && (
                <div className="empty-state-actions">
                    {actionLabel && onAction && (
                        <button
                            type="button"
                            className="btn btn-primary"
                            onClick={onAction}
                        >
                            {actionLabel} <ArrowRight size={15} />
                        </button>
                    )}
                    {secondaryActionLabel && onSecondaryAction && (
                        <button
                            type="button"
                            className="btn btn-ghost"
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
