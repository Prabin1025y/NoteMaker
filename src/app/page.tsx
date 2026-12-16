import { redirect } from "next/navigation";
import { auth } from "@/auth";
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

export default async function HomePage() {
    const session = await auth();
    if (session) redirect("/dashboard");

    return (
        <EditorialWorld>
            <JsonLd data={SITE_SCHEMA} />
            <div className="site-shell">
                <a href="#top" className="skip-link">
                    Skip to content
                </a>
                <SiteHeader />
                <LandingPage />
                <SiteFooter />
            </div>
        </EditorialWorld>
    );
}
