'use client';

import {useTranslations} from "next-intl";
import ErrorScreen from "@/components/ui/feedback/ErrorScreen";

export default function Error({retry}: {retry: () => void}) {
    const t = useTranslations("common");

    return (
        <ErrorScreen
            message={t("Errors.projects.item")}
            label={t("buttons.loadAgain")}
            className="col-span-full md:-mt-21"
            onClick={retry}
        />
    );
}