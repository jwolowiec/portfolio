'use client'

import React, {useSyncExternalStore} from "react";
import {Monda} from "next/font/google";
import {defaultLocale, Locale, locales} from "@/constants/locales";
import "../styles/globals.css";
import {hasLocale} from "next-intl";
import Container from "@/components/ui/Container";
import Link from "next/link";

const mondaSans = Monda({
    variable: "--font-monda-sans",
    subsets: ["latin"],
});

interface DictionaryProps {
    notFound: string;
    sub: string;
    homePage: string;
}

const dictionary: Record<Locale, DictionaryProps> = {
    "pl": {
        notFound: "Strona nie znaleziona.",
        sub: "Wróć na stronę główną.",
        homePage: "Strona główna",
    },
    "en": {
        notFound: "Page not found.",
        sub: "Return to the home page.",
        homePage: "Home page",
    },
}

export default function NotFound() {
    const locale = useSyncExternalStore<Locale>(
        () => () => {},
        () => {
            for (const language of navigator.languages) {
                const locale = language.split("-")[0].toLowerCase();

                if (hasLocale(locales, locale)) {
                    return locale;
                }
            }

            return defaultLocale;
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
            <h1 className="text-5xl text-center text-green-400">{text.notFound}</h1>
            <p className="text-3xl text-center">{text.sub}</p>
            <Link
                href={`/${locale}`}
                className="inline-flex items-center justify-center text-center font-medium transition-all duration-200 cursor-pointer disabled:opacity-50 disabled:pointer-events-none text-green-400 bg-green-500/10 border border-green-500/30 hover:scale-103 disabled:scale-100 text-base px-5 py-2 rounded-full"
            >
                {text.homePage}
            </Link>
        </Container>
        </body>
        </html>
    );
}
