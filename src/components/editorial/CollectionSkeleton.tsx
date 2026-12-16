export function CollectionSkeleton({ cards = 6 }: { cards?: number }) {
    return (
        <div
            className="collection-skeleton"
            aria-label="Loading notes"
            role="status"
        >
            <div className="collection-skeleton-toolbar">
                <span className="skeleton" />
                <span className="skeleton" />
            </div>
            <div className="collection-skeleton-grid">
                {Array.from({ length: cards }, (_, index) => (
                    <div className="collection-skeleton-card" key={index}>
                        <span className="skeleton skeleton-line skeleton-line--short" />
                        <span className="skeleton skeleton-line skeleton-line--title" />
                        <span className="skeleton skeleton-line" />
                        <span className="skeleton skeleton-line skeleton-line--medium" />
                        <span className="skeleton skeleton-line skeleton-line--short" />
                    </div>
                ))}
            </div>
            <span className="sr-only">Loading notes...</span>
        </div>
    );
}
