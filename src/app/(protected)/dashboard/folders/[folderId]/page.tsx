import { FolderPage } from "@/components/editorial/CollectionPages";

export default async function FolderRoute({
    params,
}: {
    params: Promise<{ folderId: string }>;
}) {
    const { folderId } = await params;
    return <FolderPage folderId={folderId} />;
}
