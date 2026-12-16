import Link from "next/link";
import {
    ArrowDown,
    ArrowRight,
    ArrowUpRight,
    Check,
    Folder,
    Highlighter,
    Pin,
    Search,
    Star,
} from "lucide-react";
import { EditorialSignInButton } from "./EditorialSignInButton";

const guideRows = [
    {
        number: "01",
        title: "The three-pass reading method",
        detail: "Make a paper earn a second reading before you highlight a thing.",
        time: "6 min",
    },
    {
        number: "02",
        title: "Build a folder system you will keep",
        detail: "A light structure for lectures, readings, and the questions between them.",
        time: "5 min",
    },
    {
        number: "03",
        title: "Turn notes into a revision ritual",
        detail: "Use pinning and favourites to decide what deserves another look.",
        time: "4 min",
    },
];

export function LandingPage() {
    return (
        <main id="top">
            <section className="hero" id="desk">
                <div className="hero-registration" aria-hidden="true">
                    <span />
                    <span />
                </div>
                <div className="site-container hero-grid">
                    <div className="hero-copy">
                        <h1>
                            Your best thinking,
                            <span className="hero-emphasis">
                                <span className="hero-highlight" aria-hidden="true" />
                                <em>bound</em>
                            </span>{" "}
                            to happen.
                        </h1>
                        <p className="hero-lede">
                            Eton Note is a warm, fast study workspace for the lecture
                            you just heard, the paper you are halfway through, and the
                            idea you do not want to lose.
                        </p>
                        <div className="hero-actions">
                            <EditorialSignInButton className="btn btn-primary btn-lg">
                                Start for free <ArrowRight size={17} />
                            </EditorialSignInButton>
                            <a
                                href="#features"
                                className="btn btn-ghost btn-lg hero-explore-link"
                            >
                                Explore the editor <ArrowDown size={16} />
                            </a>
                        </div>
                        <div
                            className="hero-assurances"
                            aria-label="Eton Note assurances"
                        >
                            <span>
                                <Check size={14} /> No setup
                            </span>
                            <span>
                                <Check size={14} /> Free to start
                            </span>
                            <span>
                                <Check size={14} /> Private by default
                            </span>
                        </div>
                    </div>

                    <div className="hero-desk">
                        <div className="hero-desk-mat" aria-hidden="true" />
                        <div className="hero-folder-tabs" aria-hidden="true">
                            <span>Memory</span>
                            <span>Thesis</span>
                            <span>+</span>
                        </div>
                        <div className="hero-note-stack">
                            <div
                                className="hero-paper-back hero-paper-back--two"
                                aria-hidden="true"
                            />
                            <div
                                className="hero-paper-back hero-paper-back--one"
                                aria-hidden="true"
                            />
                            <a
                                className="hero-sample-link"
                                href="/sample-note.svg"
                                target="_blank"
                                rel="noreferrer"
                                aria-label="Open the full-size sample note in a new tab"
                            >
                                {/* eslint-disable-next-line @next/next/no-img-element */}
                                <img
                                    src="/sample-note.svg"
                                    alt="Illustrated sample note titled How memory sticks, with highlighted passages and a revision checklist"
                                    width={1400}
                                    height={1000}
                                />
                                <span className="sample-open-hint">
                                    Full-size sample <ArrowUpRight size={15} />
                                </span>
                            </a>
                        </div>
                        <div className="hero-sticky-note" aria-hidden="true">
                            <Pin size={15} />
                            <span>Pin the question, not just the answer.</span>
                        </div>
                        <div className="hero-format-tag" aria-hidden="true">
                            <span className="status-dot" /> 6 blocks &middot; 2 hr ago
                        </div>
                    </div>
                </div>

                <div className="hero-footnote" aria-hidden="true">
                    <span>Try clicking the sample page - it opens full size.</span>
                    <svg viewBox="0 0 110 34" fill="none">
                        <path
                            d="M3 4c21 3 28 17 15 21C8 28 7 19 19 17c18-3 46 1 86 8"
                            stroke="currentColor"
                            strokeWidth="1.7"
                            strokeLinecap="round"
                        />
                        <path
                            d="m96 17 9 8-12 2"
                            stroke="currentColor"
                            strokeWidth="1.7"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        />
                    </svg>
                </div>
            </section>

            <section className="desk-band" aria-label="What Eton Note helps you do">
                <div className="desk-band-track">
                    <span>Catch the lecture</span>
                    <i aria-hidden="true" />
                    <span>Keep the question</span>
                    <i aria-hidden="true" />
                    <span>Find it before the exam</span>
                    <i aria-hidden="true" />
                    <span>Catch the lecture</span>
                    <i aria-hidden="true" />
                    <span>Keep the question</span>
                    <i aria-hidden="true" />
                    <span>Find it before the exam</span>
                    <i aria-hidden="true" />
                </div>
            </section>

            <section className="features-spread" id="features">
                <div className="site-container">
                    <div className="section-heading-row">
                        <h2>
                            A study desk that remembers <em>how you think.</em>
                        </h2>
                        <Link href="/features" className="text-link">
                            See every feature <ArrowUpRight size={16} />
                        </Link>
                    </div>

                    <div className="feature-chapter feature-chapter--capture">
                        <div className="feature-copy">
                            <div className="chapter-tag">
                                <span>01</span> Capture
                            </div>
                            <h3>Get it down before the thought moves on.</h3>
                            <p>
                                Start with a title or nothing at all. Eton Note keeps
                                the entry light, so a lecture note and a two-line
                                reminder feel equally welcome.
                            </p>
                            <Link href="/features#capture" className="text-link">
                                Explore capture <ArrowRight size={16} />
                            </Link>
                        </div>
                        <div
                            className="capture-demo paper-panel"
                            aria-label="Create note dialog preview"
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
                            <div className="capture-demo-body">
                                <label>
                                    Title <span>optional</span>
                                    <div className="demo-input">
                                        The spacing effect, in my own words
                                    </div>
                                </label>
                                <label>
                                    A line to remember it by
                                    <div className="demo-textarea">
                                        Why a short review tonight is worth more than
                                        another hour on Sunday.
                                    </div>
                                </label>
                                <div className="capture-demo-footer">
                                    <span className="folder-chip">
                                        <Folder size={13} /> Cognitive Psych
                                    </span>
                                    <span className="demo-create-btn">
                                        Create note <ArrowRight size={13} />
                                    </span>
                                </div>
                            </div>
                            <span className="capture-cursor" aria-hidden="true">
                                <svg viewBox="0 0 24 24">
                                    <path
                                        d="m4 2 15 10-7 2-4 6L4 2Z"
                                        fill="currentColor"
                                        stroke="var(--surface-2)"
                                        strokeWidth="1.5"
                                    />
                                </svg>
                            </span>
                        </div>
                    </div>

                    <div className="feature-chapter feature-chapter--folders">
                        <div
                            className="folders-demo paper-panel"
                            aria-label="Folder organization preview"
                        >
                            <div className="folder-shelf">
                                <div className="shelf-folder shelf-folder--one">
                                    <span className="shelf-tab">Favourite</span>
                                    <Star size={16} fill="currentColor" />
                                    <strong>Cognitive Psych</strong>
                                    <small>3 notes</small>
                                </div>
                                <div className="shelf-folder shelf-folder--two">
                                    <span className="shelf-tab">Favourite</span>
                                    <Star size={16} fill="currentColor" />
                                    <strong>Thesis Notes</strong>
                                    <small>2 notes</small>
                                </div>
                                <div className="shelf-folder shelf-folder--three">
                                    <Folder size={16} />
                                    <strong>Reading Queue</strong>
                                    <small>2 notes</small>
                                </div>
                                <div className="shelf-folder shelf-folder--four">
                                    <Folder size={16} />
                                    <strong>Inbox</strong>
                                    <small>1 note</small>
                                </div>
                            </div>
                            <div className="folder-shelf-caption">
                                <span className="status-dot" /> Folders sort themselves:
                                favourites first, then A-Z.
                            </div>
                        </div>
                        <div className="feature-copy">
                            <div className="chapter-tag">
                                <span>02</span> Organize
                            </div>
                            <h3>Folders that feel like shelves, not filing cabinets.</h3>
                            <p>
                                Keep a few living collections for the subjects you
                                return to. Mark the active ones as favourites, create a
                                new shelf inline, and let the rest stay simple.
                            </p>
                            <Link href="/features#organize" className="text-link">
                                Explore folders <ArrowRight size={16} />
                            </Link>
                        </div>
                    </div>

                    <div className="feature-chapter feature-chapter--find">
                        <div className="feature-copy">
                            <div className="chapter-tag">
                                <span>03</span> Return
                            </div>
                            <h3>Find the thought, not just the file.</h3>
                            <p>
                                Search titles and descriptions, sort by what changed
                                lately, pin the questions you are still working on, and
                                favourite the notes that keep paying off.
                            </p>
                            <Link href="/features#return" className="text-link">
                                Explore finding notes <ArrowRight size={16} />
                            </Link>
                        </div>
                        <div
                            className="find-demo paper-panel"
                            aria-label="Search and sorting preview"
                        >
                            <div className="find-search">
                                <Search size={18} />
                                <span>memory</span>
                                <span className="find-search-count">2 notes</span>
                            </div>
                            <div className="find-result">
                                <span className="find-result-icon">
                                    <Highlighter size={17} />
                                </span>
                                <div>
                                    <strong>
                                        The <mark>memory</mark> curve, explained
                                    </strong>
                                    <small>Cognitive Psych &middot; 6 blocks</small>
                                </div>
                                <span className="find-pin">
                                    <Pin size={14} fill="currentColor" />
                                </span>
                            </div>
                            <div className="find-result">
                                <span className="find-result-icon find-result-icon--teal">
                                    <Star size={17} />
                                </span>
                                <div>
                                    <strong>
                                        Lecture 07 - <mark>Memory</mark> &amp; attention
                                    </strong>
                                    <small>Cognitive Psych &middot; 5 blocks</small>
                                </div>
                                <span className="find-star">
                                    <Star size={14} fill="currentColor" />
                                </span>
                            </div>
                            <div className="find-filter-row" aria-hidden="true">
                                <span>Last edited</span>
                                <span>Date created</span>
                                <span>Title</span>
                                <b>Grid</b>
                                <b>List</b>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section className="rhythm-section" id="rhythm">
                <div className="site-container rhythm-grid">
                    <div className="rhythm-intro">
                        <h2>
                            A small ritual for <em>bigger recall.</em>
                        </h2>
                        <p>
                            Eton Note does not ask for a productivity system. It gives
                            your notes three dependable moves: catch, collect, and come
                            back.
                        </p>
                        <span className="rhythm-hand">
                            The notebook does the remembering, so you can do the thinking.
                        </span>
                    </div>
                    <ol className="rhythm-list">
                        <li>
                            <span className="rhythm-number">1</span>
                            <div>
                                <h3>Empty the lecture onto the page.</h3>
                                <p>
                                    Capture the phrase, the diagram caption, the question
                                    you did not ask. No perfect title required.
                                </p>
                            </div>
                        </li>
                        <li>
                            <span className="rhythm-number">2</span>
                            <div>
                                <h3>Give each idea a place to live.</h3>
                                <p>
                                    Move it into a subject folder now, or keep a simple
                                    Inbox for ideas whose shape is still becoming clear.
                                </p>
                            </div>
                        </li>
                        <li>
                            <span className="rhythm-number">3</span>
                            <div>
                                <h3>Pin the open loops. Star the keepers.</h3>
                                <p>
                                    Your home desk lifts the questions you are still
                                    holding close to the top.
                                </p>
                            </div>
                        </li>
                    </ol>
                </div>
            </section>

            <section className="guides-teaser" id="details">
                <div className="site-container">
                    <div className="guides-teaser-head">
                        <div>
                            <h2>
                                Steal a better <em>study habit.</em>
                            </h2>
                            <p>
                                Short, practical guides for reading, organizing, and
                                revising with less friction.
                            </p>
                        </div>
                        <Link href="/guides" className="btn btn-secondary">
                            Open the study guides <ArrowUpRight size={16} />
                        </Link>
                    </div>
                    <div className="guide-index">
                        {guideRows.map((guide) => (
                            <Link
                                href={`/guides#guide-${guide.number}`}
                                className="guide-index-row"
                                key={guide.number}
                            >
                                <span className="guide-index-number">{guide.number}</span>
                                <span className="guide-index-main">
                                    <strong>{guide.title}</strong>
                                    <small>{guide.detail}</small>
                                </span>
                                <span className="guide-index-time">{guide.time}</span>
                                <ArrowUpRight size={18} />
                            </Link>
                        ))}
                    </div>
                </div>
            </section>

            <section className="closing-cta">
                <div className="site-container closing-cta-inner">
                    <div className="closing-cta-mark" aria-hidden="true">
                        <span>E</span>
                    </div>
                    <div className="closing-cta-copy">
                        <h2>
                            Your next idea deserves <em>a better page.</em>
                        </h2>
                        <p>
                            Continue with Google and create your first note in under a
                            minute.
                        </p>
                    </div>
                    <EditorialSignInButton className="btn btn-primary btn-lg">
                        Create your first note <ArrowRight size={17} />
                    </EditorialSignInButton>
                </div>
            </section>
        </main>
    );
}
