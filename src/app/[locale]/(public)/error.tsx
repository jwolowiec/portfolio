'use client'

import {useTranslations} from "next-intl";
import React from "react";
import ErrorScreen from "@/components/ui/feedback/ErrorScreen";

export default function Error({retry}:{retry: () => void}) {
    const tButton = useTranslations("common.buttons");
    const tError = useTranslations("common.Errors");

    return (
        <ErrorScreen
            message={tError("default")}
            label={tButton("retry")}
            className={"col-span-full md:-mt-21"}
            onClick={() => retry()}
        />
    )
}