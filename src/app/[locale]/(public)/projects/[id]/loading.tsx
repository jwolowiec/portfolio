import FloatingReturnButton from "./_components/FloatingReturnButton";
import ImageSectionSkeleton from "./_components/ImageSectionSkeleton";
import MainSectionSkeleton from "./_components/MainSectionSkeleton";
import SideSectionSkeleton from "./_components/SideSectionSkeleton";
import {useTranslations} from "next-intl";

export default function Loading() {
    const t = useTranslations("projectPage");

    return (
        <>
            <p role="status" className="sr-only">{t("loadingDetails")}</p>
            <FloatingReturnButton href={"/projects"}/>
            <ImageSectionSkeleton />
            <MainSectionSkeleton />
            <SideSectionSkeleton />
        </>
    );
}
