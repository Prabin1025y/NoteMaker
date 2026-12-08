<<<<<<< Updated upstream
import type { EditorDataType, blockTypeOptions } from "@/types/Editor";
import { ALL_DIVIDERS } from "@/utils/Dividers";
import {
    CanvasEditorContentSchema,
    TableStateSchema,
} from "@/validation/editorData";
=======
import { generateHTML } from "@tiptap/core";
import Image from "@tiptap/extension-image";
import { z } from "zod";
import { tiptap_extensions_list } from "@/components/tiptap/tiptap-templates/simple/simple-editor";
import type { BlockType } from "@/types/dataSotoreTypes";
import type { EditorDataType } from "@/types/Editor";
import { MONACO_LANGUAGES } from "@/utils/UtilFunctions";
>>>>>>> Stashed changes
import { markdownToTiptap } from "./utils";
import { stripMathDelimiters } from "./math-content";

export const NOTE_AI_COMMAND_LIMIT = 500;
export const NOTE_AI_INSTRUCTION_LIMIT = 1_000;

const MAX_GENERATED_BLOCKS = 10;
const MAX_CONTEXT_BLOCKS = 50;
const MAX_CONTEXT_CONTENT = 10_000;
const MAX_CONTEXT_TITLE = 300;
const MAX_REQUEST_BYTES = 256 * 1024;

const GeneratedBlockTypeSchema = z.enum(["block", "code", "formula"]);
const GeneratedBlockSchema = z.object({
    type: GeneratedBlockTypeSchema,
    content: z.string().min(1),
    title: z.string().optional(),
    designId: z.int(),
    colorOptionId: z.int(),
});
const NoteEventSchema = z.discriminatedUnion("type", [
    z.object({
        type: z.literal("block"),
        index: z.int().nonnegative(),
        block: GeneratedBlockSchema,
    }),
    z.object({ type: z.literal("done"), blockCount: z.int().positive() }),
    z.object({ type: z.literal("error"), code: z.string(), message: z.string() }),
]);

type GeneratedBlock = z.infer<typeof GeneratedBlockSchema>;
type ContextBlock = Omit<GeneratedBlock, "type"> & {
    type: GeneratedBlock["type"] | "table" | "divider";
};
type RegenerateRequest = {
    command: string;
    blocks: ContextBlock[];
    index: number;
    instruction?: string;
};

export function canRegenerateBlock(
    type: BlockType["type"],
): type is GeneratedBlock["type"] {
    return type === "block" || type === "code" || type === "formula";
}

function getContextContent(block: BlockType) {
    if (block.type !== "block") return block.content;
    try {
        return generateHTML(JSON.parse(block.content), [
            ...tiptap_extensions_list,
            Image,
        ]);
    } catch {
        return block.content;
    }
}

function parseEvent(line: string) {
    try {
        return NoteEventSchema.parse(JSON.parse(line));
    } catch {
        throw new Error("Received an invalid Note AI event.");
    }
}

<<<<<<< Updated upstream
    return {
        type,
        content: block.content,
        title: typeof block.title === "string" ? block.title : "",
        designId:
            typeof block.designId === "number" ? block.designId : undefined,
        colorOptionId:
            typeof block.colorOptionId === "number"
                ? block.colorOptionId
                : undefined,
    };
};

const toEditorData = async (
    generatedBlock: AiGeneratedBlock,
): Promise<EditorDataType> => {
    const base = {
        id: "",
        title: generatedBlock.title ?? "",
        order: "auto" as const,
        designId: generatedBlock.designId ?? 0,
        colorOptionId: generatedBlock.colorOptionId ?? 1,
        action: "add" as const,
    };

    switch (generatedBlock.type) {
        case "block":
        case "heading":
            return {
                ...base,
                type: generatedBlock.type,
                content: await markdownToTiptap(generatedBlock.content),
            };
        case "code":
            return {
                ...base,
                type: "code",
                content: generatedBlock.content,
                language: "javascript",
            };
        case "image":
            return { ...base, type: "image", url: generatedBlock.content };
        case "divider": {
            const divider = ALL_DIVIDERS.find(
                ({ name }) => name === generatedBlock.content,
            );
            if (!divider) {
                throw new Error("Generated block has an invalid divider");
            }
            return { ...base, type: "divider", content: divider.name };
        }
        case "formula":
            return {
                ...base,
                type: "formula",
                content: stripMathDelimiters(generatedBlock.content),
            };
        case "table": {
            let parsedContent: unknown;
            try {
                parsedContent = JSON.parse(generatedBlock.content);
            } catch {
                throw new Error("Generated table content is not valid JSON");
            }
            const result = TableStateSchema.safeParse(parsedContent);
            if (!result.success) {
                throw new Error("Generated table content has an invalid shape");
            }
            return { ...base, type: "table", content: result.data };
        }
        case "canvas": {
            let parsedContent: unknown;
            try {
                parsedContent = JSON.parse(generatedBlock.content);
            } catch {
                throw new Error("Generated canvas content is not valid JSON");
            }
            const result =
                CanvasEditorContentSchema.safeParse(parsedContent);
            if (!result.success) {
                throw new Error("Generated canvas content has an invalid shape");
            }
            return { ...base, type: "canvas", content: result.data };
        }
    }
};

export async function generateAiNote(
    prompt: string,
    addSaveBlock: (editorData: EditorDataType) => void,
=======
async function streamNote(
    payload: { command: string } | RegenerateRequest,
    onBlock: (block: GeneratedBlock) => void | Promise<void>,
    signal: AbortSignal,
>>>>>>> Stashed changes
) {
    const isRewrite = "index" in payload;
    const firstIndex = isRewrite ? payload.index : 0;
    const maxBlocks = isRewrite ? 1 : MAX_GENERATED_BLOCKS;
    const operation = isRewrite ? "regenerate-block" : "generate";
    const response = await fetch(`/api/note-ai/${operation}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
        signal,
    });

    if (!response.ok) {
        const error = await response.json().catch(() => null);
        throw new Error(
            typeof error?.message === "string"
                ? error.message
                : `Generation failed (HTTP ${response.status}).`,
        );
    }

    const contentType = response.headers.get("content-type")
        ?.split(";")[0].trim().toLowerCase();
    if (!response.body || contentType !== "application/x-ndjson") {
        await response.body?.cancel().catch(() => {});
        throw new Error("Expected a note event stream.");
    }

    const reader = response.body.getReader();
    const decoder = new TextDecoder("utf-8", { fatal: true });
    let buffer = "";
    let received = 0;
    let completed = false;

    try {
        while (true) {
            const { done, value } = await reader.read().catch(() => {
                signal.throwIfAborted();
                throw new Error("The note stream was interrupted.");
            });
            signal.throwIfAborted();
            buffer += decoder.decode(value, { stream: !done });
            const lines = buffer.split("\n");
            buffer = lines.pop() ?? "";

            for (const line of lines) {
                if (!line.trim()) continue;
                if (completed) throw new Error("Unexpected event after completion.");

                const event = parseEvent(line);
                switch (event.type) {
                    case "block":
                        if (
                            event.index !== firstIndex + received ||
                            received >= maxBlocks
                        ) {
                            throw new Error("Received an unexpected note block.");
                        }
                        await onBlock(event.block);
                        signal.throwIfAborted();
                        received++;
                        break;
                    case "done":
                        if (event.blockCount !== received) {
                            throw new Error("The note stream was interrupted.");
                        }
                        completed = true;
                        break;
                    case "error":
                        throw new Error(event.message);
                }
            }

            if (done) {
                if (!completed || buffer.trim()) {
                    throw new Error("The note stream was interrupted.");
                }
                return;
            }
        }
    } finally {
        await reader.cancel().catch(() => {});
        reader.releaseLock();
    }
}

async function toEditorData(block: GeneratedBlock): Promise<EditorDataType> {
    const base = {
        id: "",
        title: block.title ?? "",
        order: "auto" as const,
        designId: block.designId,
        colorOptionId: block.colorOptionId,
        action: "add" as const,
    };

    switch (block.type) {
        case "block":
            return {
                ...base,
                type: "block",
                content: await markdownToTiptap(block.content),
            };
        case "code": {
            const language = MONACO_LANGUAGES.find(
                (candidate) => candidate === block.title?.toLowerCase(),
            ) ?? "javascript";
            return { ...base, type: "code", content: block.content, language };
        }
        case "formula":
            return { ...base, type: "formula", content: block.content };
    }
}

export async function generateAiNote(
    command: string,
    addSaveBlock: (editorData: EditorDataType) => void,
    signal: AbortSignal,
) {
    await streamNote(
        { command },
        async (block) => {
            const editorData = await toEditorData(block);
            signal.throwIfAborted();
            addSaveBlock(editorData);
        },
        signal,
    );
}

export async function regenerateAiBlock(
    command: string,
    blocks: BlockType[],
    publicId: string,
    instruction: string | undefined,
    signal: AbortSignal,
) {
    const orderedContext = blocks
        .filter(
            (block): block is BlockType & { type: ContextBlock["type"] } =>
                canRegenerateBlock(block.type) ||
                block.type === "table" ||
                block.type === "divider",
        )
        .sort((a, b) => a.order - b.order);
    const targetIndex = orderedContext.findIndex((block) => block.publicId === publicId);
    const target = orderedContext[targetIndex];
    if (!target || !canRegenerateBlock(target.type)) {
        throw new Error("The selected block is no longer available to rewrite.");
    }

    const start = Math.max(
        0,
        Math.min(
            targetIndex - Math.floor(MAX_CONTEXT_BLOCKS / 2),
            orderedContext.length - MAX_CONTEXT_BLOCKS,
        ),
    );
    const index = targetIndex - start;
    const payload: RegenerateRequest = {
        command,
        instruction,
        index,
        blocks: orderedContext
            .slice(start, start + MAX_CONTEXT_BLOCKS)
            .map((block) => ({
                type: block.type,
                content: getContextContent(block).slice(0, MAX_CONTEXT_CONTENT),
                title: block.title?.slice(0, MAX_CONTEXT_TITLE),
                designId: block.designId,
                colorOptionId: block.colorOptionId,
            })),
    };

    if (new TextEncoder().encode(JSON.stringify(payload)).length > MAX_REQUEST_BYTES) {
        // The agent uses up to 300 characters of neighboring blocks.
        payload.blocks = payload.blocks.map((block, position) =>
            position === index ? block : { ...block, content: block.content.slice(0, 300) },
        );
    }

    let replacement: GeneratedBlock | undefined;
    await streamNote(
        payload,
        (block) => {
            if (block.type !== target.type) {
                throw new Error("Note AI returned a different block type.");
            }
            replacement = block;
        },
        signal,
    );

    if (!replacement) throw new Error("The note stream was interrupted.");
    const content = replacement.type === "block"
        ? JSON.stringify(await markdownToTiptap(replacement.content))
        : replacement.content;
    signal.throwIfAborted();

    return { target, content };
}
