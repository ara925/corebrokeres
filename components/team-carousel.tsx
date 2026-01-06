"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { ArrowRight } from "lucide-react"

interface TeamMember {
  name: string
  role: string
  experience: string
  image: string
  slug: string
}

interface TeamCarouselProps {
  team: TeamMember[]
}

export function TeamCarousel({ team }: TeamCarouselProps) {
  const duplicatedTeam = [...team, ...team, ...team]

  return (
    <div className="relative overflow-hidden">
      {/* Gradient overlays */}
      <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-background to-transparent z-10 pointer-events-none" />
      <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-background to-transparent z-10 pointer-events-none" />

      <div className="flex gap-6 animate-scroll hover:pause">
        {duplicatedTeam.map((member, index) => (
          <div key={`${member.slug}-${index}`} className="flex-shrink-0 w-[320px]">
            <Card className="group hover:shadow-2xl transition-all duration-500 border-0 bg-white rounded-3xl overflow-hidden h-full">
              <CardContent className="p-0">
                {/* Image container */}
                <div className="aspect-[3/4] overflow-hidden bg-muted/30">
                  <img
                    src={member.image || "/placeholder.svg?height=600&width=450&query=professional headshot"}
                    alt={member.name}
                    className="h-full w-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                {/* Content */}
                <div className="p-6 space-y-4">
                  <div>
                    <h3 className="text-xl font-bold mb-1 group-hover:text-accent transition-colors duration-300">
                      {member.name}
                    </h3>
                    <p className="text-accent font-semibold text-sm">{member.role}</p>
                    <p className="text-muted-foreground text-sm">{member.experience} experience</p>
                  </div>
                  <Button
                    variant="outline"
                    size="sm"
                    asChild
                    className="w-full bg-transparent border-2 border-border hover:border-accent hover:bg-accent hover:text-accent-foreground rounded-xl transition-all duration-300 group/btn"
                  >
                    <Link href={`/team/${member.slug}`} className="flex items-center justify-center gap-2">
                      Read Full Bio
                      <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform duration-300" />
                    </Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        ))}
      </div>
    </div>
  )
}
