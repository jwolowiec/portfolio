'use client'

import React, {useSyncExternalStore} from "react";
import {Monda} from "next/font/google";
import {defaultLocale, Locale, locales} from "@/constants/locales";
import "../styles/globals.css";
import {hasLocale} from "next-intl";
import Button from "@/components/ui/button/Button";
import Container from "@/components/ui/Container";

const mondaSans = Monda({
    variable: "--font-monda-sans",
    subsets: ["latin"],
});

interface DictionaryProps {
    main: string;
    sub: string;
    retry: string;
}

const dictionary: Record<Locale, DictionaryProps> = {
    "pl": {
        main: "Mamy problem, ale już nad nim pracujemy.",
        sub: "Spróbuj ponownie później.",
        retry: "Spróbuj ponownie",
    },
    "en": {
        main: "We're experiencing an issue and are already working on it.",
        sub: "Please try again later.",
        retry: "Try again",
    },
}

export default function GlobalError({ retry }: { retry: () => void }) {
    const locale = useSyncExternalStore<Locale>(
        () => () => {},
        () => {
            const segment = window.location.pathname.split("/")[1];

            return hasLocale(locales, segment)
                ? segment
                : defaultLocale;
        },
        () => defaultLocale
    );

    const text = dictionary[locale];

    return (
        <html lang={locale}>
        <body
            className={`${mondaSans.className} bg-neutral-950`}
        >
            <Container className="text-neutral-200 flex flex-col min-h-screen justify-center items-center gap-5">
                <h1 className="text-5xl text-center text-green-400">{text.main}</h1>
                <p className="text-3xl text-center">{text.sub}</p>
                <Button onClick={() => retry()}>{text.retry}</Button>
            </Container>
        </body>
        </html>
    );
}
