import Link from "next/link";
import { ArrowLeft, ArrowRight, Check, Clock3 } from "lucide-react";
import { EditorialSignInButton } from "./EditorialSignInButton";

const guides = [
    {
        id: "guide-01",
        number: "01",
        title: "The three-pass reading method",
        summary: "Make a paper earn a second reading before you highlight a thing.",
        time: "6 min read",
        intro:
            "Most reading notes become a transcript. A better aim is a decision: after twenty minutes, do you need to return to this paper, and if so, why?",
        sections: [
            {
                heading: "Pass one: map the argument",
                body:
                    "Read the title, abstract, headings, figures, and conclusion. Do not highlight yet. Close the paper and write one sentence: the author claims that ___ because ___. If you cannot finish the sentence, read the conclusion again.",
            },
            {
                heading: "Pass two: question the evidence",
                body:
                    "Now read the method and results with three questions beside you: what was measured, what was inferred, and what would make me change my mind? Put only those answers in your note. A quote without a purpose is just a souvenir.",
            },
            {
                heading: "Pass three: decide what stays",
                body:
                    "Only some papers deserve a line-by-line pass. Choose them when the argument changes your own thinking or gives you a method to borrow. Everything else is allowed to remain a mapped, one-sentence note.",
            },
        ],
        templateTitle: "A five-line note template",
        template: [
            "The claim, in my own words",
            "What the study actually measured",
            "One result I trust - and why",
            "One question I would ask the author",
            "Return? Yes / No - what for?",
        ],
    },
    {
        id: "guide-02",
        number: "02",
        title: "Build a folder system you will keep",
        summary:
            "A light structure for lectures, readings, and the questions between them.",
        time: "5 min read",
        intro:
            "A folder system fails when it asks you to decide too early. Start with fewer shelves than you think you need, then let frequent use tell you where another one belongs.",
        sections: [
            {
                heading: "Begin with four shelves",
                body:
                    "Inbox holds anything you have not sorted. Three subject or project folders hold the work you return to this month. That is enough. A folder named Misc is a sign that a real category is trying to emerge.",
            },
            {
                heading: "Let favourites mark the active work",
                body:
                    "Favouriting a folder does not make it more important forever. It moves the shelf you are using now to the top. Review those favourites each week and remove the star when the project goes quiet.",
            },
            {
                heading: "When in doubt, use a simple Inbox",
                body:
                    "A note is still searchable and visible in All Notes while it sits in an Inbox. Move it to a subject folder once the shape becomes clear. A late decision is better than a permanent miscategorisation.",
            },
        ],
        templateTitle: "A simple starting structure",
        template: [
            "Inbox - unsorted captures and weekly reviews",
            "Cognitive Psych - lecture notes and revision questions",
            "Thesis Notes - sources, arguments, and drafts",
            "Reading Queue - paper notes and quotes worth keeping",
        ],
    },
    {
        id: "guide-03",
        number: "03",
        title: "Turn notes into a revision ritual",
        summary:
            "Use pinning and favourites to decide what deserves another look.",
        time: "4 min read",
        intro:
            "Revision begins long before a blank practice paper. It begins when you decide which open questions are still worth carrying and which notes have already done their job.",
        sections: [
            {
                heading: "Pin the open loops",
                body:
                    "At the end of a study session, pin the two or three questions you could not answer confidently. The home desk keeps them separate from ordinary recent notes, so your next session starts with a clear question instead of a vague feeling of unfinished work.",
            },
            {
                heading: "Favourite the notes that keep paying off",
                body:
                    "Favourites are not a second folder. They are the explanations you keep returning to: a method, a diagram caption, a correction that changed how you understand a topic. Keep the list short enough that every note feels intentional.",
            },
            {
                heading: "Close the session in five minutes",
                body:
                    "Search for the topic you studied, switch to list view, and read only the titles and descriptions. If a note no longer helps you explain the idea, rewrite its description. Then unpin what is settled and choose tomorrow's first question.",
            },
        ],
        templateTitle: "The five-minute closing routine",
        template: [
            "Search the topic you studied today",
            "Unpin anything you can now explain simply",
            "Pin one question to open tomorrow with",
            "Favourite one explanation worth keeping close",
            "Write tomorrow's first action in the Inbox",
        ],
    },
];

export function GuidesPage() {
    return (
        <main id="main-content" tabIndex={-1} className="min-h-[70vh]">
            <section className="relative overflow-hidden border-b border-ed-line bg-ed-surface bg-[repeating-linear-gradient(to_bottom,transparent_0,transparent_39px,color-mix(in_srgb,var(--line)_30%,transparent)_39px,color-mix(in_srgb,var(--line)_30%,transparent)_40px)] pt-[68px] pb-16 after:absolute after:inset-y-0 after:left-[max(18px,calc((100vw-1180px)/2-24px))] after:w-px after:bg-[color-mix(in_srgb,var(--primary)_45%,transparent)] after:content-[''] max-sm:pt-[44px] max-sm:pb-[58px]">
                <div className="relative z-[1] mx-auto w-[min(1180px,calc(100%-48px))] max-sm:w-[min(100%-28px,1180px)]">
                    <Link
                        href="/"
                        className="mb-[44px] inline-flex items-center gap-[7px] text-[0.76rem] font-[750] text-ed-muted transition-[color,gap] duration-[160ms] hover:gap-[10px] hover:text-ed-primary max-sm:mb-8"
                    >
                        <ArrowLeft size={15} /> Back to the desk
                    </Link>
                    <h1 className="m-0 max-w-[920px] font-editorial text-[clamp(3.6rem,7vw,6rem)] font-normal leading-[0.92] tracking-[-0.032em] [text-wrap:balance] max-sm:text-[clamp(3rem,14vw,4.2rem)]">
                        Study guides for a{" "}
                        <em className="font-normal text-ed-primary">clearer desk.</em>
                    </h1>
                    <p className="mt-[26px] max-w-[60ch] text-[1.02rem] leading-[1.72] text-ed-ink-soft">
                        Three short field guides for reading with intent, organizing
                        without ceremony, and turning a pile of notes into a useful
                        revision habit.
                    </p>
                    <nav
                        className="mt-9 flex flex-wrap gap-[9px] text-ed-ink-soft"
                        aria-label="Guide contents"
                    >
                        {guides.map((guide) => (
                            <a
                                key={guide.id}
                                href={`#${guide.id}`}
                                className="inline-flex items-center gap-2 rounded-full border border-ed-line-strong bg-ed-surface-2 px-[13px] py-2 text-[0.7rem] font-[750] transition-[border-color,transform] duration-[160ms] hover:-translate-y-0.5 hover:border-ed-primary"
                            >
                                <span className="font-editorial text-[0.95rem] text-ed-primary">
                                    {guide.number}
                                </span>{" "}
                                {guide.title}
                            </a>
                        ))}
                    </nav>
                </div>
            </section>

            <div className="mx-auto w-[min(1180px,calc(100%-48px))] pb-[50px] max-sm:w-[min(100%-28px,1180px)]">
                {guides.map((guide) => (
                    <article
                        className="grid grid-cols-[minmax(0,0.72fr)_minmax(0,1.28fr)] gap-[clamp(50px,9vw,130px)] border-b border-ed-line pt-[90px] pb-24 scroll-mt-[90px] max-[900px]:grid-cols-1 max-[900px]:gap-[42px] max-sm:pt-[62px] max-sm:pb-[68px]"
                        id={guide.id}
                        key={guide.id}
                    >
                        <aside className="sticky top-28 self-start max-[900px]:static max-[900px]:max-w-[580px]">
                            <span className="inline-flex size-12 items-center justify-center rounded-full bg-ed-accent font-editorial text-[1.35rem] text-ed-accent-ink rotate-[-4deg]">
                                {guide.number}
                            </span>
                            <h2 className="mt-6 font-editorial text-[clamp(2.35rem,3.9vw,3.45rem)] font-normal leading-[0.98] tracking-[-0.025em]">
                                {guide.title}
                            </h2>
                            <p className="mt-[18px] mb-[19px] text-[0.9rem] leading-[1.7] text-ed-ink-soft">
                                {guide.summary}
                            </p>
                            <span className="inline-flex items-center gap-1.5 text-[0.7rem] font-[750] text-ed-muted">
                                <Clock3 size={14} /> {guide.time}
                            </span>
                        </aside>
                        <div className="max-w-[660px] max-[900px]:max-w-[680px]">
                            <p className="mt-0 mb-9 font-editorial text-[clamp(1.55rem,2.2vw,2rem)] leading-[1.23] tracking-[-0.01em] text-ed-ink">
                                {guide.intro}
                            </p>
                            {guide.sections.map((section, sectionIndex) => (
                                <section
                                    key={section.heading}
                                    className={sectionIndex > 0 ? "mt-8" : undefined}
                                >
                                    <h3 className="mt-0 mb-2.5 text-[0.95rem] font-extrabold tracking-[-0.01em]">
                                        {section.heading}
                                    </h3>
                                    <p className="m-0 text-[0.92rem] leading-[1.8] text-ed-ink-soft">
                                        {section.body}
                                    </p>
                                </section>
                            ))}
                            <div className="mt-[42px] rounded-[18px] border border-ed-line bg-ed-surface-2 px-7 py-[27px] [background-image:repeating-linear-gradient(to_bottom,transparent_0,transparent_35px,color-mix(in_srgb,var(--line)_34%,transparent)_35px,color-mix(in_srgb,var(--line)_34%,transparent)_36px)] max-sm:px-5 max-sm:py-[23px]">
                                <span className="font-hand text-[1.25rem] font-semibold text-ed-primary">
                                    Try it in Eton Note
                                </span>
                                <h3 className="mt-0.5 mb-2.5 font-editorial text-[1.65rem] font-normal tracking-[-0.01em]">
                                    {guide.templateTitle}
                                </h3>
                                <ol className="mt-[18px] grid list-none gap-2.5 p-0">
                                    {guide.template.map((item) => (
                                        <li
                                            key={item}
                                            className="flex items-start gap-[9px] text-[0.84rem] font-semibold leading-[1.5] text-ed-ink-soft"
                                        >
                                            <Check
                                                size={15}
                                                strokeWidth={2.6}
                                                className="mt-0.5 shrink-0 text-ed-teal"
                                            />{" "}
                                            {item}
                                        </li>
                                    ))}
                                </ol>
                            </div>
                        </div>
                    </article>
                ))}
            </div>

            <section className="border-t border-ed-line bg-ed-surface pt-[68px] pb-[76px]">
                <div className="mx-auto flex w-[min(1180px,calc(100%-48px))] items-center justify-between gap-[30px] max-sm:w-[min(100%-28px,1180px)] max-sm:flex-col max-sm:items-start">
                    <h2 className="m-0 font-editorial text-[clamp(2.5rem,4.5vw,4rem)] font-normal leading-[0.98] tracking-[-0.025em]">
                        Put the guide to work.{" "}
                        <em className="font-normal text-ed-primary">Open a note.</em>
                    </h2>
                    <EditorialSignInButton className="inline-flex min-h-[52px] w-auto items-center justify-center gap-[9px] rounded-full border border-transparent bg-ed-primary px-[26px] text-[0.9375rem] font-[750] leading-none tracking-[-0.01em] text-ed-on-primary shadow-[0_10px_24px_-18px_color-mix(in_srgb,var(--primary)_80%,transparent)] transition-[transform,background-color,border-color,color,box-shadow] duration-[180ms] [transition-timing-function:cubic-bezier(0.2,0.8,0.2,1)] hover:-translate-y-px hover:bg-ed-primary-hover active:translate-y-0 disabled:opacity-[0.48] max-sm:w-full">
                        Continue with Google <ArrowRight size={17} />
                    </EditorialSignInButton>
                </div>
            </section>
        </main>
    );
}
