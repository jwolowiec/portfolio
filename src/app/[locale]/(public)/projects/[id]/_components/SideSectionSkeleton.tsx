import Pill from "@/components/ui/Pill";
import {FaChevronRight} from "react-icons/fa6";
import Button from "@/components/ui/button/Button";
import {FaExternalLinkAlt} from "react-icons/fa";
import BentoContainer from "@/components/ui/BentoContainer";

export default function SideSectionSkeleton() {
    const technologies = [
        "w-10", "w-16", "w-8", "w-12", "w-6", "w-14", "w-9"
    ];
    const characteristics = [...Array(2).keys()];

    return (
        <BentoContainer className="col-span-full md:col-span-2 animate-pulse">
            <div
                className="flex flex-col gap-5"
            >
                <section
                    className="flex flex-col gap-4"
                >
                    <span className="h-8 bg-neutral-800/80 rounded-full w-full"></span>
                    <div className="flex flex-row flex-wrap gap-2">
                        {technologies.map((width, index) => (
                            <Pill key={index} color="green">
                                <span className={`h-5 ${width}`}/>
                            </Pill>
                        ))}
                    </div>
                </section>

                <hr
                    className="origin-left border-neutral-800 group-hover:border-green-500/30 transition-colors duration-300"
                />

                <section
                    className="flex flex-col gap-4"
                >
                    <span className="h-8 bg-neutral-800/80 rounded-full w-3/5"></span>
                    <ul className="flex flex-col gap-3">
                        {characteristics.map((_, index) => {
                            return (
                                <li
                                    key={index}
                                    className="flex flex-row items-center gap-2"
                                >
                                    <span className="shrink-0"><FaChevronRight className="text-green-400"/></span>
                                    <span className="h-6 bg-neutral-800/80 rounded-full w-full"></span>
                                </li>
                            );
                        })}
                    </ul>
                </section>

                <hr
                    className="origin-left border-neutral-800 group-hover:border-green-500/30 transition-colors duration-300"
                />

                <section
                    className="flex flex-col gap-4"
                >
                    <span className="h-8 bg-neutral-800/80 rounded-full w-2/5"></span>
                    <Button
                        shape="rounded"
                        className="flex flex-row gap-2 items-center"
                        disabled
                    >
                        <span className="h-6"></span>
                        <FaExternalLinkAlt/>
                    </Button>
                </section>
            </div>
        </BentoContainer>
    );
};