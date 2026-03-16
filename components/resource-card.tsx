"use client"

import { useState } from "react"
import { ExternalLink, Clock, Tag } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card"

export interface Resource {
  id: number
  title: string
  provider: string
  providerType: string
  level: "Beginner" | "Intermediate" | "Advanced"
  topics: string[]
  description: string
  url: string
  cost: string
  estimatedTime: string
  whyIncluded: string
  thumbnail: string
}

interface ResourceCardProps {
  resource: Resource
}

export function ResourceCard({ resource }: ResourceCardProps) {
  const [imgError, setImgError] = useState(false)

  const levelColors = {
    Beginner: "bg-beginner/10 text-beginner border-beginner/20",
    Intermediate: "bg-intermediate/10 text-intermediate border-intermediate/20",
    Advanced: "bg-advanced/10 text-advanced border-advanced/20",
  }

  const costBadgeColor = resource.cost === "FREE" 
    ? "bg-beginner/10 text-beginner border-beginner/20" 
    : resource.cost.includes("PAID")
    ? "bg-amber-500/10 text-amber-600 border-amber-500/20"
    : "bg-muted text-muted-foreground border-border"

  return (
    <Card className="group flex h-full flex-col overflow-hidden transition-all duration-300 hover:shadow-lg hover:shadow-primary/5 hover:-translate-y-0.5">
      {/* Thumbnail */}
      <div className="relative h-40 overflow-hidden bg-secondary">
        {!imgError ? (
          <img
            src={resource.thumbnail || "/placeholder.svg"}
            alt={`${resource.title} thumbnail`}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
            onError={() => setImgError(true)}
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-primary/10 to-accent/10">
            <div className="text-4xl font-bold text-primary/30">
              {resource.provider.charAt(0)}
            </div>
            <span className="mt-2 text-xs text-muted-foreground">{resource.providerType}</span>
          </div>
        )}
        {/* Level Badge Overlay */}
        <Badge 
          variant="outline" 
          className={`absolute left-3 top-3 ${levelColors[resource.level]}`}
        >
          {resource.level}
        </Badge>
      </div>

      <CardHeader className="pb-2">
        <div className="flex items-start justify-between gap-2">
          <h3 className="line-clamp-2 font-semibold leading-tight text-foreground">
            {resource.title}
          </h3>
        </div>
        <p className="text-sm text-muted-foreground">{resource.provider}</p>
      </CardHeader>

      <CardContent className="flex-1 pb-2">
        <p className="mb-3 line-clamp-2 text-sm text-muted-foreground">
          {resource.description}
        </p>
        
        {/* Topics */}
        <div className="flex flex-wrap gap-1.5">
          {resource.topics.slice(0, 3).map((topic) => (
            <Badge 
              key={topic} 
              variant="secondary" 
              className="text-xs font-normal"
            >
              {topic}
            </Badge>
          ))}
          {resource.topics.length > 3 && (
            <Badge variant="secondary" className="text-xs font-normal">
              +{resource.topics.length - 3}
            </Badge>
          )}
        </div>
      </CardContent>

      <CardFooter className="flex flex-col gap-3 pt-0">
        {/* Meta Info */}
        <div className="flex w-full items-center justify-between text-xs text-muted-foreground">
          <div className="flex items-center gap-1">
            <Clock className="h-3.5 w-3.5" />
            <span>{resource.estimatedTime}</span>
          </div>
          <Badge variant="outline" className={`text-xs ${costBadgeColor}`}>
            {resource.cost === "FREE CONTENT / PAID CERTIFICATE" ? "Free*" : resource.cost}
          </Badge>
        </div>

        {/* CTA */}
        <Button asChild className="w-full" size="sm">
          <a href={resource.url} target="_blank" rel="noopener noreferrer">
            Open Resource
            <ExternalLink className="ml-2 h-4 w-4" />
          </a>
        </Button>
      </CardFooter>
    </Card>
  )
}
