import BentoContainer from "@/components/ui/BentoContainer";
import {MdFullscreen} from "react-icons/md";

export default function ImageSectionSkeleton() {
    return (
        <BentoContainer
            className="col-span-full row-span-2 animate-pulse"
        >
            <div
                className="absolute inset-0"
            >
                <button
                    className="absolute bottom-2 right-2 flex flex-col items-center z-10
                        bg-neutral-900/80 backdrop-blur-md border border-neutral-500/30 rounded-xl p-1
                        text-green-400"
                    disabled
                >
                    <MdFullscreen size={32}/>
                </button>
            </div>
        </BentoContainer>
    );
};