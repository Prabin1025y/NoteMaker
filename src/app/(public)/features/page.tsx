import { FeaturesPage } from "@/components/editorial/FeaturesPage";
import { publicMetadata } from "@/lib/seo";

const description =
    "Capture lightly, organize with folders, return through search and pinning, and make the desk your own.";
export const metadata = publicMetadata({
    title: "Study-note features",
    description,
    path: "/features",
});

export default function FeaturesRoute() {
    return <FeaturesPage />;
}
