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
        <main id="main-content" tabIndex={-1} className="subpage guides-page">
            <section className="subpage-hero subpage-hero--guides">
                <div className="site-container subpage-hero-inner">
                    <Link href="/" className="back-link">
                        <ArrowLeft size={15} /> Back to the desk
                    </Link>
                    <h1>
                        Study guides for a <em>clearer desk.</em>
                    </h1>
                    <p>
                        Three short field guides for reading with intent, organizing
                        without ceremony, and turning a pile of notes into a useful
                        revision habit.
                    </p>
                    <nav className="guides-jump" aria-label="Guide contents">
                        {guides.map((guide) => (
                            <a key={guide.id} href={`#${guide.id}`}>
                                <span>{guide.number}</span> {guide.title}
                            </a>
                        ))}
                    </nav>
                </div>
            </section>

            <div className="site-container guides-list">
                {guides.map((guide) => (
                    <article className="guide-article" id={guide.id} key={guide.id}>
                        <aside className="guide-article-aside">
                            <span className="guide-article-number">{guide.number}</span>
                            <h2>{guide.title}</h2>
                            <p>{guide.summary}</p>
                            <span className="guide-read-time">
                                <Clock3 size={14} /> {guide.time}
                            </span>
                        </aside>
                        <div className="guide-article-body">
                            <p className="guide-intro">{guide.intro}</p>
                            {guide.sections.map((section) => (
                                <section key={section.heading}>
                                    <h3>{section.heading}</h3>
                                    <p>{section.body}</p>
                                </section>
                            ))}
                            <div className="guide-template">
                                <span className="guide-template-label">
                                    Try it in Eton Note
                                </span>
                                <h3>{guide.templateTitle}</h3>
                                <ol>
                                    {guide.template.map((item) => (
                                        <li key={item}>
                                            <Check size={15} /> {item}
                                        </li>
                                    ))}
                                </ol>
                            </div>
                        </div>
                    </article>
                ))}
            </div>

            <section className="subpage-cta">
                <div className="site-container subpage-cta-inner">
                    <h2>
                        Put the guide to work. <em>Open a note.</em>
                    </h2>
                    <EditorialSignInButton className="btn btn-primary btn-lg">
                        Continue with Google <ArrowRight size={17} />
                    </EditorialSignInButton>
                </div>
            </section>
        </main>
    );
}
