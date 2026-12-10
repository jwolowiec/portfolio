import {useTranslations} from "next-intl";
import React from "react";
import ErrorScreen from "@/components/ui/feedback/ErrorScreen";

export default function NotFound() {
    const tLink = useTranslations("common.Links.navLinks");
    const tError = useTranslations("common.Errors");

    return (
        <ErrorScreen
            message={tError("notFound")}
            label={tLink("homePage")}
            className={"col-span-full md:-mt-21"}
            href="/"
        />
    )
}