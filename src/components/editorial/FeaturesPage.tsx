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

const detailVisualBase =
    "relative w-full max-w-[650px] overflow-hidden rounded-[22px] border border-ed-line bg-ed-surface-2 max-[900px]:max-w-[680px] max-[900px]:justify-self-start";

function FeatureVisual({ id }: { id: string }) {
    if (id === "capture") {
        return (
            <div
                className={`${detailVisualBase} justify-self-end rotate-[1deg]`}
                aria-label="Create note form preview"
            >
                <div className="grid grid-cols-[1fr_auto_1fr] items-center border-b border-ed-line bg-ed-surface px-[18px] py-[14px] text-[0.67rem] font-[750] uppercase tracking-[0.04em] text-ed-muted [&>*:last-child]:justify-self-end">
                    <span className="inline-flex gap-[5px] [&>i]:size-[7px] [&>i]:rounded-full [&>i]:bg-ed-line-strong [&>i:first-child]:bg-ed-coral [&>i:nth-child(2)]:bg-ed-mustard [&>i:last-child]:bg-ed-teal">
                        <i />
                        <i />
                        <i />
                    </span>
                    <span>New note</span>
                    <span className="inline-flex h-[22px] items-center rounded-[6px] border border-ed-line bg-ed-surface-3 px-1.5 text-[0.65rem] font-extrabold tracking-[0.02em] text-ed-muted">
                        Ctrl &#8629;
                    </span>
                </div>
                <div className="grid gap-5 p-[30px] [background-image:repeating-linear-gradient(to_bottom,transparent_0,transparent_35px,color-mix(in_srgb,var(--line)_42%,transparent)_35px,color-mix(in_srgb,var(--line)_42%,transparent)_36px)] max-sm:p-5">
                    <div>
                        <span className="mb-[7px] block text-[0.65rem] font-extrabold uppercase tracking-[0.05em] text-ed-ink-soft">
                            Title &middot; optional
                        </span>
                        <div className="mt-2 rounded-[11px] border border-ed-line-strong bg-ed-surface-2 px-[14px] py-[13px] text-[0.86rem] font-[650] leading-[1.5] tracking-[0] text-ed-ink [text-transform:none] after:ml-0.5 after:inline-block after:h-[1em] after:w-px after:align-[-2px] after:bg-ed-primary after:content-[''] after:[animation:caret_1s_steps(1)_infinite]">
                            Working memory: three things I missed
                        </div>
                    </div>
                    <div>
                        <span className="mb-[7px] block text-[0.65rem] font-extrabold uppercase tracking-[0.05em] text-ed-ink-soft">
                            Description &middot; optional
                        </span>
                        <div className="mt-2 min-h-[88px] rounded-[11px] border border-ed-line-strong bg-ed-surface-2 text-[0.86rem] font-[550] leading-[1.5] tracking-[0] text-ed-ink-soft [text-transform:none]">
                            A quick capture after the seminar - revisit before
                            Thursday.
                        </div>
                    </div>
                    <div className="flex items-center justify-between gap-[14px]">
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-ed-surface-3 px-2.5 py-[7px] text-[0.68rem] font-[750] text-ed-ink-soft">
                            <Folder size={13} /> Cognitive Psych
                        </span>
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-ed-primary px-[13px] py-[9px] text-[0.68rem] font-extrabold text-ed-on-primary">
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
                className={`${detailVisualBase} order-1 grid min-h-[390px] grid-cols-[210px_minmax(0,1fr)] justify-self-start rotate-[-0.8deg] max-[900px]:order-none max-sm:grid-cols-1`}
                aria-label="Folder sidebar preview"
            >
                <div className="border-r border-ed-line bg-ed-surface px-4 py-6 max-sm:border-r-0 max-sm:border-b max-sm:border-ed-line">
                    <div className="mb-[14px] flex items-center justify-between text-[0.62rem] font-extrabold uppercase tracking-[0.09em] text-ed-muted">
                        <span>Folders</span>
                        <span>+</span>
                    </div>
                    <div className="mt-[5px] flex items-center justify-between gap-2 rounded-[9px] bg-ed-surface-3 px-2.5 py-[9px] text-[0.7rem] font-extrabold text-ed-ink [&>span]:inline-flex [&>span]:min-w-0 [&>span]:items-center [&>span]:gap-[7px] [&_svg]:shrink-0 [&_svg]:text-ed-mustard">
                        <span>
                            <Star size={14} fill="currentColor" /> Cognitive Psych
                        </span>
                        <small>3</small>
                    </div>
                    <div className="mt-[5px] flex items-center justify-between gap-2 rounded-[9px] px-2.5 py-[9px] text-[0.7rem] font-[650] text-ed-ink-soft [&>span]:inline-flex [&>span]:min-w-0 [&>span]:items-center [&>span]:gap-[7px] [&_svg]:shrink-0 [&_svg]:text-ed-mustard">
                        <span>
                            <Star size={14} fill="currentColor" /> Thesis Notes
                        </span>
                        <small>2</small>
                    </div>
                    <div className="mt-[5px] flex items-center justify-between gap-2 rounded-[9px] px-2.5 py-[9px] text-[0.7rem] font-[650] text-ed-ink-soft [&>span]:inline-flex [&>span]:min-w-0 [&>span]:items-center [&>span]:gap-[7px] [&_svg]:shrink-0 [&_svg]:text-ed-mustard">
                        <span>
                            <Folder size={14} /> Reading Queue
                        </span>
                        <small>2</small>
                    </div>
                    <div className="mt-[5px] flex items-center justify-between gap-2 rounded-[9px] px-2.5 py-[9px] text-[0.7rem] font-[650] text-ed-ink-soft [&>span]:inline-flex [&>span]:min-w-0 [&>span]:items-center [&>span]:gap-[7px] [&_svg]:shrink-0 [&_svg]:text-ed-mustard">
                        <span>
                            <Folder size={14} /> Inbox
                        </span>
                        <small>1</small>
                    </div>
                    <div className="mt-[14px] flex items-center justify-between rounded-[9px] border border-ed-focus bg-ed-surface-2 px-[9px] py-2 text-[0.64rem] text-ed-muted shadow-[0_0_0_3px_color-mix(in_srgb,var(--focus)_16%,transparent)]">
                        <span>New folder name</span>
                        <kbd>Enter</kbd>
                    </div>
                </div>
                <div className="flex flex-col bg-[radial-gradient(color-mix(in_srgb,var(--ink)_11%,transparent)_1px,transparent_1px)] [background-size:18px_18px] p-[27px] max-sm:min-h-[270px]">
                    <div className="flex items-center gap-[7px] text-[0.68rem] font-bold text-ed-muted">
                        <ArrowLeft size={14} /> All notes <span>/</span> Cognitive
                        Psych
                    </div>
                    <strong className="mt-[30px] max-w-[28ch] font-editorial text-[2rem] font-normal leading-[1.04]">
                        Lecture notes, demos, and questions for revision.
                    </strong>
                    <div className="mt-auto grid grid-cols-2 gap-3 [&>i]:block [&>i]:h-[94px] [&>i]:rounded-[12px] [&>i]:border [&>i]:border-ed-line [&>i]:bg-ed-surface-2 [&>i:last-child]:col-span-full [&>i:last-child]:h-[70px] [&>i:last-child]:bg-[color-mix(in_srgb,var(--accent)_28%,var(--surface-2))]">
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
                className={`${detailVisualBase} justify-self-end p-[26px] rotate-[0.8deg] max-sm:p-5`}
                aria-label="Collection search and layout preview"
            >
                <div className="mb-[23px] flex flex-wrap items-center gap-[9px]">
                    <span className="inline-flex h-[38px] min-w-[190px] flex-1 items-center gap-[7px] rounded-[10px] border border-ed-line bg-ed-surface px-[11px] text-[0.68rem] font-bold text-ed-ink-soft [&>b]:ml-auto [&>b]:text-[1rem] [&>b]:text-ed-muted">
                        <Search size={15} /> memory <b>&times;</b>
                    </span>
                    <span className="inline-flex h-[38px] items-center gap-[7px] rounded-[10px] border border-ed-line bg-ed-surface px-[11px] text-[0.68rem] font-bold text-ed-ink-soft">
                        Last edited
                    </span>
                    <span className="inline-flex h-[38px] items-center gap-0 rounded-[10px] border border-ed-line bg-ed-surface p-[3px] text-[0.68rem] font-bold text-ed-ink-soft [&>b]:inline-flex [&>b]:size-[30px] [&>b]:items-center [&>b]:justify-center [&>b]:rounded-[7px] [&>b]:bg-ed-ink [&>b]:text-ed-bg [&>i]:inline-flex [&>i]:size-[30px] [&>i]:items-center [&>i]:justify-center [&>i]:rounded-[7px]">
                        <b>
                            <LayoutGrid size={14} />
                        </b>
                        <i>
                            <List size={14} />
                        </i>
                    </span>
                </div>
                <div className="mt-4 mb-2 flex items-center gap-1.5 text-[0.61rem] font-extrabold uppercase tracking-[0.08em] text-ed-muted [&>span]:inline-flex [&>span]:size-5 [&>span]:items-center [&>span]:justify-center [&>span]:rounded-full [&>span]:bg-ed-surface-3 [&>span]:text-[0.58rem] [&>span]:tracking-[0] [&>span]:text-ed-ink-soft">
                    <Pin size={13} /> Pinned <span>1</span>
                </div>
                <div className="flex items-center justify-between gap-[14px] rounded-[13px] border border-ed-line bg-ed-surface-2 px-4 py-[15px]">
                    <div>
                        <strong className="block font-editorial text-[1.18rem] font-normal leading-[1.15]">
                            The forgetting curve, explained
                        </strong>
                        <small className="mt-1 block text-[0.65rem] font-[650] text-ed-muted">
                            Cognitive Psych &middot; 6 blocks
                        </small>
                    </div>
                    <span className="text-ed-mustard">
                        <Star size={14} fill="currentColor" />
                    </span>
                </div>
                <div className="mt-4 mb-2 flex items-center gap-1.5 text-[0.61rem] font-extrabold uppercase tracking-[0.08em] text-ed-muted [&>span]:inline-flex [&>span]:size-5 [&>span]:items-center [&>span]:justify-center [&>span]:rounded-full [&>span]:bg-ed-surface-3 [&>span]:text-[0.58rem] [&>span]:tracking-[0] [&>span]:text-ed-ink-soft">
                    Recent <span>1</span>
                </div>
                <div className="flex items-center justify-between gap-[14px] rounded-[13px] border border-ed-line bg-ed-surface-2 px-4 py-[15px]">
                    <div>
                        <strong className="block font-editorial text-[1.18rem] font-normal leading-[1.15]">
                            Lecture 07 - Memory &amp; attention
                        </strong>
                        <small className="mt-1 block text-[0.65rem] font-[650] text-ed-muted">
                            Cognitive Psych &middot; 5 blocks
                        </small>
                    </div>
                    <span className="text-ed-line-strong">
                        <Star size={14} />
                    </span>
                </div>
            </div>
        );
    }

    return (
        <div
            className={`${detailVisualBase} order-1 justify-self-start p-7 rotate-[-0.7deg] max-[900px]:order-none max-sm:p-5`}
            aria-label="Appearance theme preview"
        >
            <div className="mb-[22px] flex items-center justify-between gap-[18px]">
                <div>
                    <strong className="block font-editorial text-[1.55rem] font-normal leading-[1.1]">
                        Appearance
                    </strong>
                    <small className="mt-0.5 block text-[0.68rem] text-ed-muted">
                        Choose your paper
                    </small>
                </div>
                <EditorialThemeToggle />
            </div>
            <div className="grid grid-cols-2 gap-2.5 max-sm:grid-cols-1">
                {[
                    {
                        palette: "ivory",
                        label: "Ivory & Ink",
                        swatch:
                            "[--swatch-bg:#f2ecdf] [--swatch-ink:#23211d] [--swatch-accent:#c94322]",
                    },
                    {
                        palette: "sage",
                        label: "Sage & Linen",
                        swatch:
                            "[--swatch-bg:#eaeade] [--swatch-ink:#1f2b25] [--swatch-accent:#af462a]",
                    },
                    {
                        palette: "tomato",
                        label: "Tomato & Butter",
                        swatch:
                            "[--swatch-bg:#f5ecd8] [--swatch-ink:#2e251f] [--swatch-accent:#ca3828]",
                    },
                    {
                        palette: "lavender",
                        label: "Lavender & Slate",
                        swatch:
                            "[--swatch-bg:#eeecf5] [--swatch-ink:#282537] [--swatch-accent:#5147b6]",
                    },
                ].map((palette, index) => (
                    <div
                        className={`flex items-center gap-[11px] rounded-[13px] border p-[11px] ${
                            index === 0
                                ? "border-ed-ink bg-ed-surface-2 text-ed-ink"
                                : "border-ed-line bg-ed-surface text-ed-ink-soft"
                        } ${palette.swatch}`}
                        key={palette.palette}
                    >
                        <span className="block size-9 shrink-0 rounded-[10px] border border-[rgba(30,25,18,0.22)] bg-[linear-gradient(135deg,var(--swatch-bg)_0_56%,var(--swatch-accent)_56%_76%,var(--swatch-ink)_76%_100%)]" />
                        <span className="flex min-w-0 flex-1 flex-col">
                            <strong className="text-[0.7rem] font-extrabold leading-[1.25]">
                                {palette.label}
                            </strong>
                            <small className="text-[0.6rem] text-ed-muted">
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
        <main id="main-content" tabIndex={-1} className="min-h-[70vh]">
            <section className="relative overflow-hidden border-b border-ed-line bg-ed-surface bg-[repeating-linear-gradient(to_bottom,transparent_0,transparent_39px,color-mix(in_srgb,var(--line)_30%,transparent)_39px,color-mix(in_srgb,var(--line)_30%,transparent)_40px)] pt-[68px] pb-[82px] after:absolute after:inset-y-0 after:left-[max(18px,calc((100vw-1180px)/2-24px))] after:w-px after:bg-[color-mix(in_srgb,var(--primary)_45%,transparent)] after:content-[''] max-sm:pt-[44px] max-sm:pb-[58px]">
                <div className="relative z-[1] mx-auto w-[min(1180px,calc(100%-48px))] max-sm:w-[min(100%-28px,1180px)]">
                    <Link
                        href="/"
                        className="mb-[44px] inline-flex items-center gap-[7px] text-[0.76rem] font-[750] text-ed-muted transition-[color,gap] duration-[160ms] hover:gap-[10px] hover:text-ed-primary max-sm:mb-8"
                    >
                        <ArrowLeft size={15} /> Back to the desk
                    </Link>
                    <h1 className="m-0 max-w-[920px] font-editorial text-[clamp(3.6rem,7vw,6rem)] font-normal leading-[0.92] tracking-[-0.032em] [text-wrap:balance] max-sm:text-[clamp(3rem,14vw,4.2rem)]">
                        Everything you need to keep{" "}
                        <em className="font-normal text-ed-primary">
                            a good thought.
                        </em>
                    </h1>
                    <p className="mt-[26px] max-w-[60ch] text-[1.02rem] leading-[1.72] text-ed-ink-soft">
                        No editor tricks, no productivity theatre. These are the four
                        moves that make Eton Note feel like a real study desk.
                    </p>
                </div>
            </section>

            <div className="mx-auto w-[min(1180px,calc(100%-48px))] pt-9 pb-[110px] max-sm:w-[min(100%-28px,1180px)] max-sm:pb-[62px]">
                {features.map((feature, index) => (
                    <section
                        className="grid grid-cols-[minmax(0,0.86fr)_minmax(0,1.14fr)] items-center gap-[clamp(48px,8vw,108px)] border-b border-ed-line py-[86px] scroll-mt-24 max-[900px]:grid-cols-1 max-[900px]:gap-[42px] max-sm:py-[58px]"
                        id={feature.id}
                        key={feature.id}
                    >
                        <div
                            className={
                                index % 2 === 1
                                    ? "order-2 max-[900px]:order-none"
                                    : undefined
                            }
                        >
                            <div className="inline-flex items-center gap-[10px] text-[0.7rem] font-extrabold uppercase tracking-[0.1em] text-ed-muted">
                                <span className="inline-flex size-[31px] items-center justify-center rounded-full border border-ed-line-strong font-editorial text-[0.86rem] font-normal tracking-[0] text-ed-primary">
                                    {feature.number}
                                </span>{" "}
                                {feature.title}
                            </div>
                            <h2 className="mt-[22px] mb-0 font-editorial text-[clamp(2.7rem,4.4vw,4.05rem)] font-normal leading-[0.98] tracking-[-0.027em] [text-wrap:balance]">
                                {feature.heading}
                            </h2>
                            <p className="mt-[22px] leading-[1.75] text-ed-ink-soft">
                                {feature.copy}
                            </p>
                            <ul className="mt-[25px] mb-[28px] grid list-none gap-[11px] p-0">
                                {feature.points.map((point) => (
                                    <li
                                        key={point}
                                        className="flex items-start gap-[10px] text-[0.84rem] font-semibold leading-[1.5] text-ed-ink-soft"
                                    >
                                        <Check
                                            size={15}
                                            strokeWidth={2.6}
                                            className="mt-0.5 shrink-0 text-ed-teal"
                                        />{" "}
                                        {point}
                                    </li>
                                ))}
                            </ul>
                            <Link
                                href={feature.link.href}
                                className="inline-flex flex-none items-center gap-[7px] border-b border-ed-line-strong py-1 text-[0.77rem] font-extrabold text-ed-ink transition-[color,border-color,gap] duration-[160ms] hover:gap-[10px] hover:border-ed-primary hover:text-ed-primary"
                            >
                                {feature.link.label} <ArrowRight size={16} />
                            </Link>
                        </div>
                        <FeatureVisual id={feature.id} />
                    </section>
                ))}
            </div>

            <section className="border-t border-ed-line bg-ed-surface pt-[68px] pb-[76px]">
                <div className="mx-auto flex w-[min(1180px,calc(100%-48px))] items-center justify-between gap-[30px] max-sm:w-[min(100%-28px,1180px)] max-sm:flex-col max-sm:items-start">
                    <h2 className="m-0 font-editorial text-[clamp(2.5rem,4.5vw,4rem)] font-normal leading-[0.98] tracking-[-0.025em]">
                        Enough reading.{" "}
                        <em className="font-normal text-ed-primary">Try the desk.</em>
                    </h2>
                    <EditorialSignInButton className="inline-flex min-h-[52px] w-auto items-center justify-center gap-[9px] rounded-full border border-transparent bg-ed-primary px-[26px] text-[0.9375rem] font-[750] leading-none tracking-[-0.01em] text-ed-on-primary shadow-[0_10px_24px_-18px_color-mix(in_srgb,var(--primary)_80%,transparent)] transition-[transform,background-color,border-color,color,box-shadow] duration-[180ms] [transition-timing-function:cubic-bezier(0.2,0.8,0.2,1)] hover:-translate-y-px hover:bg-ed-primary-hover active:translate-y-0 disabled:opacity-[0.48] max-sm:w-full">
                        Continue with Google <ArrowRight size={17} />
                    </EditorialSignInButton>
                </div>
            </section>
        </main>
    );
}
