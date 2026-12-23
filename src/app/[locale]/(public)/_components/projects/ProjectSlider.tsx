import Slider from "@/components/ui/Slider";
import ProjectCard from "./ProjectCard";
import {Link} from "@/i18n/navigation";
import {LuArrowRight} from "react-icons/lu";
import {getLocalizedProjects} from "@/lib/data/projects/projects";
import {getLocale, getTranslations} from "next-intl/server";

export default async function ProjectSlider() {
    const [section, common, locale] = await Promise.all([
        getTranslations("homePage.ProjectSection"),
        getTranslations("common"),
        getLocale()
    ]);

    const projects = await getLocalizedProjects(locale);

    return (
        <Slider visibleSlides={{lg: 2}}>
            {projects.length === 0 ? (
                <div className="w-full h-full flex justify-center items-center">
                    <p>{section('empty')}</p>
                </div>
            ) : projects.map((project, index) => {
                return (
                    <ProjectCard
                        key={project.id}
                        project={project}
                        index={index}
                    />
                )
            })}
            <div className="w-full h-full flex flex-row justify-center items-center">
                <Link href="/projects" className="flex flex-col items-center gap-2">
                    <div
                        className="w-12 h-12 flex flex-row justify-center items-center rounded-full border border-green-500/30 text-green-400 hover:scale-110 transition-all">
                        <LuArrowRight/>
                    </div>
                    <p className="text-center text-green-400">{common("seeMore")}</p>
                </Link>
            </div>
        </Slider>
    );
}
