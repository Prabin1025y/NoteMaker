import { EditIcon, Trash2Icon } from "lucide-react";
import type { CSSProperties, ReactNode } from "react";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { oneDark } from "react-syntax-highlighter/dist/esm/styles/prism";
import BlockActionButton from "../ui/BlockActionButton";
import BlockCopyActions from "../ui/BlockCopyActions";
import { allBlockDesigns } from "@/utils/DesignInfo";
import { colorOptions } from "@/utils/ColorsInfo";

type CodeBlockProps = {
    /** The optional title displayed on the code block */
    title?: string;
    /** The programming language label, e.g. "javascript", "typescript", "python" */
    language?: string;
    designId: number;
    colorOptionId: number;
    /** The raw code string to display with syntax highlighting */
    content: string;

    className?: string;
    readOnly?: boolean;
    onEdit: () => void;
    onDelete: () => void;
    onCopy?: () => void;
    onDuplicate?: () => void;
    rewriteAction?: ReactNode;
};

/** Maps common language display names → Prism language identifiers */
const LANGUAGE_MAP: Record<string, string> = {
    javascript: "javascript",
    js: "javascript",
    typescript: "typescript",
    ts: "typescript",
    python: "python",
    py: "python",
    java: "java",
    c: "c",
    "c++": "cpp",
    cpp: "cpp",
    "c#": "csharp",
    csharp: "csharp",
    go: "go",
    rust: "rust",
    ruby: "ruby",
    rb: "ruby",
    php: "php",
    swift: "swift",
    kotlin: "kotlin",
    html: "html",
    css: "css",
    scss: "scss",
    sql: "sql",
    bash: "bash",
    sh: "bash",
    shell: "bash",
    json: "json",
    yaml: "yaml",
    yml: "yaml",
    xml: "xml",
    markdown: "markdown",
    md: "markdown",
    jsx: "jsx",
    tsx: "tsx",
};

function normalizeLang(raw?: string): string {
    if (!raw) return "text";
    return LANGUAGE_MAP[raw.trim().toLowerCase()] ?? raw.trim().toLowerCase();
}

export default function CodeBlock({
    content,
    designId,
    colorOptionId,
    title,
    language,
    className = "",
    readOnly = false,
    onEdit,
    onDelete,
    onCopy,
    onDuplicate,
    rewriteAction,
}: CodeBlockProps) {
    const iconClassName =
        "max-w-5 group-hover/button:scale-110 transition-transform";
    const colorOption =
        colorOptions.find((co) => co.id === colorOptionId) || colorOptions[0];

    const isDesignDisabled = designId === 0;
    const lang = normalizeLang(language);
    const highlighterTheme = oneDark;

    return (
        <div className={`pt-2 ${!isDesignDisabled && "break-inside-avoid"}`}>
            <div
                className={`
                group relative  rounded-xl ${isDesignDisabled ? "px-3" : "ds-block-surface border-2 px-5 my-3"}
                 ${!!title?.trim() && !isDesignDisabled ? "pt-5" : "pt-3"} pb-3 transition-[box-shadow,transform] duration-300
                hover:shadow-lg
                ${className}
            `}
                style={
                    !isDesignDisabled
                        ? ({
                              backgroundColor:
                                  colorOption.primaryColorHex + "20",
                              borderColor: colorOption.borderColorHex + "80",
                          } as CSSProperties)
                        : {}
                }
            >
                {/* Action buttons (Copy always; Edit / Delete owner-only) */}
                <div
<<<<<<< Updated upstream
                    className={`hidden border border-muted shadow-sm group-hover:flex max-md:group-data-[mobile-active=true]/add:flex absolute right-2 top-2 z-10 items-center w-fit rounded-md overflow-hidden`}
=======
                    className="pointer-events-none absolute right-2 top-2 z-10 flex w-fit items-center overflow-hidden rounded-md border border-muted opacity-0 shadow-sm group-hover:pointer-events-auto group-hover:opacity-100 focus-within:pointer-events-auto focus-within:opacity-100"
>>>>>>> Stashed changes
                >
                    <BlockCopyActions
                        onCopy={onCopy}
                        onDuplicate={onDuplicate}
                        readOnly={readOnly}
                    />
                    {!readOnly && (
                        <>
                            {rewriteAction}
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
                        </>
                    )}
                </div>

                {/* Title ribbon */}
                {title &&
                    title.trim() !== "" &&
                    (isDesignDisabled ? (
                        <h2 className="text-xl font-bold">{title}</h2>
                    ) : (
                        allBlockDesigns
                            .find((b) => b.id === designId)
                            ?.applyDesign(
                                title,
                                colorOption.primaryColorHex,
                                colorOption.secondaryColorHex,
                                colorOption.titleColorHex,
                            )
                    ))}

                {/* Code area */}
                <div className={`relative ${!isDesignDisabled ? "pt-2" : ""}`}>
                    {language && (
                        <div className="mb-1 text-right text-xs text-muted-foreground">
                            {language}
                        </div>
                    )}
                    <SyntaxHighlighter
                        language={lang}
                        style={highlighterTheme}
                        showLineNumbers
                        wrapLongLines
                        customStyle={{
                            margin: 0,
                            borderRadius: "0.5rem",
                            fontSize: "0.85rem",
                            lineHeight: "1.6",
                            // Keep the highlighter's own background so it always
                            // looks correct regardless of the block's color scheme.
                        }}
                        lineNumberStyle={{
                            minWidth: "2.5em",
                            paddingRight: "1em",
                            opacity: 0.4,
                            userSelect: "none",
                        }}
                        codeTagProps={{
                            style: {
                                fontFamily: "var(--font-mono)",
                            },
                        }}
                    >
                        {content}
                    </SyntaxHighlighter>
                </div>
            </div>
        </div>
    );
}
