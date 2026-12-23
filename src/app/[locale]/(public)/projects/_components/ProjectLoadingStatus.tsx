"use client";

import {useTranslations} from "next-intl";

interface ProjectLoadingStatusProps {
    message: "loadingList" | "loadingDetails";
}

export default function ProjectLoadingStatus({message}: ProjectLoadingStatusProps) {
    const t = useTranslations("projectPage");

    return <p role="status" className="sr-only">{t(message)}</p>;
}
