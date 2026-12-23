import {getTranslations, setRequestLocale} from "next-intl/server";
import ProjectContainer from "../_components/ProjectContainer";
import {getLocalizedProjects} from "@/lib/data/projects/projects";
import Container from "@/components/ui/Container";

export default async function Page({params}: {params: Promise<{locale: string}>}) {
    const {locale} = await params;

    setRequestLocale(locale);

    const t = await getTranslations({locale, namespace: "projectPage"});
    const projects = await getLocalizedProjects(locale);

    return (
        <>
            <h1 className="sr-only">{t("pageTitle")}</h1>
            {projects.length === 0 && (
                <Container className="col-span-full flex flex-col justify-center items-center min-h-screen md:-mt-21">
                    <p className="text-center text-3xl text-green-400">{t("empty")}</p>
                </Container>
            )}
            {projects.map((project, index) => {
                const isReversed = index % 2 === 1;

                return (
                    <ProjectContainer
                        key={project.id}
                        project={project}
                        isReversed={isReversed}
                        priority={index <= 1}
                    />
                );
            })}
        </>
    );
}
