import type { ReactNode } from "react";
import JsonLd from "@/components/seo/JsonLd";
import { LEGAL_DETAILS } from "@/lib/legal";
import {
    absoluteUrl,
    CONTENT_UPDATED_AT,
    SITE_NAME,
    SOCIAL_IMAGE,
} from "@/lib/seo";

export type DocumentSection = { id: string; title: string; content: ReactNode };
type PageLink = { href: string; label: string };

export default function PublicDocument({
    title,
    description,
    path,
    sections,
    draft = false,
    updatedAt = CONTENT_UPDATED_AT,
    breadcrumbs = [{ href: "/", label: "Home" }],
    related = [
        { href: "/guides", label: "Study guides" },
        { href: "/faq", label: "Frequently asked questions" },
    ],
    schemaType = "WebPage",
    schema = {},
}: {
    title: string;
    description: string;
    path: string;
    sections: DocumentSection[];
    draft?: boolean;
    updatedAt?: string;
    breadcrumbs?: PageLink[];
    related?: PageLink[];
    schemaType?:
        | "WebPage"
        | "AboutPage"
        | "ContactPage"
        | "CollectionPage"
        | "Article"
        | "FAQPage";
    schema?: Record<string, unknown>;
}) {
    const crumbs = [...breadcrumbs, { href: path, label: title }];
    const date = new Date(`${updatedAt}T00:00:00Z`).toLocaleDateString("en", {
        year: "numeric",
        month: "long",
        day: "numeric",
        timeZone: "UTC",
    });

    return (
        <main
            id="main-content"
            tabIndex={-1}
            className="min-h-[70vh] pb-10"
        >
            <JsonLd
                data={{
                    "@context": "https://schema.org",
                    "@graph": [
                        {
                            "@type": "BreadcrumbList",
                            "@id": absoluteUrl(`${path}#breadcrumb`),
                            itemListElement: crumbs.map((crumb, index) => ({
                                "@type": "ListItem",
                                position: index + 1,
                                name: crumb.label,
                                item: absoluteUrl(crumb.href),
                            })),
                        },
                        {
                            "@type":
                                schemaType === "Article" ? "WebPage" : schemaType,
                            "@id": absoluteUrl(`${path}#page`),
                            url: absoluteUrl(path),
                            name: title,
                            description,
                            inLanguage: "en",
                            dateModified: updatedAt,
                            isPartOf: { "@id": absoluteUrl("/#website") },
                            breadcrumb: { "@id": absoluteUrl(`${path}#breadcrumb`) },
                            ...(schemaType === "Article"
                                ? {
                                      mainEntity: {
                                          "@id": absoluteUrl(`${path}#article`),
                                      },
                                  }
                                : {}),
                            ...schema,
                        },
                        ...(schemaType === "Article"
                            ? [
                                  {
                                      "@type": "Article",
                                      "@id": absoluteUrl(`${path}#article`),
                                      headline: title,
                                      description,
                                      inLanguage: "en",
                                      dateModified: updatedAt,
                                      mainEntityOfPage: {
                                          "@id": absoluteUrl(`${path}#page`),
                                      },
                                      image: absoluteUrl(SOCIAL_IMAGE.url),
                                      author: {
                                          "@type": "Organization",
                                          name: SITE_NAME,
                                          url: absoluteUrl("/about"),
                                      },
                                      publisher: {
                                          "@type": "Organization",
                                          name: SITE_NAME,
                                          url: absoluteUrl("/"),
                                          logo: {
                                              "@type": "ImageObject",
                                              url: absoluteUrl("/logo.png"),
                                          },
                                      },
                                  },
                              ]
                            : []),
                    ],
                }}
            />

            <section className="relative overflow-hidden border-b border-[var(--line)] bg-[var(--surface)] bg-[repeating-linear-gradient(to_bottom,transparent_0,transparent_39px,color-mix(in_srgb,var(--line)_30%,transparent)_39px,color-mix(in_srgb,var(--line)_30%,transparent)_40px)] pt-[68px] pb-[82px] after:absolute after:inset-y-0 after:left-[max(18px,calc((100vw_-_1180px)/2_-_24px))] after:w-px after:bg-[color-mix(in_srgb,var(--primary)_45%,transparent)] after:content-[''] max-[640px]:pt-11 max-[640px]:pb-[58px]">
                <div className="relative z-[1] mx-auto w-[min(1180px,calc(100%-48px))] max-[640px]:w-[min(100%-28px,1180px)]">
                    <nav aria-label="Breadcrumb" className="mb-11">
                        <ol className="m-0 flex list-none flex-wrap items-center gap-2 p-0 text-[0.76rem] [font-weight:750] text-[var(--muted)] [&>li+li]:before:mr-2 [&>li+li]:before:text-[var(--line-strong)] [&>li+li]:before:content-['/']">
                            {crumbs.map((crumb, index) =>
                                index === crumbs.length - 1 ? (
                                    <li key={`${crumb.href}-current`}>
                                        <span aria-current="page" className="text-[var(--ink)]">{crumb.label}</span>
                                    </li>
                                ) : (
                                    <li key={crumb.href}>
                                        <a href={crumb.href} className="transition-colors duration-[160ms] hover:text-[var(--primary)]">{crumb.label}</a>
                                    </li>
                                ),
                            )}
                        </ol>
                    </nav>
                    <h1 className="m-0 max-w-[920px] text-balance font-editorial text-[clamp(3.6rem,7vw,6rem)] font-normal leading-[0.92] tracking-[-0.032em] max-[640px]:text-[clamp(3rem,14vw,4.2rem)]">{title}</h1>
                    <p className="mt-[26px] max-w-[60ch] text-[1.02rem] leading-[1.72] text-[var(--ink-soft)]">{description}</p>
                    <div className="mt-[22px] flex flex-wrap items-center gap-x-4 gap-y-2.5 text-[0.74rem] font-bold text-[var(--muted)]">
                        <span>
                            Last updated{" "}
                            <time dateTime={updatedAt}>{date}</time>
                        </span>
                    </div>
                    {draft && (
                        <aside
                            className="mt-6 max-w-[68ch] rounded-2xl border border-[color-mix(in_srgb,var(--danger)_30%,var(--line))] bg-[var(--danger-soft)] px-[19px] py-[17px] text-[0.8rem] leading-[1.6] text-[var(--danger)]"
                            aria-label="Draft status"
                        >
                            <strong className="mb-1 block font-extrabold">
                                Draft for review - not a finalized legal notice
                            </strong>
                            <p className="m-0 [font-size:inherit] leading-[inherit]">
                                Operator identity, contact details, and legal review in{" "}
                                {LEGAL_DETAILS.country} are outstanding. Placeholders are
                                not active contact channels.
                            </p>
                        </aside>
                    )}
                </div>
            </section>

            <div className="mx-auto w-[min(1180px,calc(100%-48px))] pt-[72px] max-[640px]:w-[min(100%-28px,1180px)] max-[640px]:pt-[46px]">
                <div className="grid grid-cols-[minmax(0,0.66fr)_minmax(0,1.34fr)] items-start gap-[clamp(48px,8vw,112px)] max-[900px]:grid-cols-[minmax(0,1fr)] max-[900px]:gap-[42px]">
                    <aside className="sticky top-28 self-start max-[900px]:static max-[900px]:border-b max-[900px]:border-[var(--line)] max-[900px]:pb-[30px]">
                        <nav aria-label="On this page">
                            <h2 className="mb-4 font-editorial text-[2.25rem] font-normal leading-none tracking-[-0.025em]">On this page</h2>
                            <ol className="m-0 grid list-none gap-0.5 p-0">
                                {sections.map((section) => (
                                    <li key={section.id}>
                                        <a
                                            href={`#${section.id}`}
                                            className="flex items-start gap-2 rounded-lg px-[9px] py-2 text-[0.8rem] [font-weight:650] leading-[1.45] text-[var(--ink-soft)] transition-[background-color,color] duration-150 hover:bg-[var(--surface-3)] hover:text-[var(--ink)]"
                                        >
                                            {section.title}
                                        </a>
                                    </li>
                                ))}
                            </ol>
                        </nav>
                        {related.length > 0 && (
                            <nav
                                aria-label="Related pages"
                                className="mt-7 border-t border-[var(--line)] pt-[22px]"
                            >
                                <h3 className="mb-2.5 text-[0.66rem] font-extrabold uppercase tracking-[0.1em] text-[var(--muted)]">Keep exploring</h3>
                                <ul className="m-0 grid list-none gap-0.5 p-0">
                                    {related.map((link) => (
                                        <li key={link.href}>
                                            <a
                                                href={link.href}
                                                className="flex items-start gap-2 rounded-lg px-[9px] py-2 text-[0.8rem] [font-weight:650] leading-[1.45] text-[var(--ink-soft)] transition-[background-color,color] duration-150 hover:bg-[var(--surface-3)] hover:text-[var(--ink)]"
                                            >
                                                {link.label}
                                            </a>
                                        </li>
                                    ))}
                                </ul>
                            </nav>
                        )}
                    </aside>
                    <article className="w-full min-w-0 max-w-[760px] [&>section]:scroll-mt-[108px] [&>section+section]:mt-[38px] [&>section+section]:border-t [&>section+section]:border-[color-mix(in_srgb,var(--line)_72%,transparent)] [&>section+section]:pt-8 [&_h2]:mb-[15px] [&_h2]:text-balance [&_h2]:font-editorial [&_h2]:text-[clamp(2rem,3.2vw,2.65rem)] [&_h2]:font-normal [&_h2]:leading-[1.02] [&_h2]:tracking-[-0.022em] [&_h3]:mt-[26px] [&_h3]:mb-2 [&_h3]:text-[0.96rem] [&_h3]:font-extrabold [&_h3]:tracking-[-0.01em] [&_p:not([class])]:mt-3.5 [&_p:not([class])]:text-[0.94rem] [&_p:not([class])]:leading-[1.82] [&_p:not([class])]:text-[var(--ink-soft)] [&_li]:pl-1 [&_li]:text-[0.94rem] [&_li]:leading-[1.82] [&_li]:text-[var(--ink-soft)] [&_dd]:text-[0.94rem] [&_dd]:leading-[1.82] [&_dd]:text-[var(--ink-soft)] [&_ul]:mt-4 [&_ul]:grid [&_ul]:list-disc [&_ul]:gap-2 [&_ul]:pl-[22px] [&_ol]:mt-4 [&_ol]:grid [&_ol]:list-decimal [&_ol]:gap-2 [&_ol]:pl-[22px] [&_strong]:font-extrabold [&_strong]:text-[var(--ink)] [&_dt]:mt-[18px] [&_dt]:text-[0.9rem] [&_dt]:font-extrabold [&_dt]:text-[var(--ink)] [&_dl]:mt-5 [&_dl]:grid [&_dl]:gap-0 [&_dl]:border-t [&_dl]:border-[var(--line)] [&_dd]:mt-1 [&_dd]:mb-[18px] [&_dd]:border-b [&_dd]:border-[var(--line)] [&_dd]:pb-[18px] [&_a]:font-bold [&_a]:text-[var(--primary)] [&_a]:underline [&_a]:underline-offset-[3px] [&_figure]:mt-7 [&_figure]:overflow-hidden [&_figure]:rounded-[18px] [&_figure]:border [&_figure]:border-[var(--line)] [&_figure]:bg-[var(--surface-2)] [&_figure]:shadow-[0_22px_44px_-36px_color-mix(in_srgb,var(--ink)_46%,transparent)] [&_figure_img]:block [&_figure_img]:h-auto [&_figure_img]:w-full [&_figcaption]:border-t [&_figcaption]:border-[var(--line)] [&_figcaption]:px-4 [&_figcaption]:py-[13px] [&_figcaption]:text-[0.74rem] [&_figcaption]:leading-[1.5] [&_figcaption]:text-[var(--muted)] [&_pre]:mt-5 [&_pre]:overflow-x-auto [&_pre]:rounded-[14px] [&_pre]:border [&_pre]:border-[var(--line)] [&_pre]:bg-[var(--surface)] [&_pre]:px-5 [&_pre]:py-[18px] [&_pre]:text-[0.82rem] [&_pre]:leading-[1.7] [&_pre]:text-[var(--ink)] [&_code]:font-code [&_code]:text-[0.9em] [&_:not(pre)>code]:rounded-md [&_:not(pre)>code]:border [&_:not(pre)>code]:border-[var(--line)] [&_:not(pre)>code]:bg-[var(--surface)] [&_:not(pre)>code]:px-[5px] [&_:not(pre)>code]:py-0.5 [&_:not(pre)>code]:text-[var(--ink)]">
                        {sections.map((section) => (
                            <section
                                id={section.id}
                                key={section.id}
                                aria-labelledby={`${section.id}-title`}
                            >
                                <h2 id={`${section.id}-title`}>{section.title}</h2>
                                {section.content}
                            </section>
                        ))}
                    </article>
                </div>
            </div>
        </main>
    );
}
