import {getTranslations, setRequestLocale} from "next-intl/server";
import {redirect} from "@/i18n/navigation";
import {getLocalizedProjectById, getLocalizedProjects} from "@/lib/data/projects/projects";
import {notFound} from "next/navigation";
import ImageSection from "./_components/ImageSection";
import MainSection from "./_components/MainSection";
import SideSection from "./_components/SideSection";
import FloatingReturnButton from "./../_components/FloatingReturnButton";

interface PageProps {
    locale: string;
    id: string;
    slug: string;
}

export async function generateStaticParams({params}: {params: PageProps}) {
    const {locale} = params;
    const projects = await getLocalizedProjects(locale);

    return projects.map((project) => ({
        id: project.id,
        slug: project.label.slug,
    }));
}

export default async function Page({params}: { params: Promise<PageProps> }) {
    const {locale, id, slug} = await params;
    setRequestLocale(locale);

    const project = await getLocalizedProjectById(locale, id);
    const t = await getTranslations("projectPage");

    if (!project) {
        notFound();
    }

    if (slug !== project.label.slug) {
        redirect({
            href: `/projects/${project.id}/${project.label.slug}`,
            locale
        });
    }

    return (
        <>
            <FloatingReturnButton href={"/projects"}/>

            <ImageSection
                src={project.image.path}
                alt={`${t("screenshot")}: ${project.label.name}`}
            />

            <MainSection
                name={project.label.name}
                content={project.label.content}
            />

            <SideSection
                technologies={project.technologies}
                characteristics={project.label.characteristics}
                url={project.url}
            />
        </>
    );
};