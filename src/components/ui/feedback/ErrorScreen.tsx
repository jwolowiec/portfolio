import Button from "@/components/ui/button/Button";
import Container from "@/components/ui/Container";
import React from "react";

interface BaseErrorScreenProps {
    message: string;
    label: string;
    className?: string;
    variant?: "page" | "section";
}

interface LinkErrorScreenProps extends BaseErrorScreenProps {
    href: string;
    onClick?: never;
}

interface ButtonErrorScreenProps extends BaseErrorScreenProps {
    href?: never;
    onClick: () => void;
}

type ErrorScreenProps = LinkErrorScreenProps | ButtonErrorScreenProps;

export default function ErrorScreen({message, label, className = "", variant = "page", href, onClick}: ErrorScreenProps) {
    const actionProps = href !== undefined ? { href } : { onClick };
    const isSection = variant === "section";
    const Heading = isSection ? "h2" : "h1";

    return (
        <Container className={`text-neutral-200 flex flex-col justify-center items-center gap-5 ${isSection ? "grow" : "min-h-screen"} ${className}`}>
            <Heading className={`text-center ${isSection ? "text-2xl" : "text-5xl"}`}>{message}</Heading>
            <Button {...actionProps}>
                {label}
            </Button>
        </Container>
    )
};
