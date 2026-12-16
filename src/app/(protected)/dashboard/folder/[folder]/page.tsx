import { FolderPage } from "@/components/editorial/CollectionPages";

export default async function FolderAliasRoute({
    params,
}: {
    params: Promise<{ folder: string }>;
}) {
    const { folder } = await params;
    return <FolderPage folderId={folder} />;
}
