"use client";

import { EditorDataType } from "@/types/Editor";
import { allBlocks, blockCategories, BlockItem } from "@/utils/BlocksInfo";
import {
    INITIAL_JSON_CANVAS,
    INITIAL_JSON_EDITOR,
    INITIAL_JSON_HEADING,
} from "@/utils/UtilFunctions";
import {
    CanvasEditorContentSchema,
    JSONContentSchema,
    TableStateSchema,
} from "@/validation/editorData";
import { ALL_DIVIDERS } from "@/utils/Dividers";
import { makeInitialState } from "@/components/EditorModal/TableSection";
import {
    PanelLeftCloseIcon,
    PanelRightCloseIcon,
    Sparkles,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useNoteStore } from "@/Context/DataStore";

interface LeftAsideProps {
    openBlockEditor: (editorData: EditorDataType) => void;
    isExpanded: boolean;
    onExpandedChange: (expanded: boolean) => void;
}

const COLLAPSED_WIDTH = "w-11 md:w-[52px]";
const EXPANDED_WIDTH = "w-52 md:w-60";

<<<<<<< Updated upstream
const LeftAside = ({
    openBlockEditor,
    isExpanded,
    onExpandedChange,
}: LeftAsideProps) => {
    const { isGenerating, setIsAiOpen } = useNoteStore();
=======
const LeftAside = ({ openBlockEditor }: LeftAsideProps) => {
    const [isExpanded, setIsExpanded] = useState(false);
    const { isGenerating, setAiDialog } = useNoteStore();
>>>>>>> Stashed changes

    const handleBlockClick = (block: BlockItem) => {
        const base = {
            id: "",
            designId: block.defaultDesignId,
            colorOptionId: 1,
            action: "add" as const,
            title: "",
            order: "auto" as const,
        };

        switch (block.type) {
            case "block": {
                const result = JSONContentSchema.safeParse(
                    block.defaultContent,
                );
                openBlockEditor({
                    ...base,
                    type: "block",
                    content: result.success ? result.data : INITIAL_JSON_EDITOR,
                });
                break;
            }
            case "heading": {
                const result = JSONContentSchema.safeParse(
                    block.defaultContent,
                );
                openBlockEditor({
                    ...base,
                    type: "heading",
                    content: result.success
                        ? result.data
                        : INITIAL_JSON_HEADING,
                });
                break;
            }
            case "canvas": {
                const result = CanvasEditorContentSchema.safeParse(
                    block.defaultContent,
                );
                openBlockEditor({
                    ...base,
                    type: "canvas",
                    content: result.success
                        ? result.data
                        : INITIAL_JSON_CANVAS,
                });
                break;
            }
            case "code":
                openBlockEditor({
                    ...base,
                    type: "code",
                    content:
                        typeof block.defaultContent === "string"
                            ? block.defaultContent
                            : "// Do Something",
                    language: "javascript",
                });
                break;
            case "divider": {
                const divider = ALL_DIVIDERS.find(
                    ({ name }) => name === block.defaultContent,
                );
                openBlockEditor({
                    ...base,
                    type: "divider",
                    content: divider?.name ?? ALL_DIVIDERS[0].name,
                });
                break;
            }
            case "formula":
                openBlockEditor({
                    ...base,
                    type: "formula",
                    content:
                        typeof block.defaultContent === "string"
                            ? block.defaultContent
                            : "E=mc^2",
                });
                break;
            case "image":
                openBlockEditor({
                    ...base,
                    type: "image",
                    url:
                        typeof block.defaultContent === "string"
                            ? block.defaultContent
                            : "",
                });
                break;
            case "table": {
                const result = TableStateSchema.safeParse(block.defaultContent);
                openBlockEditor({
                    ...base,
                    type: "table",
                    content: result.success ? result.data : makeInitialState(),
                });
                break;
            }
        }
    };

    const blocksByCategory = blockCategories.map((category) => ({
        ...category,
        blocks: allBlocks.filter((b) => b.category === category.id),
    }));

    return (
        <div
            data-note-sidebar="left"
            className={`relative h-full shrink-0 transition-[width] duration-300 ease-out ${isExpanded ? EXPANDED_WIDTH : COLLAPSED_WIDTH} max-[624px]:w-11`}
        >
            <aside
                aria-label="Block tools"
                className={`relative group/aside flex h-full shrink-0 flex-col overflow-hidden border-r border-muted bg-card/50 transition-[width] duration-300 ease-out max-[624px]:absolute max-[624px]:inset-y-0 max-[624px]:left-0 ${isExpanded ? `${EXPANDED_WIDTH} max-[624px]:z-30 max-[624px]:bg-card max-[624px]:shadow-xl` : COLLAPSED_WIDTH}`}
            >
                <div className="flex flex-1 flex-col overflow-y-auto overflow-x-hidden py-3">
                    {/* AI Generator button */}

                    <div
                        className={`px-2 mb-2 ${isExpanded ? "" : "flex justify-center"}`}
                    >
                        {isExpanded ? (
                            <div className="flex gap-2 items-center">
                                <Button
                                    size="sm"
                                    onClick={() => setAiDialog({ type: "generate" })}
                                    disabled={isGenerating}
                                    className={`${isGenerating && "cursor-not-allowed opacity-70"} flex-1 bg-primary text-primary-foreground transition-[filter] duration-150 hover:brightness-105`}
                                >
                                    <Sparkles size={14} />
                                    Generate with AI
                                </Button>
                                <button
                                    type="button"
                                    onClick={() => onExpandedChange(false)}
                                    title="Close Left Panel"
                                    aria-label="Close Left Panel"
                                    aria-expanded={isExpanded}
                                    className="h-9 w-9 flex cursor-w-resize items-center justify-center rounded-full text-primary transition-colors hover:bg-primary/20"
                                >
                                    <PanelLeftCloseIcon size={18} />
                                </button>
                            </div>
                        ) : (
                            <>
                                <button
                                    type="button"
<<<<<<< Updated upstream
                                    onClick={() => setIsAiOpen(true)}
                                    title="AI Block Generator"
                                    className="group-hover/aside:hidden max-md:hidden flex h-9 w-9 items-center justify-center rounded-lg text-primary transition-colors hover:bg-tint"
=======
                                    onClick={() => setAiDialog({ type: "generate" })}
                                    disabled={isGenerating}
                                    title="Generate with AI"
                                    aria-label="Generate with AI"
                                    className="group-hover/aside:hidden flex h-9 w-9 items-center justify-center rounded-lg text-primary transition-colors hover:bg-tint disabled:opacity-50"
>>>>>>> Stashed changes
                                >
                                    <Sparkles size={18} />
                                </button>
                                <button
                                    type="button"
                                    onClick={() => onExpandedChange(true)}
                                    title="Open Left Panel"
                                    aria-label="Open Left Panel"
                                    aria-expanded={isExpanded}
                                    className="hidden max-md:flex cursor-w-resize group-hover/aside:flex h-9 w-9 items-center justify-center rounded-lg text-primary transition-colors hover:bg-primary/20"
                                >
                                    <PanelRightCloseIcon size={18} />
                                </button>
                            </>
                        )}
                    </div>

                    <div
                        className={`mx-2 mb-2 h-px bg-muted ${isExpanded ? "" : "mx-3"}`}
                    />

                    {/* Block categories */}
                    {blocksByCategory.map((category) => (
                        <div
                            key={category.id}
                            className="mb-1"
                        >
                            {isExpanded && (
                                <p className="px-3 py-1.5 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground/70">
                                    {category.label}
                                </p>
                            )}
                            <div className="flex flex-col gap-0.5 px-1.5">
                                {category.blocks.map((block) => {
                                    return (
                                        <button
                                            key={block.type}
                                            type="button"
                                            onClick={() =>
                                                handleBlockClick(block)
                                            }
                                            title={`${block.title} (${block.shortcut})`}
                                            className={`group flex w-full items-center gap-2.5 rounded-lg px-2 py-2 text-left transition-colors duration-150 text-body hover:bg-primary/20 ${!isExpanded ? "justify-center px-0" : ""}`}
                                        >
                                            <span
                                                className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg transition-colors text-foreground/80 group-hover:text-primary`}
                                            >
                                                {block.icon}
                                            </span>
                                            {isExpanded && (
                                                <div className="min-w-0 flex-1 overflow-hidden">
                                                    <p className="text-[12px] font-medium truncate">
                                                        {block.title}
                                                    </p>
                                                    <p className="text-[10px] text-muted-foreground truncate">
                                                        {block.description}
                                                    </p>
                                                </div>
                                            )}
                                        </button>
                                    );
                                })}
                            </div>
                        </div>
                    ))}
                </div>
            </aside>
        </div>
    );
};

export default LeftAside;
