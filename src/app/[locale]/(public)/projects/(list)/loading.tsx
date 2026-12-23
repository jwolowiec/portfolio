import ProjectContainerSkeleton from "../_components/ProjectContainerSkeleton";
import {useTranslations} from "next-intl";

export default function Loading() {
    const t = useTranslations("projectPage");
    const keys = [...Array(3).keys()];

    return (
        <>
            <p role="status" className="sr-only">{t("loadingList")}</p>
            {keys.map((item, index) => (
                <ProjectContainerSkeleton isReversed={index % 2 === 1} key={index} />
            ))}
        </>
    );
};
