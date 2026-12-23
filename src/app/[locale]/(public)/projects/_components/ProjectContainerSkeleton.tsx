import BentoContainer from "@/components/ui/BentoContainer";
import Pill from "@/components/ui/Pill";
import {FaChevronRight} from "react-icons/fa6";
import Button from "@/components/ui/button/Button";

export default function ProjectContainerSkeleton({isReversed}: { isReversed: boolean }) {
    const projects = [...Array(5).keys()];
    const characteristics = [...Array(2).keys()];

    return (
        <div className="row-span-2 col-span-full grid grid-cols-2 md:grid-cols-6 lg:grid-cols-8 gap-5">
            <BentoContainer
                className={`row-span-2 col-span-full md:col-span-2 lg:col-span-3 ${isReversed ? 'md:order-last' : ''} animate-pulse`}
            >
                <div className="w-full h-96 md:h-full relative bg-neutral-800/80 rounded-xl"/>
            </BentoContainer>
            <BentoContainer
                className="row-span-2 col-span-full md:col-span-4 lg:col-span-5 flex flex-col gap-3 animate-pulse">
                <span className="h-10 bg-neutral-800/80 rounded-full w-3/5"></span>
                <div
                    className="flex flex-row flex-wrap gap-2"
                >
                    {projects.map((item, index) => {
                        return (
                            <Pill key={index} color="neutral">
                                <span className="h-5 w-12"></span>
                            </Pill>
                        );
                    })}
                </div>
                <hr className="border-neutral-800 group-hover:border-green-500/30 transition-all duration-300"/>
                <div
                    className="grow flex flex-col gap-4"
                >
                    <span className="h-6 bg-neutral-800/80 rounded-full w-full"></span>
                    <span className="h-6 bg-neutral-800/80 rounded-full w-4/5"></span>
                    <span className="h-6 bg-neutral-800/80 rounded-full w-full"></span>
                    <ul className="flex flex-col gap-3">
                        {characteristics.map((item, index) => {
                            return (
                                <li
                                    key={index}
                                    className="flex flex-row items-center gap-2"
                                >
                                    <FaChevronRight className="text-green-400"/>
                                    <span className="h-6 bg-neutral-800/80 rounded-full w-3/5"></span>
                                </li>
                            );
                        })}
                    </ul>
                </div>
                <div
                    className="flex flex-col md:flex-row gap-3"
                >
                    <Button
                        className="flex-1 flex flex-row gap-3"
                    >
                        <span className="h-6"></span>
                    </Button>
                    <Button
                        className="flex-1 flex flex-row gap-3"
                        variant="secondary"
                    >
                        <span className="h-6"></span>
                    </Button>
                </div>
            </BentoContainer>
        </div>
    );
};