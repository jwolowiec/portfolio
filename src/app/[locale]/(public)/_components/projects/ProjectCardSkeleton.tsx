import {LuChevronUp} from "react-icons/lu";

export default function ProjectCardSkeleton() {
    return (
        <div
            className="
                relative rounded-2xl bg-neutral-800/80 backdrop-blur-md w-full h-full
                border border-neutral-500/30 flex flex-col animate-pulse"
        >
            <div
                className="absolute inset-0 m-1 flex flex-col justify-end items-center gap-2"
            >
                <button
                    className="
                        bg-neutral-900/80 backdrop-blur-md
                        border-neutral-500/30 rounded-full p-1"
                >
                    <LuChevronUp
                        className="text-green-400"
                        strokeWidth={1} size={24}/>
                </button>
                <div
                    className="
                        bg-neutral-900/80 backdrop-blur-md border border-neutral-500/30
                        p-3 rounded-xl w-full flex flex-col gap-2 items-center"
                >
                    <span className="h-6 bg-neutral-800/80 rounded-full w-4/5"></span>
                    <span className="h-6 bg-neutral-800/80 rounded-full w-2/5"></span>
                </div>
            </div>
        </div>
    );
};