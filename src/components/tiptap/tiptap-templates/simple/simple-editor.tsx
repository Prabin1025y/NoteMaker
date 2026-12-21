"use client";

import { useEffect, useMemo, useState } from "react";
import { createPortal } from "react-dom";
import {
    EditorContent,
    EditorContext,
    JSONContent,
    useEditor,
} from "@tiptap/react";
import "katex/dist/katex.min.css";
import { NodeSelection } from "@tiptap/pm/state";
import { createEditorExtensions, type MathEditTarget } from "@/lib/editor-extensions";
import { normalizeMathContent } from "@/lib/math-content";
import MathEditorDialog from "@/components/tiptap/MathEditorDialog";

// --- UI Primitives ---
import { Button } from "@/components/tiptap/tiptap-ui-primitive/button";
import { Spacer } from "@/components/tiptap/tiptap-ui-primitive/spacer";
import {
    Toolbar,
    ToolbarGroup,
    ToolbarSeparator,
} from "@/components/tiptap/tiptap-ui-primitive/toolbar";

// --- Tiptap Node ---
import "@/components/tiptap/tiptap-node/blockquote-node/blockquote-node.scss";
import "@/components/tiptap/tiptap-node/code-block-node/code-block-node.scss";
import "@/components/tiptap/tiptap-node/horizontal-rule-node/horizontal-rule-node.scss";
import "@/components/tiptap/tiptap-node/list-node/list-node.scss";
import "@/components/tiptap/tiptap-node/image-node/image-node.scss";
import "@/components/tiptap/tiptap-node/heading-node/heading-node.scss";
import "@/components/tiptap/tiptap-node/paragraph-node/paragraph-node.scss";
import "@/components/tiptap/tiptap-node/table-node/table-node.scss";
import "@/components/tiptap/tiptap-node/math-node/math-node.scss";

// --- Tiptap UI ---
import { HeadingDropdownMenu } from "@/components/tiptap/tiptap-ui/heading-dropdown-menu";
import { ListDropdownMenu } from "@/components/tiptap/tiptap-ui/list-dropdown-menu";
import { BlockquoteButton } from "@/components/tiptap/tiptap-ui/blockquote-button";
import { CodeBlockButton } from "@/components/tiptap/tiptap-ui/code-block-button";
import {
    ColorHighlightPopover,
    ColorHighlightPopoverContent,
    ColorHighlightPopoverButton,
} from "@/components/tiptap/tiptap-ui/color-highlight-popover";
import {
    LinkPopover,
    LinkContent,
    LinkButton,
} from "@/components/tiptap/tiptap-ui/link-popover";
import { MarkButton } from "@/components/tiptap/tiptap-ui/mark-button";
import { TextAlignButton } from "@/components/tiptap/tiptap-ui/text-align-button";
import { UndoRedoButton } from "@/components/tiptap/tiptap-ui/undo-redo-button";
import { TextColorPopover } from "@/components/tiptap/tiptap-ui/text-color-popover";
import { TableMenu } from "@/components/tiptap/tiptap-ui/table-menu";

// --- Icons ---
import { ArrowLeftIcon } from "@/components/tiptap/tiptap-icons/arrow-left-icon";
import { HighlighterIcon } from "@/components/tiptap/tiptap-icons/highlighter-icon";
import { LinkIcon } from "@/components/tiptap/tiptap-icons/link-icon";

// --- Hooks ---
import { useIsBreakpoint } from "@/hooks/use-is-breakpoint";
import { useWindowSize } from "@/hooks/use-window-size";
import { useCursorVisibility } from "@/hooks/use-cursor-visibility";

// --- Components ---
// import { ThemeToggle } from "@/components/tiptap-templates/simple/theme-toggle";

// --- Lib ---

// --- Styles ---
import "@/components/tiptap/tiptap-templates/simple/simple-editor.scss";
import { ImageUploadNode } from "@/components/tiptap-node/image-upload-node";
import { handleImageUpload, MAX_FILE_SIZE } from "@/lib/tiptap-utils";
import { ImageUploadButton } from "../../tiptap-ui/image-upload-button";
import { INITIAL_JSON_EDITOR } from "@/utils/UtilFunctions";

const MainToolbarContent = ({
    onHighlighterClick,
    onLinkClick,
    isMobile,
    tableOnly,
}: {
    onHighlighterClick: () => void;
    onLinkClick: () => void;
    isMobile: boolean;
    tableOnly: boolean;
}) => {
    if (tableOnly) return <>
        <ToolbarGroup><UndoRedoButton action="undo" /><UndoRedoButton action="redo" /></ToolbarGroup>
        <ToolbarSeparator />
        <ToolbarGroup><TableMenu tableOnly /></ToolbarGroup>
        <ToolbarSeparator />
        <ToolbarGroup>
            <MarkButton type="bold" /><MarkButton type="italic" /><MarkButton type="underline" />
            <TextColorPopover /><ColorHighlightPopover /><LinkPopover />
        </ToolbarGroup>
        <ToolbarSeparator />
        <ToolbarGroup><MarkButton type="superscript" /><MarkButton type="subscript" /></ToolbarGroup>
        <ToolbarSeparator />
        <ToolbarGroup><TextAlignButton align="left" /><TextAlignButton align="center" /><TextAlignButton align="right" /></ToolbarGroup>
    </>;
    return (
        <>
            <Spacer />

            <ToolbarGroup>
                <UndoRedoButton action="undo" />
                <UndoRedoButton action="redo" />
            </ToolbarGroup>

            <ToolbarSeparator />

            <ToolbarGroup>
                <HeadingDropdownMenu
                    modal={false}
                    levels={[1, 2, 3, 4]}
                />
                <ListDropdownMenu
                    modal={false}
                    types={["bulletList", "orderedList", "taskList"]}
                />
                <BlockquoteButton />
                <CodeBlockButton />
            </ToolbarGroup>

            <ToolbarSeparator />

            <ToolbarGroup>
                <MarkButton type="bold" />
                <MarkButton type="italic" />
                <MarkButton type="strike" />
                <MarkButton type="code" />
                <MarkButton type="underline" />
                <TextColorPopover />
                {!isMobile ? (
                    <ColorHighlightPopover />
                ) : (
                    <ColorHighlightPopoverButton onClick={onHighlighterClick} />
                )}
                {!isMobile ? (
                    <LinkPopover />
                ) : (
                    <LinkButton onClick={onLinkClick} />
                )}
            </ToolbarGroup>
            <ToolbarGroup>
                <TableMenu />
                <ImageUploadButton text="Add" />
            </ToolbarGroup>

            <ToolbarSeparator />

            <ToolbarGroup>
                <MarkButton type="superscript" />
                <MarkButton type="subscript" />
            </ToolbarGroup>

            <ToolbarSeparator />

            <ToolbarGroup>
                <TextAlignButton align="left" />
                <TextAlignButton align="center" />
                <TextAlignButton align="right" />
                <TextAlignButton align="justify" />
            </ToolbarGroup>

            <ToolbarSeparator />

            <Spacer />

            {isMobile && <ToolbarSeparator />}

            {/* <ToolbarGroup>
                <ThemeToggle />
            </ToolbarGroup> */}
        </>
    );
};

const MobileToolbarContent = ({
    type,
    onBack,
}: {
    type: "highlighter" | "link";
    onBack: () => void;
}) => (
    <>
        <ToolbarGroup>
            <Button
                variant="ghost"
                onClick={onBack}
            >
                <ArrowLeftIcon className="tiptap-button-icon" />
                {type === "highlighter" ? (
                    <HighlighterIcon className="tiptap-button-icon" />
                ) : (
                    <LinkIcon className="tiptap-button-icon" />
                )}
            </Button>
        </ToolbarGroup>

        <ToolbarSeparator />

        {type === "highlighter" ? (
            <ColorHighlightPopoverContent />
        ) : (
            <LinkContent />
        )}
    </>
);

export function SimpleEditor({
    className = "",
    onChange = () => {},
    initialContent = INITIAL_JSON_EDITOR,
    inline = false,
    toolbarTarget,
    tableOnly = false,
}: {
    className?: string;
    onChange?: (content: JSONContent) => void;
    initialContent: JSONContent;
    inline?: boolean;
    toolbarTarget?: HTMLDivElement | null;
    tableOnly?: boolean;
}) {
    const isMobile = useIsBreakpoint();
    const { height } = useWindowSize();
    const [mobileView, setMobileView] = useState<
        "main" | "highlighter" | "link"
    >("main");
    const [previousMobile, setPreviousMobile] = useState(isMobile);
    const [toolbarElement, setToolbarElement] = useState<HTMLDivElement | null>(null);
    const [toolbarHeight, setToolbarHeight] = useState(0);
    const [mathTarget, setMathTarget] = useState<MathEditTarget | null>(null);
    const extensions = useMemo(() => [
        ...createEditorExtensions({ editable: true, tableOnly, onMathClick: setMathTarget }),
        ...(!tableOnly ? [ImageUploadNode.configure({
            accept: "image/*",
            maxSize: MAX_FILE_SIZE,
            limit: 3,
            upload: handleImageUpload,
            onError: (error) => console.error("Upload failed:", error),
        })] : []),
    ], [tableOnly]);
    if (previousMobile !== isMobile) {
        setPreviousMobile(isMobile);
        if (!isMobile) setMobileView("main");
    }

    const editor = useEditor({
        immediatelyRender: false,
        autofocus: true,
        editorProps: {
            attributes: {
                autocomplete: "off",
                autocorrect: "off",
                autocapitalize: "off",
                "aria-label": tableOnly ? "Table content" : "Main content area, start typing to enter text.",
                class: "simple-editor",
            },
            handleKeyDown: (view, event) => {
                const selection = view.state.selection;
                if (event.key === "Enter" && selection instanceof NodeSelection &&
                    (selection.node.type.name === "inlineMath" || selection.node.type.name === "blockMath")) {
                    setMathTarget({ type: selection.node.type.name, pos: selection.from, latex: String(selection.node.attrs.latex) });
                    return true;
                }
                return false;
            },
        },
        onUpdate: ({ editor }) => onChange(editor.getJSON()),
        extensions,
        content: normalizeMathContent(initialContent),
    });

    const rect = useCursorVisibility({
        editor,
        overlayHeight: inline || tableOnly ? 0 : toolbarHeight,
    });

    useEffect(() => {
        if (!toolbarElement || inline) return;
        const observer = new ResizeObserver(() => {
            setToolbarHeight(toolbarElement.getBoundingClientRect().height);
        });
        observer.observe(toolbarElement);
        return () => observer.disconnect();
    }, [inline, toolbarElement]);

    const toolbar = (
        <Toolbar
                    ref={setToolbarElement}
                    aria-label={tableOnly ? "Table editing" : "Text formatting"}
                    className={`${inline ? "tiptap-toolbar-external" : ""} ${tableOnly ? "tiptap-toolbar-table" : ""}`}
                    onKeyDown={(event) => {
                        if (event.key === "Escape" && mobileView !== "main") {
                            event.preventDefault();
                            setMobileView("main");
                        }
                    }}
                    style={{
                        ...(isMobile && !inline && !tableOnly
                            ? {
                                  bottom: `calc(100% - ${height - rect.y}px)`,
                              }
                            : {}),
                    }}
                >
                    {mobileView === "main" ? (
                        <MainToolbarContent
                            onHighlighterClick={() =>
                                setMobileView("highlighter")
                            }
                            onLinkClick={() => setMobileView("link")}
                            isMobile={isMobile}
                            tableOnly={tableOnly}
                        />
                    ) : (
                        <MobileToolbarContent
                            type={
                                mobileView === "highlighter"
                                    ? "highlighter"
                                    : "link"
                            }
                            onBack={() => setMobileView("main")}
                        />
                    )}
        </Toolbar>
    );

    return (
        <div className={`simple-editor-wrapper ${inline ? "simple-editor-inline" : ""} ${tableOnly ? "simple-editor-table" : ""} ${className}`}>
            <EditorContext.Provider value={{ editor }}>
                {toolbarTarget === undefined
                    ? toolbar
                    : toolbarTarget && createPortal(toolbar, toolbarTarget)}

                <EditorContent
                    editor={editor}
                    // autoFocus={true}
                    role="presentation"
                    className="simple-editor-content mx-0! min-w-full"
                />
                {mathTarget && editor && <MathEditorDialog
                    key={`${mathTarget.type}:${mathTarget.pos}`}
                    latex={mathTarget.latex}
                    display={mathTarget.type === "blockMath"}
                    onClose={() => setMathTarget(null)}
                    onRestoreFocus={() => editor.commands.focus()}
                    onSave={(latex) => {
                        if (editor.state.doc.nodeAt(mathTarget.pos)?.type.name === mathTarget.type) {
                            const chain = editor.chain().focus();
                            if (mathTarget.type === "inlineMath") chain.updateInlineMath({ latex, pos: mathTarget.pos }).run();
                            else chain.updateBlockMath({ latex, pos: mathTarget.pos }).run();
                        }
                        setMathTarget(null);
                    }}
                />}
            </EditorContext.Provider>
        </div>
    );
}
