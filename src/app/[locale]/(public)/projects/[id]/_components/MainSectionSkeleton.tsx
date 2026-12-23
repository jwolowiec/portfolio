import BentoContainer from "@/components/ui/BentoContainer";

export default function MainSectionSkeleton() {
    return (
        <BentoContainer className="col-span-full md:col-span-4 lg:col-span-6 flex flex-col gap-5 animate-pulse">
            <span className="h-12 bg-neutral-800/80 rounded-full w-3/5"></span>

            <hr
                className="origin-left border-neutral-800 group-hover:border-green-500/30 transition-colors duration-300"
            />

            <span className="h-10 bg-neutral-800/80 rounded-full w-2/5"></span>

            <div className="w-full flex flex-col gap-1">
                <span className="h-6 bg-neutral-800/80 rounded-full w-full"></span>
                <span className="h-6 bg-neutral-800/80 rounded-full w-4/5"></span>
                <span className="h-6 bg-neutral-800/80 rounded-full w-full"></span>
            </div>

            <span className="h-10 bg-neutral-800/80 rounded-full w-1/5"></span>

            <div className="w-full flex flex-col gap-1">
                <span className="h-6 bg-neutral-800/80 rounded-full w-4/5"></span>
                <span className="h-6 bg-neutral-800/80 rounded-full w-2/5"></span>
            </div>

            <span className="h-10 bg-neutral-800/80 rounded-full w-1/5"></span>

            <div className="w-full flex flex-col gap-1">
                <span className="h-6 bg-neutral-800/80 rounded-full w-full"></span>
                <span className="h-6 bg-neutral-800/80 rounded-full w-4/5"></span>
                <span className="h-6 bg-neutral-800/80 rounded-full w-3/5"></span>
            </div>
        </BentoContainer>
    );
}