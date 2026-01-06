"use client"

import React, { useEffect, useState } from "react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { ArrowRight } from "lucide-react"

interface RotationItem {
    title: string
    description: string
    buttonText: string
    href: string
}

interface TextRotatorProps {
    items: RotationItem[]
    interval?: number
}

export function TextRotator({ items, interval = 5000 }: TextRotatorProps) {
    const [index, setIndex] = useState(0)
    const [isAnimating, setIsAnimating] = useState(false)

    useEffect(() => {
        const timer = setInterval(() => {
            setIsAnimating(true)
            setTimeout(() => {
                setIndex((prev) => (prev + 1) % items.length)
                setIsAnimating(false)
            }, 500) // Half of animation duration for toggle
        }, interval)

        return () => clearInterval(timer)
    }, [items.length, interval])

    const currentItem = items[index]

    return (
        <div className="relative min-h-[300px]">
            <div
                className={cn(
                    "transition-all duration-1000 ease-in-out",
                    isAnimating ? "opacity-0 translate-y-4" : "opacity-100 translate-y-0"
                )}
            >
                <h2 className="text-4xl lg:text-5xl font-bold mb-6 text-foreground">
                    {currentItem.title}
                </h2>
                <p className="text-xl text-muted-foreground leading-relaxed mb-8 max-w-xl">
                    {currentItem.description}
                </p>
                <Button asChild className="bg-accent text-accent-foreground hover:bg-accent/90 font-semibold rounded-full px-8 py-6 text-lg">
                    <Link href={currentItem.href}>
                        {currentItem.buttonText}
                        <ArrowRight className="ml-2 h-5 w-5" />
                    </Link>
                </Button>
            </div>

            {/* Progress Indicators */}
            <div className="absolute -left-8 top-1/2 -translate-y-1/2 flex flex-col gap-3">
                {items.map((_, i) => (
                    <div
                        key={i}
                        className={cn(
                            "w-1.5 h-1.5 rounded-full transition-all duration-300",
                            i === index ? "bg-primary h-6" : "bg-primary/20"
                        )}
                    />
                ))}
            </div>
        </div>
    )
}
