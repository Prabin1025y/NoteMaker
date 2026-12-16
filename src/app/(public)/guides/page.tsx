import { GuidesPage } from "@/components/editorial/GuidesPage";
import { publicMetadata } from "@/lib/seo";

const description =
    "Practical guides for reading papers, building a lasting folder system, and turning notes into a revision ritual.";
export const metadata = publicMetadata({
    title: "Study-note guides",
    description,
    path: "/guides",
});

export default function GuidesRoute() {
    return <GuidesPage />;
}
