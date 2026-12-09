import HeroSection from "./_components/HeroSection";
import ProjectsErrorBoundary from "./_components/projects/ProjectsErrorBoundary";
import ProjectsSection from "./_components/projects/ProjectsSection";
import ExperienceSection from "./_components/experience/ExperienceSection";
import TechnologySection from "./_components/technology/TechnologySection";
import ProcessSection from "./_components/process/ProcessSection";
import ContactSection from "./_components/ContactSection";
import {getTranslations, setRequestLocale} from "next-intl/server";

export default async function Page({params}: {params: Promise<{locale: string}>}) {
    const {locale} = await params;

    setRequestLocale(locale);
    const t = await getTranslations("common");

    return (
        <>
            <HeroSection />

            <ProjectsErrorBoundary message={t("Errors.projects.list")} retryLabel={t("buttons.loadAgain")}>
                <ProjectsSection />
            </ProjectsErrorBoundary>

            <ProcessSection />

            <TechnologySection />

            <ExperienceSection />

            <ContactSection />
        </>
    );
}
