import type { CSSProperties } from "react";
import type { JSONContent } from "@tiptap/core";
import { colorOptions } from "@/utils/ColorsInfo";
import { normalizeMathContent } from "./math-content";

export interface LegacyTableState {
    cols: string[];
    rows: string[];
    headers: Record<string, string>;
    data: Record<string, string>;
}

export type TableState = JSONContent;

const isLegacyTable = (content: LegacyTableState | TableState): content is LegacyTableState =>
    Array.isArray((content as LegacyTableState).cols);

const cell = (text: string, header = false): JSONContent => ({
    type: header ? "tableHeader" : "tableCell",
    attrs: { colspan: 1, rowspan: 1, colwidth: null, align: null },
    content: [{ type: "paragraph", ...(text ? { content: [{ type: "text", text }] } : {}) }],
});

export function makeInitialState(): TableState {
    return {
        type: "doc",
        content: [{
            type: "table",
            content: Array.from({ length: 3 }, (_, row) => ({
                type: "tableRow",
                content: Array.from({ length: 3 }, () => cell("", row === 0)),
            })),
        }],
    };
}

/** Old notes and AI responses remain readable; edited tables use Tiptap JSON. */
export function toTableDocument(content: LegacyTableState | TableState): TableState {
    if (!isLegacyTable(content)) return normalizeMathContent(content);
    return normalizeMathContent({
        type: "doc",
        content: [{
            type: "table",
            content: [
                { type: "tableRow", content: content.cols.map((col) => cell(content.headers[col] ?? "", true)) },
                ...content.rows.map((row) => ({
                    type: "tableRow",
                    content: content.cols.map((col) => cell(content.data[`${row}_${col}`] ?? "")),
                })),
            ],
        }],
    });
}

const luminance = (hex: string) => {
    const channels = hex.slice(1).match(/.{2}/g)!.map((channel) => {
        const value = parseInt(channel, 16) / 255;
        return value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
    });
    return channels[0] * 0.2126 + channels[1] * 0.7152 + channels[2] * 0.0722;
};

export function getTableStyle(colorOptionId: number): CSSProperties {
    const color = colorOptions.find(({ id }) => id === colorOptionId) ?? colorOptions[0];
    const header = color.secondaryColorHex;
    const light = luminance(header);
    return {
        "--tbl-border-src": "color-mix(in srgb, var(--foreground) 22%, var(--background))",
        "--tbl-header-bg-src": header,
        "--tbl-header-text-src": (1.05 / (light + 0.05)) >= ((light + 0.05) / 0.05) ? "#ffffff" : "#000000",
    } as CSSProperties;
}
