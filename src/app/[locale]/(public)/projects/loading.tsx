import ProjectContainerSkeleton from "./_components/ProjectContainerSkeleton";

export default function Loading() {
    const keys = [...Array(3).keys()];

    return (
        <>
            {keys.map((item, index) => (
                <ProjectContainerSkeleton isReversed={index % 2 === 1} key={index} />
            ))}
        </>
    );
};