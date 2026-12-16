import Link from "next/link";
import {
    ArrowLeft,
    ArrowRight,
    Check,
    Folder,
    LayoutGrid,
    List,
    Pin,
    Search,
    Star,
} from "lucide-react";
import { EditorialSignInButton } from "./EditorialSignInButton";
import { EditorialThemeToggle } from "./EditorialThemeToggle";

const features = [
    {
        id: "capture",
        number: "01",
        title: "Capture",
        heading: "A low-friction first line.",
        copy:
            "Open the create dialog from anywhere on your desk. Add only what you know yet: a title, a description, and the folder it belongs to. If the title can wait, Eton Note calls it Untitled.",
        points: [
            "Create from the sidebar, home desk, or any empty collection",
            "Make a new folder without leaving the note dialog",
            "Submit with Ctrl + Enter and land on the new note",
        ],
        link: { label: "Start with a blank desk", href: "/#desk" },
    },
    {
        id: "organize",
        number: "02",
        title: "Organize",
        heading: "A place for every subject.",
        copy:
            "Folders are shelves, not rules. Keep a handful for the subjects you revisit, star the active ones so they rise to the top, and use a lightweight Inbox for ideas whose home is not settled yet.",
        points: [
            "Folder lists sort favourites first, then alphabetically",
            "Counts stay visible beside All Notes and Favourites",
            "Folders can be deleted once their notes are moved or removed",
        ],
        link: { label: "See how folders behave", href: "/guides#guide-02" },
    },
    {
        id: "return",
        number: "03",
        title: "Return",
        heading: "Find the thought, not just the file.",
        copy:
            "Search across titles and descriptions, switch between last edited, date created, and title order, then change from a browsing grid to a compact list when the collection gets long.",
        points: [
            "Pin open questions to the top of your home desk",
            "Favourite the notes that keep paying off",
            "Favourite and pin changes apply immediately, even on a slow day",
        ],
        link: { label: "Read the revision guide", href: "/guides#guide-03" },
    },
    {
        id: "appearance",
        number: "04",
        title: "Make it yours",
        heading: "Paper that suits the light.",
        copy:
            "Move between light and dark in one click. Open Settings when you want a different desk altogether: Ivory, Sage, Tomato, or Lavender, each with its own ink, accent, and folder colours.",
        points: [
            "One-click light and dark mode switching",
            "Four complete appearance palettes, not just accent swaps",
            "Your theme and layout choices are remembered locally",
        ],
        link: { label: "Open your desk to try a theme", href: "/" },
    },
];

function FeatureVisual({ id }: { id: string }) {
    if (id === "capture") {
        return (
            <div
                className="detail-visual paper-panel create-visual"
                aria-label="Create note form preview"
            >
                <div className="demo-window-bar">
                    <span className="demo-window-dots">
                        <i />
                        <i />
                        <i />
                    </span>
                    <span>New note</span>
                    <span className="kbd">Ctrl &#8629;</span>
                </div>
                <div className="create-visual-body">
                    <div>
                        <span className="mini-label">Title &middot; optional</span>
                        <div className="demo-input">
                            Working memory: three things I missed
                        </div>
                    </div>
                    <div>
                        <span className="mini-label">
                            Description &middot; optional
                        </span>
                        <div className="demo-textarea">
                            A quick capture after the seminar - revisit before
                            Thursday.
                        </div>
                    </div>
                    <div className="create-visual-row">
                        <span className="folder-chip">
                            <Folder size={13} /> Cognitive Psych
                        </span>
                        <span className="mini-create">
                            Create note <ArrowRight size={13} />
                        </span>
                    </div>
                </div>
            </div>
        );
    }

    if (id === "organize") {
        return (
            <div
                className="detail-visual paper-panel organize-visual"
                aria-label="Folder sidebar preview"
            >
                <div className="organize-sidebar">
                    <div className="organize-side-head">
                        <span>Folders</span>
                        <span>+</span>
                    </div>
                    <div className="organize-folder organize-folder--active">
                        <span>
                            <Star size={14} fill="currentColor" /> Cognitive Psych
                        </span>
                        <small>3</small>
                    </div>
                    <div className="organize-folder">
                        <span>
                            <Star size={14} fill="currentColor" /> Thesis Notes
                        </span>
                        <small>2</small>
                    </div>
                    <div className="organize-folder">
                        <span>
                            <Folder size={14} /> Reading Queue
                        </span>
                        <small>2</small>
                    </div>
                    <div className="organize-folder">
                        <span>
                            <Folder size={14} /> Inbox
                        </span>
                        <small>1</small>
                    </div>
                    <div className="organize-new-folder">
                        <span>New folder name</span>
                        <kbd>Enter</kbd>
                    </div>
                </div>
                <div className="organize-main">
                    <div className="organize-breadcrumb">
                        <ArrowLeft size={14} /> All notes <span>/</span> Cognitive
                        Psych
                    </div>
                    <strong>
                        Lecture notes, demos, and questions for revision.
                    </strong>
                    <div className="organize-mini-cards">
                        <i />
                        <i />
                        <i />
                    </div>
                </div>
            </div>
        );
    }

    if (id === "return") {
        return (
            <div
                className="detail-visual paper-panel return-visual"
                aria-label="Collection search and layout preview"
            >
                <div className="return-toolbar">
                    <span className="return-search">
                        <Search size={15} /> memory <b>&times;</b>
                    </span>
                    <span className="return-select">Last edited</span>
                    <span className="return-layouts">
                        <b>
                            <LayoutGrid size={14} />
                        </b>
                        <i>
                            <List size={14} />
                        </i>
                    </span>
                </div>
                <div className="return-section-label">
                    <Pin size={13} /> Pinned <span>1</span>
                </div>
                <div className="return-note">
                    <div>
                        <strong>The forgetting curve, explained</strong>
                        <small>Cognitive Psych &middot; 6 blocks</small>
                    </div>
                    <span>
                        <Star size={14} fill="currentColor" />
                    </span>
                </div>
                <div className="return-section-label">
                    Recent <span>1</span>
                </div>
                <div className="return-note">
                    <div>
                        <strong>Lecture 07 - Memory &amp; attention</strong>
                        <small>Cognitive Psych &middot; 5 blocks</small>
                    </div>
                    <span className="return-note-ghost">
                        <Star size={14} />
                    </span>
                </div>
            </div>
        );
    }

    return (
        <div
            className="detail-visual paper-panel appearance-visual"
            aria-label="Appearance theme preview"
        >
            <div className="appearance-top">
                <div>
                    <strong>Appearance</strong>
                    <small>Choose your paper</small>
                </div>
                <EditorialThemeToggle />
            </div>
            <div className="appearance-palettes">
                {[
                    ["ivory", "Ivory & Ink"],
                    ["sage", "Sage & Linen"],
                    ["tomato", "Tomato & Butter"],
                    ["lavender", "Lavender & Slate"],
                ].map(([palette, label], index) => (
                    <div
                        className={`appearance-palette appearance-palette--${palette} ${
                            index === 0 ? "is-current" : ""
                        }`}
                        key={palette}
                    >
                        <span className="appearance-swatch" />
                        <span>
                            <strong>{label}</strong>
                            <small>
                                {index === 0 ? "Current desk" : "Tap to preview"}
                            </small>
                        </span>
                        {index === 0 && <Check size={16} />}
                    </div>
                ))}
            </div>
        </div>
    );
}

export function FeaturesPage() {
    return (
        <main id="main-content" tabIndex={-1} className="subpage">
            <section className="subpage-hero">
                <div className="site-container subpage-hero-inner">
                    <Link href="/" className="back-link">
                        <ArrowLeft size={15} /> Back to the desk
                    </Link>
                    <h1>
                        Everything you need to keep <em>a good thought.</em>
                    </h1>
                    <p>
                        No editor tricks, no productivity theatre. These are the four
                        moves that make Eton Note feel like a real study desk.
                    </p>
                </div>
            </section>

            <div className="site-container feature-detail-list">
                {features.map((feature, index) => (
                    <section
                        className={`feature-detail ${
                            index % 2 === 1 ? "feature-detail--reverse" : ""
                        }`}
                        id={feature.id}
                        key={feature.id}
                    >
                        <div className="feature-detail-copy">
                            <div className="chapter-tag">
                                <span>{feature.number}</span> {feature.title}
                            </div>
                            <h2>{feature.heading}</h2>
                            <p>{feature.copy}</p>
                            <ul className="check-list">
                                {feature.points.map((point) => (
                                    <li key={point}>
                                        <Check size={15} /> {point}
                                    </li>
                                ))}
                            </ul>
                            <Link href={feature.link.href} className="text-link">
                                {feature.link.label} <ArrowRight size={16} />
                            </Link>
                        </div>
                        <FeatureVisual id={feature.id} />
                    </section>
                ))}
            </div>

            <section className="subpage-cta">
                <div className="site-container subpage-cta-inner">
                    <h2>
                        Enough reading. <em>Try the desk.</em>
                    </h2>
                    <EditorialSignInButton className="btn btn-primary btn-lg">
                        Continue with Google <ArrowRight size={17} />
                    </EditorialSignInButton>
                </div>
            </section>
        </main>
    );
}
