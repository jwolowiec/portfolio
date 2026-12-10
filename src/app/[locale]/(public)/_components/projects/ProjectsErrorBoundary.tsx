'use client'

import {catchError, type ErrorInfo} from "next/error";
import BentoContainer from "@/components/ui/BentoContainer";
import ErrorScreen from "@/components/ui/feedback/ErrorScreen";

interface Props {
    message: string;
    retryLabel: string;
}

function ProjectsFallback({message, retryLabel}: Props, {retry}: ErrorInfo) {
    return (
        <BentoContainer className="col-span-full md:col-span-4 lg:col-span-5 row-span-2 flex flex-col">
            <ErrorScreen variant="section" message={message} label={retryLabel} onClick={retry} />
        </BentoContainer>
    );
}

export default catchError(ProjectsFallback);
