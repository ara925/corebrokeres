"use client"

import React, { useState } from "react"
import { cn } from "@/lib/utils"
import { ArrowRight, CheckCircle2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"

interface SlideCardProps {
    title: string
    subtitle: string
    description: string
    icon: React.ElementType
    buttonText: string
    href: string
    color?: string
    features?: string[]
}

export function SlideCard({
    title,
    subtitle,
    description,
    icon: Icon,
    buttonText,
    href,
    color = "bg-accent",
    features = []
}: SlideCardProps) {
    return (
        <div className="group relative h-[420px] w-full overflow-hidden rounded-[2rem] bg-white shadow-lg transition-all duration-500 hover:shadow-2xl">
            {/* Default State (Visible initially) */}
            <div className="absolute inset-0 flex flex-col items-center justify-center p-8 text-center transition-all duration-500 ease-in-out group-hover:-translate-y-full group-hover:opacity-0">
                <div className={cn("mb-6 flex h-24 w-24 items-center justify-center rounded-full text-white", color)}>
                    <Icon className="h-10 w-10 text-inherit" />
                </div>
                <h3 className="mb-2 text-3xl font-bold text-foreground">{title}</h3>
                <p className="text-muted-foreground">{subtitle}</p>
            </div>

            {/* Hover State (Slides up from bottom) */}
            <div className="absolute inset-0 flex translate-y-full flex-col items-start justify-center bg-secondary p-8 transition-all duration-500 ease-in-out group-hover:translate-y-0">
                <div className="mb-4 flex items-center gap-3">
                    <Icon className="h-8 w-8 text-primary" />
                    <h3 className="text-2xl font-bold text-foreground">{title}</h3>
                </div>

                <p className="mb-6 text-sm leading-relaxed text-muted-foreground">
                    {description}
                </p>

                {features.length > 0 && (
                    <ul className="mb-8 space-y-2">
                        {features.map((feature, i) => (
                            <li key={i} className="flex items-center gap-2 text-sm font-medium text-foreground">
                                <CheckCircle2 className="h-4 w-4 text-primary" />
                                {feature}
                            </li>
                        ))}
                    </ul>
                )}

                <Button asChild className="mt-auto w-full rounded-xl bg-primary text-primary-foreground shadow-sm hover:bg-primary/90 transition-colors">
                    <Link href={href}>
                        {buttonText}
                    </Link>
                </Button>
            </div>
        </div>
    )
}
