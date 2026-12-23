import FloatingReturnButton from "./_components/FloatingReturnButton";
import ImageSectionSkeleton from "./_components/ImageSectionSkeleton";
import MainSectionSkeleton from "./_components/MainSectionSkeleton";
import SideSectionSkeleton from "./_components/SideSectionSkeleton";
import ProjectLoadingStatus from "../_components/ProjectLoadingStatus";

export default function Loading() {
    return (
        <>
            <ProjectLoadingStatus message="loadingDetails"/>
            <FloatingReturnButton href={"/projects"}/>
            <ImageSectionSkeleton />
            <MainSectionSkeleton />
            <SideSectionSkeleton />
        </>
    );
}
