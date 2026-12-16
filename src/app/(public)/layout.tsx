import { EditorialWorld } from "@/components/editorial/EditorialWorld";
import { SiteFooter } from "@/components/editorial/SiteFooter";
import { SiteHeader } from "@/components/editorial/SiteHeader";

export default function PublicLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <EditorialWorld>
            <div className="site-shell">
                <a href="#main-content" className="skip-link">
                    Skip to content
                </a>
                <SiteHeader />
                {children}
                <SiteFooter />
            </div>
        </EditorialWorld>
    );
}
