"use client";

import Container from "@/components/ui/Container";
import {Link} from "@/i18n/navigation";
import {FaArrowLeft} from "react-icons/fa6";
import {useTranslations} from "next-intl";
import React from "react";

interface FloatingReturnButtonProps {
    href: React.ComponentProps<typeof Link>["href"];
}

export default function FloatingReturnButton({href}: FloatingReturnButtonProps) {
    const t = useTranslations("projectPage");

    return (
        <div className="fixed z-40 flex flex-row justify-center p-2 lg:p-0.5">
            <Container>
                <Link
                    href={href}
                    className=" flex flex-row gap-3 items-center
                        bg-neutral-900/80 backdrop-blur-md border border-neutral-500/30 rounded-xl py-2 px-4
                        text-green-400 cursor-pointer hover:scale-105 transition-all duration-400"
                >
                    <FaArrowLeft/>
                    {t("back")}
                </Link>
            </Container>
        </div>
    );
};
