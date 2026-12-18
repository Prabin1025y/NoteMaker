import PublicDocument, { type DocumentSection } from "@/components/public/PublicDocument";
import { FAQ_GROUPS } from "@/lib/faq";
import { publicMetadata } from "@/lib/seo";

const description = "Answers about Eton Note’s study-note editor, Google sign-in, autosave, AI prompts, LaTeX, PDF export, sharing, and current privacy controls.";
export const metadata = publicMetadata({ title: "Frequently asked questions", description, path: "/faq" });

const sections: DocumentSection[] = FAQ_GROUPS.map((group) => ({
    id: group.id,
    title: group.title,
    content: <div className="mt-2">
        {group.questions.map((question) => (
            <details key={question.question} className="border-b border-[var(--line)] [&[open]]:pb-5 [&[open]>summary]:pb-1">
                <summary className="cursor-pointer py-[18px] font-extrabold leading-[1.55] text-[var(--ink)] marker:text-[var(--primary)]">{question.question}</summary>
                <p className="mb-0 mt-2.5 text-[0.92rem] leading-[1.78] text-[var(--ink-soft)]">{question.answer}</p>
                {question.link && <p className="mb-0 mt-2.5 text-[0.92rem] leading-[1.78] text-[var(--ink-soft)]"><a href={question.link.href} className="font-bold text-[var(--primary)] underline underline-offset-[3px]">{question.link.label}</a></p>}
            </details>
        ))}
    </div>,
}));

export default function FaqPage() {
    return <PublicDocument title="Frequently asked questions" description={description} path="/faq" sections={sections}
        schemaType="FAQPage" schema={{
            mainEntity: FAQ_GROUPS.flatMap((group) => group.questions.map((question) => ({
                "@type": "Question",
                name: question.question,
                acceptedAnswer: { "@type": "Answer", text: question.answer },
            }))),
        }} />;
}
