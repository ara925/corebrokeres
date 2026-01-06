"use client"

import { useEffect, useState } from "react"

export function ScrollProgress() {
    const [width, setWidth] = useState(0)

    useEffect(() => {
        const handleScroll = () => {
            const totalHeight = document.documentElement.scrollHeight - window.innerHeight
            const progress = (window.scrollY / totalHeight) * 100
            setWidth(progress)
        }

        window.addEventListener("scroll", handleScroll)
        return () => window.removeEventListener("scroll", handleScroll)
    }, [])

    return (
        <div className="fixed top-0 left-0 right-0 h-1.5 z-50 bg-transparent">
            <div
                className="h-full bg-accent shadow-[0_0_10px_rgba(22,163,74,0.4)]"
                style={{ width: `${width}%` }}
            />
        </div>
    )
}
