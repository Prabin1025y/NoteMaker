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
            <div className="min-h-dvh overflow-clip bg-[var(--bg)]">
                <a
                    href="#main-content"
                    className="fixed left-3 top-3 z-[120] -translate-y-[160%] rounded-full bg-[var(--ink)] px-4 py-2.5 text-[0.78rem] font-extrabold text-[var(--bg)] transition-transform duration-150 focus:translate-y-0"
                >
                    Skip to content
                </a>
                <SiteHeader />
                {children}
                <SiteFooter />
            </div>
        </EditorialWorld>
    );
}
