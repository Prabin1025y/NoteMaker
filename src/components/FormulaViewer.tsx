
import katex from "katex";
import "katex/dist/katex.min.css";
import { MATH_RENDER_OPTIONS, stripMathDelimiters } from "@/lib/math-content";

export default function FormulaViewer({
    latex,
    className,
}: {
    latex: string;
    className: string;
}) {
    return (
        <div
            className={className}
            dangerouslySetInnerHTML={{
                __html: katex.renderToString(stripMathDelimiters(latex), MATH_RENDER_OPTIONS),
            }}
        />
    );
}
