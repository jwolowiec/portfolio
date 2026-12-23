import ProjectContainerSkeleton from "../_components/ProjectContainerSkeleton";
import ProjectLoadingStatus from "../_components/ProjectLoadingStatus";

export default function Loading() {
    const keys = [...Array(3).keys()];

    return (
        <>
            <ProjectLoadingStatus message="loadingList"/>
            {keys.map((item, index) => (
                <ProjectContainerSkeleton isReversed={index % 2 === 1} key={index} />
            ))}
        </>
    );
};
