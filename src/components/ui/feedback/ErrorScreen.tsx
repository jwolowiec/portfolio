import Button from "@/components/ui/button/Button";
import Container from "@/components/ui/Container";
import React from "react";

interface BaseErrorScreenProps {
    message: string;
    label: string;
    className?: string;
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

export default function ErrorScreen({message, label, className = "", href, onClick}: ErrorScreenProps) {
    const actionProps = href !== undefined ? { href } : { onClick };

    return (
        <Container className={`text-neutral-200 flex flex-col min-h-screen justify-center items-center gap-5 ${className}`}>
            <h1 className="text-5xl text-center">{message}</h1>
            <Button {...actionProps}>
                {label}
            </Button>
        </Container>
    )
};