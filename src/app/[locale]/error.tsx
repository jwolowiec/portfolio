'use client'

import {useTranslations} from "next-intl";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/button/Button";
import React from "react";

export default function Error({retry}:{retry: () => void}) {
    const tButton = useTranslations("common.buttons");
    const tError = useTranslations("common.Errors");

    return (
        <Container className="text-neutral-200 flex flex-col min-h-screen justify-center items-center gap-5">
            <h1 className="text-5xl text-center">{tError("default")}</h1>
            <Button onClick={() => retry()}>{tButton("retry")}</Button>
        </Container>
    )
}