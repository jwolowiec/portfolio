import Slider from "@/components/ui/Slider";
import ProjectCardSkeleton from "./ProjectCardSkeleton";
import {useTranslations} from "next-intl";

export default function ProjectSliderSkeleton() {
    const t = useTranslations("homePage.ProjectSection");

    return (
        <>
            <p role="status" className="sr-only">{t("loading")}</p>
            <div className="h-full" inert>
                <Slider visibleSlides={{lg: 2}}>
                    <ProjectCardSkeleton />
                    <ProjectCardSkeleton />
                    <ProjectCardSkeleton />
                </Slider>
            </div>
        </>
    );
}
