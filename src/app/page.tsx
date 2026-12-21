import { EditorialWorld } from "@/components/editorial/EditorialWorld";
import { LandingPage } from "@/components/editorial/LandingPage";
import { SiteFooter } from "@/components/editorial/SiteFooter";
import { SiteHeader } from "@/components/editorial/SiteHeader";
import JsonLd from "@/components/seo/JsonLd";
import { publicMetadata, SITE_DESCRIPTION, SITE_SCHEMA } from "@/lib/seo";

export const metadata = publicMetadata({
    title: "Beautiful study notes, less busywork",
    description: SITE_DESCRIPTION,
    path: "/",
});

export default function HomePage() {
    return (
        <EditorialWorld>
            <JsonLd data={SITE_SCHEMA} />
            <div className="min-h-dvh overflow-clip bg-[var(--bg)]">
                <a
                    href="#top"
                    className="fixed left-3 top-3 z-[120] -translate-y-[160%] rounded-full bg-[var(--ink)] px-4 py-2.5 text-[0.78rem] font-extrabold text-[var(--bg)] transition-transform duration-150 focus:translate-y-0"
                >
                    Skip to content
                </a>
                <SiteHeader />
                <LandingPage />
                <SiteFooter />
            </div>
        </EditorialWorld>
    );
}
