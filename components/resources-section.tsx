"use client"

import { useState, useMemo } from "react"
import { Search, Filter, X } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { ResourceCard, type Resource } from "@/components/resource-card"

interface ResourcesSectionProps {
  resources: Resource[]
  showFilters?: boolean
  initialLevel?: string
  maxItems?: number
  title?: string
  description?: string
}

const levels = ["All Levels", "Beginner", "Intermediate", "Advanced"]
const providerTypes = ["All Providers", "YouTube", "Course Platform", "Documentation", "Practice Site"]
const allTopics = [
  "HTML", "CSS", "JavaScript", "React", "Node.js", "Python", 
  "Git", "Web Dev", "Algorithms", "Data Structures", "APIs", "TypeScript"
]

export function ResourcesSection({ 
  resources, 
  showFilters = true,
  initialLevel = "All Levels",
  maxItems,
  title = "Free Resources",
  description = "Curated, verified free resources to accelerate your learning"
}: ResourcesSectionProps) {
  const [searchQuery, setSearchQuery] = useState("")
  const [levelFilter, setLevelFilter] = useState(initialLevel)
  const [providerFilter, setProviderFilter] = useState("All Providers")
  const [selectedTopics, setSelectedTopics] = useState<string[]>([])

  const filteredResources = useMemo(() => {
    let filtered = resources

    // Search filter
    if (searchQuery) {
      const query = searchQuery.toLowerCase()
      filtered = filtered.filter(
        (r) =>
          r.title.toLowerCase().includes(query) ||
          r.description.toLowerCase().includes(query) ||
          r.provider.toLowerCase().includes(query) ||
          r.topics.some((t) => t.toLowerCase().includes(query))
      )
    }

    // Level filter
    if (levelFilter !== "All Levels") {
      filtered = filtered.filter((r) => r.level === levelFilter)
    }

    // Provider filter
    if (providerFilter !== "All Providers") {
      filtered = filtered.filter((r) => r.providerType === providerFilter)
    }

    // Topic filter
    if (selectedTopics.length > 0) {
      filtered = filtered.filter((r) =>
        selectedTopics.some((topic) => r.topics.includes(topic))
      )
    }

    return filtered
  }, [resources, searchQuery, levelFilter, providerFilter, selectedTopics])

  const displayedResources = maxItems 
    ? filteredResources.slice(0, maxItems) 
    : filteredResources

  const toggleTopic = (topic: string) => {
    setSelectedTopics((prev) =>
      prev.includes(topic)
        ? prev.filter((t) => t !== topic)
        : [...prev, topic]
    )
  }

  const clearFilters = () => {
    setSearchQuery("")
    setLevelFilter("All Levels")
    setProviderFilter("All Providers")
    setSelectedTopics([])
  }

  const hasActiveFilters = 
    searchQuery || 
    levelFilter !== "All Levels" || 
    providerFilter !== "All Providers" || 
    selectedTopics.length > 0

  return (
    <section id="resources" className="py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            {title}
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            {description}
          </p>
        </div>

        {showFilters && (
          <>
            {/* Search and Filters */}
            <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center">
              {/* Search */}
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  placeholder="Search resources by name, topic, or provider..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>

              {/* Dropdowns */}
              <div className="flex gap-2">
                <Select value={levelFilter} onValueChange={setLevelFilter}>
                  <SelectTrigger className="w-[140px]">
                    <SelectValue placeholder="Level" />
                  </SelectTrigger>
                  <SelectContent>
                    {levels.map((level) => (
                      <SelectItem key={level} value={level}>
                        {level}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>

                <Select value={providerFilter} onValueChange={setProviderFilter}>
                  <SelectTrigger className="w-[160px]">
                    <SelectValue placeholder="Provider" />
                  </SelectTrigger>
                  <SelectContent>
                    {providerTypes.map((type) => (
                      <SelectItem key={type} value={type}>
                        {type}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Topic Chips */}
            <div className="mb-8 flex flex-wrap items-center gap-2">
              <span className="text-sm font-medium text-muted-foreground">
                Topics:
              </span>
              {allTopics.map((topic) => (
                <Badge
                  key={topic}
                  variant={selectedTopics.includes(topic) ? "default" : "outline"}
                  className="cursor-pointer transition-colors"
                  onClick={() => toggleTopic(topic)}
                >
                  {topic}
                </Badge>
              ))}
              {hasActiveFilters && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={clearFilters}
                  className="ml-2 text-muted-foreground"
                >
                  <X className="mr-1 h-3 w-3" />
                  Clear all
                </Button>
              )}
            </div>
          </>
        )}

        {/* Results Count */}
        <div className="mb-6">
          <p className="text-sm text-muted-foreground">
            Showing {displayedResources.length} of {filteredResources.length} resources
            {maxItems && filteredResources.length > maxItems && (
              <span> (limited view)</span>
            )}
          </p>
        </div>

        {/* Resources Grid */}
        {displayedResources.length > 0 ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {displayedResources.map((resource) => (
              <ResourceCard key={resource.id} resource={resource} />
            ))}
          </div>
        ) : (
          <div className="rounded-xl border border-dashed border-border bg-secondary/30 py-16 text-center">
            <Filter className="mx-auto h-12 w-12 text-muted-foreground/50" />
            <h3 className="mt-4 text-lg font-medium text-foreground">No resources found</h3>
            <p className="mt-2 text-muted-foreground">
              Try adjusting your filters or search query
            </p>
            <Button variant="outline" onClick={clearFilters} className="mt-4 bg-transparent">
              Clear filters
            </Button>
          </div>
        )}
      </div>
    </section>
  )
}
