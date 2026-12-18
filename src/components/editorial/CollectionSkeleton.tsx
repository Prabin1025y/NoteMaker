import { SKELETON_BASE_CLASS } from "@/utils/UtilFunctions";


export function CollectionSkeleton({ cards = 6 }: { cards?: number }) {
    return (
        <div aria-label="Loading notes" role="status">
            <div className="mb-[17px] flex items-center justify-between">
                <span className={`${SKELETON_BASE_CLASS} h-[34px] w-24 rounded-full`} />
                <span className={`${SKELETON_BASE_CLASS} h-[34px] w-[150px] rounded-full`} />
            </div>
            <div className="grid grid-cols-[repeat(auto-fill,minmax(min(100%,282px),1fr))] gap-[15px]">
                {Array.from({ length: cards }, (_, index) => (
                    <div
                        className="flex min-h-[224px] flex-col gap-3 rounded-[17px] border border-ed-line bg-ed-surface px-[18px] py-5"
                        key={index}
                    >
                        <span
                            className={`${SKELETON_BASE_CLASS} h-[22px] w-[36%] rounded-full`}
                        />
                        <span
                            className={`${SKELETON_BASE_CLASS} mt-[5px] h-6 w-[82%] rounded-[10px]`}
                        />
                        <span
                            className={`${SKELETON_BASE_CLASS} h-[11px] w-full rounded-[10px]`}
                        />
                        <span
                            className={`${SKELETON_BASE_CLASS} h-[11px] w-[68%] rounded-[10px]`}
                        />
                        <span
                            className={`${SKELETON_BASE_CLASS} mt-auto h-[22px] w-[46%] rounded-full`}
                        />
                    </div>
                ))}
            </div>
            <span className="sr-only">Loading notes...</span>
        </div>
    );
}
