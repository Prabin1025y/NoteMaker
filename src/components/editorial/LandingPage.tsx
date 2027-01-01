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

const containerClass =
    "mx-auto w-[min(1180px,calc(100%_-_48px))] max-[640px]:w-[min(100%_-_28px,1180px)]";

const buttonBase =
    "inline-flex items-center justify-center gap-[9px] rounded-full border font-[750] leading-none tracking-[-0.01em] [transition:transform_180ms_cubic-bezier(0.2,0.8,0.2,1),background-color_180ms_ease,border-color_180ms_ease,color_180ms_ease,box-shadow_180ms_ease]";

const statusDotClass =
    "inline-block size-[7px] flex-none rounded-full bg-ed-teal [box-shadow:0_0_0_3px_color-mix(in_srgb,var(--teal)_16%,transparent)]";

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
            <section
                className="relative pb-[60px] pt-[72px] max-[900px]:pt-[52px] max-[640px]:pb-[42px] max-[640px]:pt-10"
                id="desk"
            >
                <div
                    className="pointer-events-none absolute bottom-0 right-[2.5%] top-0 w-[min(42vw,620px)] opacity-[0.68] [background-image:repeating-linear-gradient(to_bottom,transparent_0,transparent_35px,color-mix(in_srgb,var(--line)_78%,transparent)_35px,color-mix(in_srgb,var(--line)_78%,transparent)_36px)] [border-left:1px_solid_color-mix(in_srgb,var(--primary)_45%,transparent)] [mask-image:linear-gradient(to_bottom,transparent_1%,black_16%,black_82%,transparent_99%)] max-[900px]:right-[-18%] max-[900px]:w-[70vw]"
                    aria-hidden="true"
                >
                    <span className="absolute left-0 top-[22%] size-[7px] rounded-full bg-ed-primary [transform:translateX(-4px)]" />
                    <span className="absolute bottom-[24%] left-0 size-[7px] rounded-full bg-ed-primary [transform:translateX(-4px)]" />
                </div>
                <div
                    className={`${containerClass} relative z-[1] grid grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)] items-center gap-[clamp(36px,5vw,74px)] max-[1080px]:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] max-[1080px]:gap-[34px] max-[900px]:grid-cols-1 max-[900px]:gap-9`}
                >
                    <div className="relative z-[2] pb-[18px] max-[900px]:max-w-[680px]">
                        <h1 className="m-0 max-w-[660px] font-editorial text-[clamp(4rem,6.35vw,5.85rem)] font-normal leading-[0.91] tracking-[-0.032em] [text-wrap:balance] max-[900px]:text-[clamp(3.8rem,11.5vw,5.6rem)] max-[640px]:text-[clamp(3.25rem,16vw,4.7rem)] max-[640px]:leading-[0.93]">
                            Your best thinking,
                            <span className="relative inline-block whitespace-nowrap">
                                <span
                                    className="absolute bottom-[0.08em] left-[-0.04em] right-[-0.06em] z-0 h-[0.31em] rounded-[4px_10px_5px_3px] bg-ed-accent opacity-[0.86] [transform:rotate(-1.5deg)]"
                                    aria-hidden="true"
                                />
                                <em className="relative z-[1] font-normal text-ed-primary">
                                    bound
                                </em>
                            </span>{" "}
                            to happen.
                        </h1>
                        <p className="mb-0 mt-7 max-w-[54ch] text-[clamp(1rem,1.25vw,1.1rem)] leading-[1.72] text-ed-ink-soft max-[640px]:mt-[22px] max-[640px]:text-[0.98rem]">
                            Eton Note is a warm, fast study workspace for the lecture
                            you just heard, the paper you are halfway through, and the
                            idea you do not want to lose.
                        </p>
                        <div className="mt-8 flex flex-wrap items-center gap-[10px] max-[640px]:mt-[26px] max-[640px]:flex-col max-[640px]:items-stretch">
                            <EditorialSignInButton
                                className={`${buttonBase} min-h-[52px] border-transparent bg-ed-primary px-[26px] text-[0.9375rem] text-ed-on-primary [box-shadow:0_10px_24px_-18px_color-mix(in_srgb,var(--primary)_80%,transparent)] enabled:hover:[transform:translateY(-1px)] enabled:hover:bg-ed-primary-hover enabled:active:[transform:translateY(0)] disabled:opacity-[0.48] max-[640px]:w-full`}
                            >
                                Start for free <ArrowRight size={17} />
                            </EditorialSignInButton>
                            <a
                                href="#features"
                                className={`${buttonBase} group min-h-[52px] border-transparent bg-transparent px-[14px] text-[0.9375rem] text-ed-ink-soft hover:[transform:translateY(-1px)] hover:bg-ed-surface-3 hover:text-ed-ink active:[transform:translateY(0)] max-[640px]:w-full`}
                            >
                                Explore the editor{" "}
                                <ArrowDown
                                    size={16}
                                    className="[transition:transform_180ms_ease] group-hover:[transform:translateY(3px)]"
                                />
                            </a>
                        </div>
                        {/* <div
                            className="mt-[27px] flex flex-wrap gap-x-[18px] gap-y-2 text-[0.72rem] font-[650] text-ed-muted max-[640px]:mt-5 max-[640px]:flex-col max-[640px]:items-start"
                            aria-label="Eton Note assurances"
                        >
                            <span className="inline-flex items-center gap-[6px] [&_svg]:text-ed-teal [&_svg]:[stroke-width:2.6]">
                                <Check size={14} /> No setup
                            </span>
                            <span className="inline-flex items-center gap-[6px] [&_svg]:text-ed-teal [&_svg]:[stroke-width:2.6]">
                                <Check size={14} /> Free to start
                            </span>
                            <span className="inline-flex items-center gap-[6px] [&_svg]:text-ed-teal [&_svg]:[stroke-width:2.6]">
                                <Check size={14} /> Private by default
                            </span>
                        </div> */}
                    </div>

                    <div className="relative min-h-[570px] pl-6 pr-[26px] pb-[54px] pt-7 [perspective:1000px] [animation:editorial-hero-settle_850ms_cubic-bezier(0.16,1,0.3,1)_80ms_both] max-[1080px]:min-h-[500px] max-[1080px]:px-4 max-[900px]:mx-auto max-[900px]:min-h-0 max-[900px]:w-[min(100%,650px)] max-[900px]:pb-[54px] max-[640px]:px-[6px] max-[640px]:pb-[58px] max-[640px]:pt-6">
                        <div
                            className="absolute bottom-[24px] left-[18px] right-[4px] top-[22px] z-0 rounded-[30px] border border-ed-line bg-ed-surface-3 [background-image:radial-gradient(color-mix(in_srgb,var(--ink)_14%,transparent)_1px,transparent_1px)] [background-size:19px_19px] [transform:rotate(1.8deg)] max-[640px]:bottom-[24px] max-[640px]:left-[2px] max-[640px]:right-[-4px] max-[640px]:top-[18px] max-[640px]:rounded-[22px]"
                            aria-hidden="true"
                        />
                        <div
                            className="absolute left-14 top-2 z-[5] flex items-end gap-1 max-[640px]:left-7 max-[640px]:top-[5px]"
                            aria-hidden="true"
                        >
                            <span className="inline-flex h-[34px] items-center rounded-t-[11px] border border-b-0 [border-color:color-mix(in_srgb,var(--ink)_18%,transparent)] bg-[var(--folder-1)] px-4 text-[0.67rem] font-extrabold tracking-[0.02em] text-[#231e16] [transform:translateY(4px)] max-[640px]:h-[30px] max-[640px]:px-[11px] max-[640px]:text-[0.58rem]">
                                Memory
                            </span>
                            <span className="inline-flex h-[34px] items-center rounded-t-[11px] border border-b-0 [border-color:color-mix(in_srgb,var(--ink)_18%,transparent)] bg-[var(--folder-2)] px-4 text-[0.67rem] font-extrabold tracking-[0.02em] text-[#231e16] [transform:translateY(1px)] max-[640px]:h-[30px] max-[640px]:px-[11px] max-[640px]:text-[0.58rem]">
                                Thesis
                            </span>
                            <span className="inline-flex h-[34px] w-[38px] items-center justify-center rounded-t-[11px] border border-b-0 [border-color:color-mix(in_srgb,var(--ink)_18%,transparent)] bg-[var(--folder-3)] px-0 text-base font-extrabold tracking-[0.02em] text-[#231e16] max-[640px]:h-[30px]">
                                +
                            </span>
                        </div>
                        <div className="relative z-[2] mb-0 ml-2 mr-4 mt-[38px] max-[640px]:ml-1 max-[640px]:mr-1 max-[640px]:mt-[34px]">
                            <div
                                className="absolute inset-0 rounded-[8px_18px_18px_8px] bg-ed-surface-3 [transform:rotate(-5deg)_translate(-8px,7px)]"
                                aria-hidden="true"
                            />
                            <div
                                className="absolute inset-0 rounded-[8px_18px_18px_8px] bg-ed-surface [transform:rotate(3.8deg)_translate(8px,4px)]"
                                aria-hidden="true"
                            />
                            <div
                                className="group relative z-[2] block overflow-hidden rounded-[6px_18px_18px_6px] bg-ed-surface-2 [box-shadow:0_2px_0_color-mix(in_srgb,var(--ink)_10%,transparent),0_34px_54px_-34px_color-mix(in_srgb,var(--ink)_65%,transparent)] [transform:rotate(-1.6deg)] [transition:transform_320ms_cubic-bezier(0.2,0.8,0.2,1),box-shadow_320ms_ease] hover:[box-shadow:0_3px_0_color-mix(in_srgb,var(--ink)_10%,transparent),0_42px_66px_-34px_color-mix(in_srgb,var(--ink)_68%,transparent)] hover:[transform:rotate(-0.6deg)_translateY(-6px)] focus-visible:[box-shadow:0_3px_0_color-mix(in_srgb,var(--ink)_10%,transparent),0_42px_66px_-34px_color-mix(in_srgb,var(--ink)_68%,transparent)] focus-visible:[transform:rotate(-0.6deg)_translateY(-6px)]"
                                // href="/sample-note.svg"
                                // target="_blank"
                                // rel="noreferrer"
                                // aria-label="Open the full-size sample note in a new tab"
                            >
                                {/* eslint-disable-next-line @next/next/no-img-element */}
                                <img
                                    src="/sample-note.svg"
                                    alt="Illustrated sample note titled How memory sticks, with highlighted passages and a revision checklist"
                                    width={1400}
                                    height={1000}
                                    className="block h-auto w-full"
                                />
                                {/* <span className="absolute bottom-[18px] right-[18px] inline-flex items-center gap-[6px] rounded-full bg-ed-ink px-[13px] py-[9px] text-[0.68rem] font-extrabold text-ed-bg [box-shadow:0_12px_24px_-16px_rgba(0,0,0,0.55)] [transition:transform_180ms_ease] group-hover:[transform:translateY(-2px)] max-[640px]:bottom-[10px] max-[640px]:right-[10px] max-[640px]:px-[10px] max-[640px]:py-[7px] max-[640px]:text-[0.6rem]">
                                    Full-size sample <ArrowUpRight size={15} />
                                </span> */}
                            </div>
                        </div>
                        <div
                            className="absolute bottom-[30px] right-[-8px] z-[4] flex min-h-[118px] w-[190px] flex-col gap-[9px] rounded-[5px_17px_5px_17px] bg-ed-accent px-5 py-[18px] [font-family:var(--font-caveat),cursive] text-[1.32rem] font-semibold leading-[1.05] text-ed-accent-ink [box-shadow:0_20px_34px_-24px_rgba(25,20,12,0.65)] [transform:rotate(4.5deg)] [&>svg]:[transform:rotate(-12deg)] max-[1080px]:right-[-2px] max-[1080px]:w-[166px] max-[1080px]:text-[1.16rem] max-[640px]:bottom-6 max-[640px]:min-h-[92px] max-[640px]:right-[2px] max-[640px]:w-[148px] max-[640px]:px-[15px] max-[640px]:py-[13px] max-[640px]:text-[1.02rem]"
                            aria-hidden="true"
                        >
                            <Pin size={15} />
                            <span>Pin the question, not just the answer.</span>
                        </div>
                        {/* <div
                            className="absolute right-[-9px] top-[72px] z-[4] inline-flex items-center gap-2 rounded-full border border-ed-line bg-ed-surface-2 px-3 py-[9px] text-[0.68rem] font-[750] text-ed-ink-soft [box-shadow:0_12px_24px_-18px_color-mix(in_srgb,var(--ink)_50%,transparent)] [transform:rotate(2deg)] max-[1080px]:right-0 max-[640px]:right-0 max-[640px]:top-[50px] max-[640px]:px-[9px] max-[640px]:py-[7px] max-[640px]:text-[0.6rem]"
                            aria-hidden="true"
                        >
                            <span className={statusDotClass} /> 6 blocks &middot; 2 hr
                            ago
                        </div> */}
                    </div>
                </div>

                <div
                    className="absolute bottom-[14px] right-[6%] z-[3] flex items-start gap-0.5 [font-family:var(--font-caveat),cursive] text-[1.05rem] font-semibold text-ed-muted [transform:rotate(-2deg)] max-[900px]:hidden"
                    aria-hidden="true"
                >
                    <span>Every page you turn is a step closer to your dreams.</span>
                    <svg viewBox="0 0 110 34" fill="none" className="mt-[13px] w-[72px] text-ed-primary">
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

            <section
                className="group overflow-hidden border-y border-ed-ink bg-ed-ink text-ed-bg [transform:rotate(-0.7deg)_scale(1.015)]"
                aria-label="What Eton Note helps you do"
            >
                <div className="flex w-max items-center gap-[26px] py-4 font-editorial text-[clamp(1.25rem,2vw,1.65rem)] italic whitespace-nowrap [animation:desk-marquee_30s_linear_infinite] group-hover:[animation-play-state:paused]">
                    <span>Catch the lecture</span>
                    <i
                        className="inline-block size-[9px] flex-none rounded-[2px] bg-ed-accent [transform:rotate(45deg)]"
                        aria-hidden="true"
                    />
                    <span>Keep the question</span>
                    <i
                        className="inline-block size-[9px] flex-none rounded-[2px] bg-ed-accent [transform:rotate(45deg)]"
                        aria-hidden="true"
                    />
                    <span>Find it before the exam</span>
                    <i
                        className="inline-block size-[9px] flex-none rounded-[2px] bg-ed-accent [transform:rotate(45deg)]"
                        aria-hidden="true"
                    />
                    <span>Catch the lecture</span>
                    <i
                        className="inline-block size-[9px] flex-none rounded-[2px] bg-ed-accent [transform:rotate(45deg)]"
                        aria-hidden="true"
                    />
                    <span>Keep the question</span>
                    <i
                        className="inline-block size-[9px] flex-none rounded-[2px] bg-ed-accent [transform:rotate(45deg)]"
                        aria-hidden="true"
                    />
                    <span>Find it before the exam</span>
                    <i
                        className="inline-block size-[9px] flex-none rounded-[2px] bg-ed-accent [transform:rotate(45deg)]"
                        aria-hidden="true"
                    />
                </div>
            </section>

            <section
                className="px-0 pb-[146px] pt-[132px] max-[900px]:pb-[106px] max-[900px]:pt-24"
                id="features"
            >
                <div className={containerClass}>
                    <div className="flex items-end justify-between gap-9 border-b border-ed-line-strong pb-[42px] max-[900px]:flex-col max-[900px]:items-start">
                        <h2 className="m-0 max-w-[770px] font-editorial text-[clamp(3.15rem,5.8vw,5.2rem)] font-normal leading-[0.96] tracking-[-0.03em] [text-wrap:balance] max-[640px]:text-[clamp(2.85rem,13vw,3.7rem)]">
                            A study desk that remembers <em className="font-normal text-ed-primary">how you think.</em>
                        </h2>
                        <Link
                            href="/features"
                            className="inline-flex flex-none items-center gap-[7px] border-b border-ed-line-strong py-1 text-[0.77rem] font-extrabold text-ed-ink [transition:color_160ms_ease,border-color_160ms_ease,gap_160ms_ease] hover:gap-[10px] hover:border-ed-primary hover:text-ed-primary"
                        >
                            See every feature <ArrowUpRight size={16} />
                        </Link>
                    </div>

                    <div className="mt-[118px] grid grid-cols-[minmax(0,0.82fr)_minmax(0,1.18fr)] items-center gap-[clamp(48px,8vw,110px)] max-[900px]:mt-[86px] max-[900px]:grid-cols-1 max-[900px]:gap-[42px] max-[640px]:mt-[70px]">
                        <div className="max-w-[500px] max-[900px]:max-w-[610px]">
                            <div className="inline-flex items-center gap-[10px] text-[0.7rem] font-extrabold uppercase tracking-[0.1em] text-ed-muted">
                                <span className="inline-flex size-[31px] items-center justify-center rounded-full border border-ed-line-strong font-editorial text-[0.86rem] font-normal tracking-normal text-ed-primary">
                                    01
                                </span>{" "}
                                Capture
                            </div>
                            <h3 className="mb-0 mt-[22px] font-editorial text-[clamp(2.5rem,4vw,3.7rem)] font-normal leading-[0.99] tracking-[-0.025em] [text-wrap:balance]">
                                Get it down before the thought moves on.
                            </h3>
                            <p className="mb-[25px] mt-[22px] text-[0.96rem] leading-[1.75] text-ed-ink-soft">
                                Start with a title or nothing at all. Eton Note keeps
                                the entry light, so a lecture note and a two-line
                                reminder feel equally welcome.
                            </p>
                            <Link
                                href="/features#capture"
                                className="inline-flex flex-none items-center gap-[7px] border-b border-ed-line-strong py-1 text-[0.77rem] font-extrabold text-ed-ink [transition:color_160ms_ease,border-color_160ms_ease,gap_160ms_ease] hover:gap-[10px] hover:border-ed-primary hover:text-ed-primary"
                            >
                                Explore capture <ArrowRight size={16} />
                            </Link>
                        </div>
                        <div
                            className="relative overflow-hidden rounded-[22px] border border-ed-line bg-ed-surface-2 [transform:rotate(1deg)]"
                            aria-label="Create note dialog preview"
                        >
                            <div className="grid grid-cols-[1fr_auto_1fr] items-center border-b border-ed-line bg-ed-surface px-[18px] py-[14px] text-[0.67rem] font-[750] uppercase tracking-[0.04em] text-ed-muted">
                                <span className="inline-flex gap-[5px]">
                                    <i className="size-[7px] rounded-full bg-ed-coral" />
                                    <i className="size-[7px] rounded-full bg-ed-mustard" />
                                    <i className="size-[7px] rounded-full bg-ed-teal" />
                                </span>
                                <span>New note</span>
                                <span className="inline-flex h-[22px] items-center justify-self-end rounded-[6px] border border-ed-line bg-ed-surface-3 px-[6px] text-[0.65rem] font-extrabold tracking-[0.02em] text-ed-muted">
                                    Ctrl &#8629;
                                </span>
                            </div>
                            <div className="grid gap-[21px] px-[34px] pb-[30px] pt-8 [background-image:repeating-linear-gradient(to_bottom,transparent_0,transparent_35px,color-mix(in_srgb,var(--line)_46%,transparent)_35px,color-mix(in_srgb,var(--line)_46%,transparent)_36px)] max-[640px]:px-[19px] max-[640px]:pb-[22px] max-[640px]:pt-[23px]">
                                <label className="text-[0.7rem] font-extrabold uppercase tracking-[0.035em] text-ed-ink-soft">
                                    Title{" "}
                                    <span className="font-[650] normal-case tracking-normal text-ed-muted">
                                        optional
                                    </span>
                                    <div className="mt-2 rounded-[11px] border border-ed-line-strong bg-ed-surface-2 px-[14px] py-[13px] text-[0.86rem] font-[650] leading-[1.5] tracking-normal normal-case text-ed-ink after:ml-0.5 after:inline-block after:h-[1em] after:w-px after:align-[-2px] after:bg-ed-primary after:content-[''] after:[animation:caret_1s_steps(1)_infinite]">
                                        The spacing effect, in my own words
                                    </div>
                                </label>
                                <label className="text-[0.7rem] font-extrabold uppercase tracking-[0.035em] text-ed-ink-soft">
                                    A line to remember it by
                                    <div className="mt-2 min-h-[88px] rounded-[11px] border border-ed-line-strong bg-ed-surface-2 text-[0.86rem] font-[550] leading-[1.5] tracking-normal normal-case text-ed-ink-soft">
                                        Why a short review tonight is worth more than
                                        another hour on Sunday.
                                    </div>
                                </label>
                                <div className="flex items-center justify-between gap-4 max-[640px]:flex-col max-[640px]:items-start">
                                    <span className="inline-flex items-center gap-[6px] rounded-full bg-ed-surface-3 px-[10px] py-[7px] text-[0.68rem] font-[750] text-ed-ink-soft">
                                        <Folder size={13} /> Cognitive Psych
                                    </span>
                                    <span className="inline-flex items-center gap-[6px] rounded-full bg-ed-primary px-[13px] py-[9px] text-[0.68rem] font-extrabold text-ed-on-primary">
                                        Create note <ArrowRight size={13} />
                                    </span>
                                </div>
                            </div>
                            <span
                                className="absolute bottom-7 right-[22%] w-6 text-ed-ink [filter:drop-shadow(0_3px_3px_rgba(0,0,0,0.22))] [animation:cursor-drift_3.8s_ease-in-out_infinite] max-[640px]:right-[17%]"
                                aria-hidden="true"
                            >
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

                    <div className="mt-[118px] grid grid-cols-[minmax(0,1.16fr)_minmax(0,0.84fr)] items-center gap-[clamp(48px,8vw,110px)] max-[900px]:mt-[86px] max-[900px]:grid-cols-1 max-[900px]:gap-[42px] max-[640px]:mt-[70px]">
                        <div
                            className="relative min-h-[480px] overflow-hidden rounded-[22px] border border-ed-line bg-ed-surface-3 px-11 pb-7 pt-[82px] [background-image:radial-gradient(color-mix(in_srgb,var(--ink)_13%,transparent)_1px,transparent_1px)] [background-size:18px_18px] [transform:rotate(-1deg)] max-[640px]:min-h-0 max-[640px]:px-5 max-[640px]:pb-6 max-[640px]:pt-[68px]"
                            aria-label="Folder organization preview"
                        >
                            <div className="grid grid-cols-2 items-end gap-x-6 gap-y-9 max-[640px]:gap-x-3 max-[640px]:gap-y-[34px]">
                                <div className="relative flex min-h-[150px] flex-col justify-end gap-1 rounded-[5px_16px_16px_16px] bg-[var(--folder-1)] px-[22px] pb-5 pt-[22px] text-[#261e15] [box-shadow:0_18px_24px_-22px_rgba(25,19,10,0.55)] [transition:transform_220ms_cubic-bezier(0.2,0.8,0.2,1)] [transform:rotate(-1.5deg)] hover:[transform:translateY(-5px)_rotate(-1deg)] max-[640px]:min-h-[125px] max-[640px]:px-[15px] max-[640px]:pb-4 max-[640px]:pt-[18px]">
                                    <span className="absolute left-0 top-[-23px] min-w-[96px] rounded-t-[11px] bg-inherit px-[14px] py-[5px] text-[0.6rem] font-extrabold uppercase tracking-[0.08em]">
                                        Favourite
                                    </span>
                                    <Star size={16} fill="currentColor" />
                                    <strong className="font-editorial text-[1.38rem] font-normal leading-[1.05] max-[640px]:text-[1.12rem]">
                                        Cognitive Psych
                                    </strong>
                                    <small className="text-[0.67rem] font-extrabold">
                                        3 notes
                                    </small>
                                </div>
                                <div className="relative flex min-h-[150px] flex-col justify-end gap-1 rounded-[5px_16px_16px_16px] bg-[var(--folder-2)] px-[22px] pb-5 pt-[22px] text-[#261e15] [box-shadow:0_18px_24px_-22px_rgba(25,19,10,0.55)] [transition:transform_220ms_cubic-bezier(0.2,0.8,0.2,1)] [transform:translateY(-12px)_rotate(1.6deg)] hover:[transform:translateY(-5px)_rotate(-1deg)] max-[640px]:min-h-[125px] max-[640px]:px-[15px] max-[640px]:pb-4 max-[640px]:pt-[18px]">
                                    <span className="absolute left-0 top-[-23px] min-w-[96px] rounded-t-[11px] bg-inherit px-[14px] py-[5px] text-[0.6rem] font-extrabold uppercase tracking-[0.08em]">
                                        Favourite
                                    </span>
                                    <Star size={16} fill="currentColor" />
                                    <strong className="font-editorial text-[1.38rem] font-normal leading-[1.05] max-[640px]:text-[1.12rem]">
                                        Thesis Notes
                                    </strong>
                                    <small className="text-[0.67rem] font-extrabold">
                                        2 notes
                                    </small>
                                </div>
                                <div className="relative flex min-h-[150px] flex-col justify-end gap-1 rounded-[5px_16px_16px_16px] bg-[var(--folder-3)] px-[22px] pb-5 pt-[22px] text-[#261e15] [box-shadow:0_18px_24px_-22px_rgba(25,19,10,0.55)] [transition:transform_220ms_cubic-bezier(0.2,0.8,0.2,1)] [transform:translateY(6px)_rotate(1deg)] hover:[transform:translateY(-5px)_rotate(-1deg)] max-[640px]:min-h-[125px] max-[640px]:px-[15px] max-[640px]:pb-4 max-[640px]:pt-[18px]">
                                    <Folder size={16} />
                                    <strong className="font-editorial text-[1.38rem] font-normal leading-[1.05] max-[640px]:text-[1.12rem]">
                                        Reading Queue
                                    </strong>
                                    <small className="text-[0.67rem] font-extrabold">
                                        2 notes
                                    </small>
                                </div>
                                <div className="relative flex min-h-[150px] flex-col justify-end gap-1 rounded-[5px_16px_16px_16px] bg-[var(--folder-4)] px-[22px] pb-5 pt-[22px] text-[#261e15] [box-shadow:0_18px_24px_-22px_rgba(25,19,10,0.55)] [transition:transform_220ms_cubic-bezier(0.2,0.8,0.2,1)] [transform:rotate(-1.2deg)] hover:[transform:translateY(-5px)_rotate(-1deg)] max-[640px]:min-h-[125px] max-[640px]:px-[15px] max-[640px]:pb-4 max-[640px]:pt-[18px]">
                                    <Folder size={16} />
                                    <strong className="font-editorial text-[1.38rem] font-normal leading-[1.05] max-[640px]:text-[1.12rem]">
                                        Inbox
                                    </strong>
                                    <small className="text-[0.67rem] font-extrabold">
                                        1 note
                                    </small>
                                </div>
                            </div>
                            <div className="mt-12 flex items-center gap-[9px] text-[0.72rem] font-bold text-ed-ink-soft">
                                <span className={statusDotClass} /> Folders sort
                                themselves: favourites first, then A-Z.
                            </div>
                        </div>
                        <div className="max-w-[500px] max-[900px]:max-w-[610px]">
                            <div className="inline-flex items-center gap-[10px] text-[0.7rem] font-extrabold uppercase tracking-[0.1em] text-ed-muted">
                                <span className="inline-flex size-[31px] items-center justify-center rounded-full border border-ed-line-strong font-editorial text-[0.86rem] font-normal tracking-normal text-ed-primary">
                                    02
                                </span>{" "}
                                Organize
                            </div>
                            <h3 className="mb-0 mt-[22px] font-editorial text-[clamp(2.5rem,4vw,3.7rem)] font-normal leading-[0.99] tracking-[-0.025em] [text-wrap:balance]">
                                Folders that feel like shelves, not filing cabinets.
                            </h3>
                            <p className="mb-[25px] mt-[22px] text-[0.96rem] leading-[1.75] text-ed-ink-soft">
                                Keep a few living collections for the subjects you
                                return to. Mark the active ones as favourites, create a
                                new shelf inline, and let the rest stay simple.
                            </p>
                            <Link
                                href="/features#organize"
                                className="inline-flex flex-none items-center gap-[7px] border-b border-ed-line-strong py-1 text-[0.77rem] font-extrabold text-ed-ink [transition:color_160ms_ease,border-color_160ms_ease,gap_160ms_ease] hover:gap-[10px] hover:border-ed-primary hover:text-ed-primary"
                            >
                                Explore folders <ArrowRight size={16} />
                            </Link>
                        </div>
                    </div>

                    <div className="mt-[118px] grid grid-cols-[minmax(0,0.82fr)_minmax(0,1.18fr)] items-center gap-[clamp(48px,8vw,110px)] max-[900px]:mt-[86px] max-[900px]:grid-cols-1 max-[900px]:gap-[42px] max-[640px]:mt-[70px]">
                        <div className="max-w-[500px] max-[900px]:max-w-[610px]">
                            <div className="inline-flex items-center gap-[10px] text-[0.7rem] font-extrabold uppercase tracking-[0.1em] text-ed-muted">
                                <span className="inline-flex size-[31px] items-center justify-center rounded-full border border-ed-line-strong font-editorial text-[0.86rem] font-normal tracking-normal text-ed-primary">
                                    03
                                </span>{" "}
                                Return
                            </div>
                            <h3 className="mb-0 mt-[22px] font-editorial text-[clamp(2.5rem,4vw,3.7rem)] font-normal leading-[0.99] tracking-[-0.025em] [text-wrap:balance]">
                                Find the thought, not just the file.
                            </h3>
                            <p className="mb-[25px] mt-[22px] text-[0.96rem] leading-[1.75] text-ed-ink-soft">
                                Search titles and descriptions, sort by what changed
                                lately, pin the questions you are still working on, and
                                favourite the notes that keep paying off.
                            </p>
                            <Link
                                href="/features#return"
                                className="inline-flex flex-none items-center gap-[7px] border-b border-ed-line-strong py-1 text-[0.77rem] font-extrabold text-ed-ink [transition:color_160ms_ease,border-color_160ms_ease,gap_160ms_ease] hover:gap-[10px] hover:border-ed-primary hover:text-ed-primary"
                            >
                                Explore finding notes <ArrowRight size={16} />
                            </Link>
                        </div>
                        <div
                            className="relative overflow-hidden rounded-[22px] border border-ed-line bg-ed-surface-2 p-7 [background-image:repeating-linear-gradient(to_bottom,transparent_0,transparent_41px,color-mix(in_srgb,var(--line)_38%,transparent)_41px,color-mix(in_srgb,var(--line)_38%,transparent)_42px)] [transform:rotate(0.8deg)] max-[640px]:p-[18px]"
                            aria-label="Search and sorting preview"
                        >
                            <div className="flex items-center gap-[10px] rounded-[13px] border border-ed-line-strong bg-ed-surface-2 px-[15px] py-[13px] text-[0.86rem] font-bold text-ed-ink-soft">
                                <Search size={18} />
                                <span>memory</span>
                                <span className="ml-auto text-[0.67rem] font-bold text-ed-muted">
                                    2 notes
                                </span>
                            </div>
                            <div className="mt-[14px] grid grid-cols-[42px_minmax(0,1fr)_34px] items-center gap-[13px] rounded-[14px] border border-ed-line bg-ed-surface-2 p-[15px] max-[640px]:grid-cols-[36px_minmax(0,1fr)_30px] max-[640px]:gap-[9px] max-[640px]:p-3">
                                <span className="inline-flex size-[42px] items-center justify-center rounded-xl bg-[color-mix(in_srgb,var(--coral)_20%,var(--surface-2))] text-ed-primary max-[640px]:size-9">
                                    <Highlighter size={17} />
                                </span>
                                <div>
                                    <strong className="block font-editorial text-[1.18rem] font-normal leading-[1.15] max-[640px]:text-[1.02rem]">
                                        The{" "}
                                        <mark className="rounded-[3px] bg-ed-highlight px-[2px] text-inherit">
                                            memory
                                        </mark>{" "}
                                        curve, explained
                                    </strong>
                                    <small className="mt-[3px] block text-[0.66rem] font-[650] text-ed-muted">
                                        Cognitive Psych &middot; 6 blocks
                                    </small>
                                </div>
                                <span className="inline-flex size-8 items-center justify-center rounded-full bg-ed-surface-3 text-ed-primary">
                                    <Pin size={14} fill="currentColor" />
                                </span>
                            </div>
                            <div className="mt-[14px] grid grid-cols-[42px_minmax(0,1fr)_34px] items-center gap-[13px] rounded-[14px] border border-ed-line bg-ed-surface-2 p-[15px] max-[640px]:grid-cols-[36px_minmax(0,1fr)_30px] max-[640px]:gap-[9px] max-[640px]:p-3">
                                <span className="inline-flex size-[42px] items-center justify-center rounded-xl bg-[color-mix(in_srgb,var(--teal)_18%,var(--surface-2))] text-ed-teal max-[640px]:size-9">
                                    <Star size={17} />
                                </span>
                                <div>
                                    <strong className="block font-editorial text-[1.18rem] font-normal leading-[1.15] max-[640px]:text-[1.02rem]">
                                        Lecture 07 -{" "}
                                        <mark className="rounded-[3px] bg-ed-highlight px-[2px] text-inherit">
                                            Memory
                                        </mark>{" "}
                                        &amp; attention
                                    </strong>
                                    <small className="mt-[3px] block text-[0.66rem] font-[650] text-ed-muted">
                                        Cognitive Psych &middot; 5 blocks
                                    </small>
                                </div>
                                <span className="inline-flex size-8 items-center justify-center rounded-full bg-ed-surface-3 text-ed-mustard">
                                    <Star size={14} fill="currentColor" />
                                </span>
                            </div>
                            <div
                                className="mt-[18px] flex flex-wrap items-center gap-[7px]"
                                aria-hidden="true"
                            >
                                <span className="rounded-full border border-ed-ink bg-ed-ink px-[10px] py-[6px] text-[0.62rem] font-[750] text-ed-bg">
                                    Last edited
                                </span>
                                <span className="rounded-full border border-ed-line bg-ed-surface-2 px-[10px] py-[6px] text-[0.62rem] font-[750] text-ed-muted">
                                    Date created
                                </span>
                                <span className="rounded-full border border-ed-line bg-ed-surface-2 px-[10px] py-[6px] text-[0.62rem] font-[750] text-ed-muted">
                                    Title
                                </span>
                                <b className="rounded-full border border-ed-ink bg-ed-ink px-[10px] py-[6px] text-[0.62rem] font-[750] text-ed-bg">
                                    Grid
                                </b>
                                <b className="rounded-full border border-ed-line bg-ed-surface-2 px-[10px] py-[6px] text-[0.62rem] font-[750] text-ed-muted">
                                    List
                                </b>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section
                className="border-y border-ed-line bg-ed-surface pb-[122px] pt-[116px] max-[640px]:pb-[88px] max-[640px]:pt-[82px]"
                id="rhythm"
            >
                <div
                    className={`${containerClass} grid grid-cols-[minmax(0,0.82fr)_minmax(0,1.18fr)] items-start gap-[clamp(54px,9vw,130px)] max-[900px]:grid-cols-1 max-[900px]:gap-[50px]`}
                >
                    <div className="sticky top-[118px] max-[900px]:static">
                        <h2 className="m-0 max-w-[470px] font-editorial text-[clamp(3rem,5vw,4.6rem)] font-normal leading-[0.95] tracking-[-0.03em] max-[900px]:max-w-[620px] max-[640px]:text-[clamp(2.85rem,13vw,3.7rem)]">
                            A small ritual for <em className="font-normal text-ed-primary">bigger recall.</em>
                        </h2>
                        <p className="mb-0 mt-6 max-w-[44ch] leading-[1.75] text-ed-ink-soft">
                            Eton Note does not ask for a productivity system. It gives
                            your notes three dependable moves: catch, collect, and come
                            back.
                        </p>
                        <span className="mt-9 block max-w-[290px] [font-family:var(--font-caveat),cursive] text-[1.4rem] font-semibold leading-[1.1] text-ed-primary [transform:rotate(-1.5deg)] max-[900px]:max-w-[420px]">
                            The notebook does the remembering, so you can do the thinking.
                        </span>
                    </div>
                    <ol className="m-0 list-none border-t border-ed-line-strong p-0">
                        <li className="grid grid-cols-[68px_minmax(0,1fr)] gap-[22px] border-b border-ed-line pb-[32px] pt-[30px] max-[640px]:grid-cols-[50px_minmax(0,1fr)] max-[640px]:gap-[14px]">
                            <span className="inline-flex size-12 items-center justify-center rounded-full border border-ed-line-strong font-editorial text-[1.55rem] font-normal text-ed-primary [transform:rotate(-4deg)] max-[640px]:size-[42px] max-[640px]:text-[1.3rem]">
                                1
                            </span>
                            <div>
                                <h3 className="mb-2 mt-1 font-editorial text-[clamp(1.55rem,2.2vw,2rem)] font-normal leading-[1.08]">
                                    Empty the lecture onto the page.
                                </h3>
                                <p className="m-0 max-w-[52ch] text-[0.89rem] leading-[1.7] text-ed-muted">
                                    Capture the phrase, the diagram caption, the question
                                    you did not ask. No perfect title required.
                                </p>
                            </div>
                        </li>
                        <li className="grid grid-cols-[68px_minmax(0,1fr)] gap-[22px] border-b border-ed-line pb-[32px] pt-[30px] max-[640px]:grid-cols-[50px_minmax(0,1fr)] max-[640px]:gap-[14px]">
                            <span className="inline-flex size-12 items-center justify-center rounded-full border border-ed-line-strong bg-ed-accent font-editorial text-[1.55rem] font-normal text-ed-accent-ink [transform:rotate(3deg)] max-[640px]:size-[42px] max-[640px]:text-[1.3rem]">
                                2
                            </span>
                            <div>
                                <h3 className="mb-2 mt-1 font-editorial text-[clamp(1.55rem,2.2vw,2rem)] font-normal leading-[1.08]">
                                    Give each idea a place to live.
                                </h3>
                                <p className="m-0 max-w-[52ch] text-[0.89rem] leading-[1.7] text-ed-muted">
                                    Move it into a subject folder now, or keep a simple
                                    Inbox for ideas whose shape is still becoming clear.
                                </p>
                            </div>
                        </li>
                        <li className="grid grid-cols-[68px_minmax(0,1fr)] gap-[22px] border-b border-ed-line pb-[32px] pt-[30px] max-[640px]:grid-cols-[50px_minmax(0,1fr)] max-[640px]:gap-[14px]">
                            <span className="inline-flex size-12 items-center justify-center rounded-full border border-ed-line-strong font-editorial text-[1.55rem] font-normal text-ed-primary [transform:rotate(-4deg)] max-[640px]:size-[42px] max-[640px]:text-[1.3rem]">
                                3
                            </span>
                            <div>
                                <h3 className="mb-2 mt-1 font-editorial text-[clamp(1.55rem,2.2vw,2rem)] font-normal leading-[1.08]">
                                    Pin the open loops. Star the keepers.
                                </h3>
                                <p className="m-0 max-w-[52ch] text-[0.89rem] leading-[1.7] text-ed-muted">
                                    Your home desk lifts the questions you are still
                                    holding close to the top.
                                </p>
                            </div>
                        </li>
                    </ol>
                </div>
            </section>

            <section
                className="px-0 pb-[128px] pt-[118px] max-[900px]:pb-[102px] max-[900px]:pt-[94px]"
                id="details"
            >
                <div className={containerClass}>
                    <div className="mb-[46px] flex items-end justify-between gap-9 max-[900px]:flex-col max-[900px]:items-start">
                        <div>
                            <h2 className="m-0 font-editorial text-[clamp(3rem,5vw,4.7rem)] font-normal leading-[0.95] tracking-[-0.03em] max-[640px]:text-[clamp(2.85rem,13vw,3.7rem)]">
                                Steal a better <em className="font-normal text-ed-primary">study habit.</em>
                            </h2>
                            <p className="mb-0 mt-4 text-ed-muted">
                                Short, practical guides for reading, organizing, and
                                revising with less friction.
                            </p>
                        </div>
                        <Link
                            href="/guides"
                            className={`${buttonBase} min-h-11 border-ed-line-strong bg-ed-surface-2 px-5 text-sm text-ed-ink hover:[transform:translateY(-1px)] hover:border-ed-ink hover:bg-ed-surface active:[transform:translateY(0)]`}
                        >
                            Open the study guides <ArrowUpRight size={16} />
                        </Link>
                    </div>
                    <div className="border-t border-ed-line-strong">
                        {guideRows.map((guide) => (
                            <Link
                                href={`/guides#guide-${guide.number}`}
                                className="grid grid-cols-[64px_minmax(0,1fr)_70px_24px] items-center gap-5 border-b border-ed-line px-3 py-6 [transition:background-color_180ms_ease,padding_180ms_ease] hover:bg-ed-surface-2 hover:px-[22px] max-[640px]:grid-cols-[38px_minmax(0,1fr)_20px] max-[640px]:gap-[11px] max-[640px]:px-1 max-[640px]:py-5"
                                key={guide.number}
                            >
                                <span className="font-editorial text-[1.45rem] text-ed-primary">
                                    {guide.number}
                                </span>
                                <span className="flex min-w-0 flex-col gap-[3px]">
                                    <strong className="font-editorial text-[clamp(1.35rem,2vw,1.8rem)] font-normal leading-[1.12]">
                                        {guide.title}
                                    </strong>
                                    <small className="text-[0.78rem] text-ed-muted">
                                        {guide.detail}
                                    </small>
                                </span>
                                <span className="text-[0.7rem] font-[750] text-ed-muted max-[640px]:hidden">
                                    {guide.time}
                                </span>
                                <ArrowUpRight size={18} />
                            </Link>
                        ))}
                    </div>
                </div>
            </section>

            <section className="bg-ed-primary px-0 py-[54px] text-ed-on-primary max-[640px]:py-11">
                <div
                    className={`${containerClass} flex items-center gap-7 max-[900px]:flex-wrap max-[900px]:items-start`}
                >
                    <div
                        className="inline-flex size-[66px] flex-none items-center justify-center rounded-[18px_18px_18px_5px] bg-ed-accent font-editorial text-[2.7rem] text-ed-accent-ink [transform:rotate(-4deg)] max-[640px]:size-[52px] max-[640px]:text-[2.1rem]"
                        aria-hidden="true"
                    >
                        <span>E</span>
                    </div>
                    <div className="flex-1 max-[900px]:min-w-[calc(100%_-_100px)] max-[640px]:min-w-[calc(100%_-_80px)]">
                        <h2 className="m-0 font-editorial text-[clamp(2.1rem,3.8vw,3.45rem)] font-normal leading-none tracking-[-0.025em]">
                            Your next idea deserves <em className="italic text-inherit">a better page.</em>
                        </h2>
                        <p className="mb-0 mt-2 text-[0.86rem] font-[650]">
                            Continue with Google and create your first note in under a
                            minute.
                        </p>
                    </div>
                    <EditorialSignInButton
                        className={`${buttonBase} min-h-[52px] flex-none border-transparent bg-ed-on-primary px-[26px] text-[0.9375rem] text-ed-primary [box-shadow:none] enabled:hover:[transform:translateY(-1px)] enabled:hover:bg-ed-surface-2 enabled:active:[transform:translateY(0)] disabled:opacity-[0.48] max-[640px]:w-full`}
                    >
                        Create your first note <ArrowRight size={17} />
                    </EditorialSignInButton>
                </div>
            </section>
        </main>
    );
}
