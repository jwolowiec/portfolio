import BentoContainer from "@/components/ui/BentoContainer";
import {Suspense} from "react";
import ProjectSliderSkeleton from "./ProjectSliderSkeleton";
import ProjectSlider from "./ProjectSlider";
import {useTranslations} from "next-intl";

export default function ProjectsSection() {
    const section = useTranslations("homePage.ProjectSection");

    return (
        <BentoContainer className="col-span-full md:col-span-4 lg:col-span-5 row-span-2 flex flex-col">
            <h2 className="text-3xl font-medium mb-4">{section('header')}</h2>
            <div
                className="h-full"
            >
                <Suspense fallback={<ProjectSliderSkeleton/>}>
                    <ProjectSlider/>
                </Suspense>
            </div>
        </BentoContainer>
    );
}