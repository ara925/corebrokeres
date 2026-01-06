"use client"

import React, { useEffect, useState } from "react"
import { cn } from "@/lib/utils"

interface TextRevealProps {
    text: string
    className?: string
    delay?: number
}

export function TextReveal({ text, className, delay = 0 }: TextRevealProps) {
    const [isMounted, setIsMounted] = useState(false)

    useEffect(() => {
        const timer = setTimeout(() => {
            setIsMounted(true)
        }, 100)
        return () => clearTimeout(timer)
    }, [])

    const words = text.split(" ")

    return (
        <span className={cn("inline-block", className)}>
            {words.map((word, index) => (
                <span
                    key={index}
                    className="inline-block overflow-hidden mr-[0.25em] align-top"
                >
                    <span
                        className={cn(
                            "inline-block transform transition-all duration-700 ease-[cubic-bezier(0.2,0.65,0.3,0.9)]",
                            isMounted ? "translate-y-0 opacity-100" : "translate-y-[100%] opacity-0"
                        )}
                        style={{ transitionDelay: `${delay + (index * 100)}ms` }}
                    >
                        {word}
                    </span>
                </span>
            ))}
        </span>
    )
}
