"use client"

import { useEffect, useRef, useState, ReactNode } from "react"

interface ScrollAnimationProps {
    children: ReactNode
    className?: string
    delay?: number
    animation?: "fade-up" | "fade-in" | "slide-left" | "slide-right" | "scale"
}

export function ScrollAnimation({
    children,
    className = "",
    delay = 0,
    animation = "fade-up"
}: ScrollAnimationProps) {
    const [isVisible, setIsVisible] = useState(false)
    const ref = useRef<HTMLDivElement>(null)

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        setIsVisible(true)
                    }
                })
            },
            { threshold: 0.1, rootMargin: "0px 0px -50px 0px" }
        )

        if (ref.current) {
            observer.observe(ref.current)
        }

        return () => observer.disconnect()
    }, [])

    const getAnimationClass = () => {
        switch (animation) {
            case "fade-up":
                return "animate-fade-in-up"
            case "fade-in":
                return "animate-fade-in"
            case "slide-left":
                return "animate-slide-in-left"
            case "slide-right":
                return "animate-slide-in-right"
            case "scale":
                return "animate-scale-in"
            default:
                return "animate-fade-in-up"
        }
    }

    const getDelayClass = () => {
        if (delay === 0) return ""
        if (delay <= 100) return "animation-delay-100"
        if (delay <= 200) return "animation-delay-200"
        if (delay <= 300) return "animation-delay-300"
        if (delay <= 400) return "animation-delay-400"
        if (delay <= 500) return "animation-delay-500"
        if (delay <= 600) return "animation-delay-600"
        if (delay <= 800) return "animation-delay-800"
        return "animation-delay-1000"
    }

    return (
        <div
            ref={ref}
            className={`${className} ${isVisible ? `${getAnimationClass()} ${getDelayClass()}` : "opacity-0"}`}
            style={{ animationFillMode: "forwards" }}
        >
            {children}
        </div>
    )
}
