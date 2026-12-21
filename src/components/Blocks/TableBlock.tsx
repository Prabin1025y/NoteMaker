import { EditIcon, Trash2Icon } from "lucide-react";
import BlockActionButton from "../ui/BlockActionButton";
import BlockCopyActions from "../ui/BlockCopyActions";
import { getTableStyle, toTableDocument, type TableState } from "@/lib/table-content";
import ReadOnlyEditor from "../ReadOnlyEditor";

type TableBlockProps = {
    title?: string;
    designId: number;
    colorOptionId: number;
    content: TableState;

    className?: string;
    readOnly?: boolean;
    onEdit: () => void;
    onDelete: () => void;
    onCopy?: () => void;
    onDuplicate?: () => void;
};

// ─── Main Component ───────────────────────────────────────────────────────────

export default function TableBlock({
    content,
    designId,
    colorOptionId,
    title,
    className = "",
    readOnly = false,
    onEdit,
    onDelete,
    onCopy,
    onDuplicate,
}: TableBlockProps) {
    const iconClassName =
        "max-w-5 group-hover/button:scale-110 transition-transform";

    const isDesignDisabled = designId === 0;
    return (
        <figure
            className={`
                group relative min-w-0 rounded-md
                  py-3
                ${className}
            `}
        >
            {!readOnly && (
                <div
                    className={`hidden border group-hover:flex max-md:group-data-[mobile-active=true]/add:flex absolute right-2 top-2 z-10 items-center w-fit rounded-md overflow-hidden`}
                >
                    <BlockCopyActions
                        onCopy={onCopy}
                        onDuplicate={onDuplicate}
                    />
                    <BlockActionButton
                        icon={
                            <EditIcon
                                className={`${iconClassName} hover:text-primary`}
                            />
                        }
                        onClick={() => onEdit()}
                    >
                        Edit
                    </BlockActionButton>
                    <BlockActionButton
                        icon={
                            <Trash2Icon
                                className={`${iconClassName} hover:text-[color:var(--ds-danger)]`}
                            />
                        }
                        onClick={() => onDelete()}
                    >
                        Delete
                    </BlockActionButton>
                </div>
            )}

            {/* Ribbon / Title */}
            {title && title.trim() !== "" && (
                <figcaption
                    className="
                        mx-auto
                        max-w-3xl
                        text-center
                        italic
                    "
                >
                    {title}
                </figcaption>
            )}

            <div className={`ds-table-surface min-w-0 ${isDesignDisabled ? "pt-2" : ""}`} style={getTableStyle(colorOptionId)}>
                <ReadOnlyEditor content={toTableDocument(content)} className="p-0!" hasTitle={false} />
            </div>
        </figure>
    );
}
