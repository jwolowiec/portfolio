"use client";

import React, {useCallback, useEffect, useRef, useState} from "react";
import {LuChevronLeft, LuChevronRight} from "react-icons/lu";
import {breakpoints} from "@/constants/breakpoints";
import {useTranslations} from "next-intl";

type BreakpointKey = keyof typeof breakpoints;

type Breakpoints = Partial<Record<BreakpointKey, number>>;

interface SliderProps {
    children?: React.ReactNode;
    visibleSlides?: Breakpoints;
    gap?: number | string;
}

const breakpointClasses: Record<BreakpointKey, string> = {
    sm: "sm:[--columns:var(--columns-sm)]",
    md: "md:[--columns:var(--columns-md)]",
    lg: "lg:[--columns:var(--columns-lg)]",
    xl: "xl:[--columns:var(--columns-xl)]",
    "2xl": "2xl:[--columns:var(--columns-2xl)]"
};

export default function Slider({children, visibleSlides, gap = "0.75rem"}: SliderProps){
    const t = useTranslations("common.Slider");
    const sliderRef = useRef<HTMLDivElement>(null);
    const stepSizeRef = useRef<number>(0);
    const [isActive, setIsActive] = useState<number>(0);

    const childrenLength = React.Children.count(children);
    const [pagination, setPagination] = useState<number>(Math.max(1, childrenLength));

    const gapValue = typeof gap === "number" ? `${gap}px` : gap;

    const getScrollStep = () => {
        if (stepSizeRef.current > 0) return stepSizeRef.current;

        const slide = sliderRef.current?.firstElementChild;
        return slide ? parseFloat(getComputedStyle(slide).width) || 0 : 0;
    };

    const scrollNext = () => {
        if (sliderRef.current) {
            sliderRef.current.scrollBy({ left: getScrollStep(), behavior: "smooth" });
        }
    };

    const scrollPrev = () => {
        if (sliderRef.current) {
            sliderRef.current.scrollBy({ left: -getScrollStep(), behavior: "smooth" });
        }
    };

    const scrollToSlide = (index: number) => {
        if (sliderRef.current) {
            sliderRef.current.scrollTo({ left: getScrollStep() * index, behavior: "smooth" });
        }
    };

    const handleScroll = useCallback(() => {
        const slider = sliderRef.current;
        const stepSize = stepSizeRef.current;
        if (!slider || stepSize <= 0) return;

        const maxScroll = Math.max(0, slider.scrollWidth - slider.clientWidth);
        const lastIndex = Math.round(maxScroll / stepSize);
        const currentIndex = Math.round(slider.scrollLeft / stepSize);

        setPagination(lastIndex + 1);
        setIsActive(Math.max(0, Math.min(currentIndex, lastIndex)));
    }, []);

    useEffect(() => {
        const slider = sliderRef.current;
        const slide = slider?.firstElementChild;

        if (!slider || !slide) return;

        const observer = new ResizeObserver(() => {
            stepSizeRef.current = parseFloat(getComputedStyle(slide).width) || 0;
            handleScroll();
        });
        observer.observe(slider);
        observer.observe(slide);

        return () => {
            observer.disconnect();
            stepSizeRef.current = 0;
        };
    }, [childrenLength, handleScroll]);

    if (childrenLength === 0) {
        return (
            <div className="w-full h-full flex justify-center items-center">
                <div className="text-lg">{t("empty")}</div>
            </div>
        );
    }

    const styles: Record<string, number> = {};
    const classes: string[] = ["[--columns:1]"];

    Object.entries(visibleSlides ?? {}).forEach(([key, value]) => {
        if (value === undefined) return;

        const variable = `--columns-${key}`;

        styles[variable] = value;
        classes.push(breakpointClasses[key as BreakpointKey]);
    });

    return (
        <div className="w-full h-full flex flex-col md:flex-row justify-center items-center gap-3">
            <div className="hidden md:block">
                <button
                    onClick={scrollPrev}
                    disabled={isActive === 0}
                    aria-label={t("prevSlide")}
                    className="cursor-pointer disabled:opacity-30 disabled:cursor-default transition-opacity"
                >
                    <LuChevronLeft className="text-green-400" strokeWidth={1} size={48}/>
                </button>
            </div>
            <div ref={sliderRef}
                 onScroll={handleScroll}
                 style={styles}
                 className={`w-full h-full grow flex flex-row overflow-x-auto snap-x snap-mandatory scroll-smooth
                           [&::-webkit-scrollbar]:hidden [-ms-overflow-style:'none'] [scrollbar-width:'none']
                           ${classes.join(" ")}`}
            >
                {React.Children.map(children, (child, index) => {
                    return (
                        <div
                            key={index}
                            style={{
                                padding: `0 calc(${gapValue} / 2)`
                            }}
                            className="w-[calc(100%/var(--columns))] h-full snap-start shrink-0"
                        >
                            {child}
                        </div>
                    );
                })}
            </div>
            <div className="hidden md:block">
                <button
                    onClick={scrollNext}
                    disabled={isActive === pagination - 1}
                    aria-label={t("nextSlide")}
                    className="cursor-pointer disabled:opacity-30 disabled:cursor-default transition-opacity"
                >
                    <LuChevronRight className="text-green-400" strokeWidth={1} size={48}/>
                </button>
            </div>
            <div className="md:hidden flex justify-center items-center gap-2">
                {pagination > 1 && Array.from({length: pagination }).map((_, index) => (
                    <button
                        key={index}
                        onClick={() => scrollToSlide(index)}
                        className={`w-2 h-2 rounded-full transition-all duration-300 ${
                            isActive === index
                                ? "bg-green-500 w-4"
                                : "bg-neutral-600 hover:bg-neutral-400"
                        }`}
                        aria-label={`${t("goToSlide")} ${index + 1}`}
                    />
                ))}
            </div>
        </div>
    );
}
