"use client"

import React, { useRef, useState, MouseEvent } from "react"
import { cn } from "@/lib/utils"

interface TiltCardProps {
    children: React.ReactNode
    className?: string
}

export function TiltCard({ children, className }: TiltCardProps) {
    const cardRef = useRef<HTMLDivElement>(null)
    const [rotateX, setRotateX] = useState(0)
    const [rotateY, setRotateY] = useState(0)
    const [scale, setScale] = useState(1)

    const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
        if (!cardRef.current) return

        const rect = cardRef.current.getBoundingClientRect()
        const width = rect.width
        const height = rect.height

        // Calculate mouse position relative to center of card
        const mouseX = e.clientX - rect.left - width / 2
        const mouseY = e.clientY - rect.top - height / 2

        // Calculate rotation strength (20 degrees max)
        const yRotation = (mouseX / width) * 20
        const xRotation = (mouseY / height) * -20

        setRotateX(xRotation)
        setRotateY(yRotation)
    }

    const handleMouseEnter = () => {
        setScale(1.05)
    }

    const handleMouseLeave = () => {
        setRotateX(0)
        setRotateY(0)
        setScale(1)
    }

    return (
        <div
            ref={cardRef}
            onMouseMove={handleMouseMove}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
            className={cn("relative transition-transform duration-200 ease-out will-change-transform", className)}
            style={{
                transform: `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(${scale})`,
                transformStyle: "preserve-3d",
            }}
        >
            {children}
        </div>
    )
}
