"use client"

import { useState, useEffect } from "react"
import { ChevronDown, CheckCircle2, Circle, AlertTriangle, Lightbulb, ExternalLink } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible"
import { ResourceCard, type Resource } from "@/components/resource-card"
import { cn } from "@/lib/utils"

export interface Module {
  id: string
  title: string
  description: string
  skills: string[]
  checklist: string[]
  resources: Resource[]
  project: {
    title: string
    description: string
  }
  commonErrors?: {
    error: string
    fix: string
  }[]
}

interface ModuleCardProps {
  module: Module
  level: "Beginner" | "Intermediate" | "Advanced"
  moduleNumber: number
  onProgressUpdate: () => void
}

export function ModuleCard({ module, level, moduleNumber, onProgressUpdate }: ModuleCardProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [checkedItems, setCheckedItems] = useState<Record<string, boolean>>({})

  useEffect(() => {
    const savedProgress = localStorage.getItem(`module-${level.toLowerCase()}-${module.id}`)
    if (savedProgress) {
      setCheckedItems(JSON.parse(savedProgress))
    }
  }, [level, module.id])

  const handleCheck = (item: string, checked: boolean) => {
    const newCheckedItems = { ...checkedItems, [item]: checked }
    setCheckedItems(newCheckedItems)
    localStorage.setItem(`module-${level.toLowerCase()}-${module.id}`, JSON.stringify(newCheckedItems))
    
    // Update level progress
    const allModulesProgress = JSON.parse(localStorage.getItem(`progress-${level.toLowerCase()}`) || '{}')
    const moduleComplete = module.checklist.every(item => newCheckedItems[item])
    allModulesProgress[module.id] = moduleComplete
    localStorage.setItem(`progress-${level.toLowerCase()}`, JSON.stringify(allModulesProgress))
    onProgressUpdate()
  }

  const completedCount = Object.values(checkedItems).filter(Boolean).length
  const isModuleComplete = completedCount === module.checklist.length

  const levelColors = {
    Beginner: "border-beginner/30 hover:border-beginner/50",
    Intermediate: "border-intermediate/30 hover:border-intermediate/50",
    Advanced: "border-advanced/30 hover:border-advanced/50",
  }

  const levelAccentColors = {
    Beginner: "text-beginner",
    Intermediate: "text-intermediate",
    Advanced: "text-advanced",
  }

  return (
    <Card className={cn("transition-all", levelColors[level])}>
      <Collapsible open={isOpen} onOpenChange={setIsOpen}>
        <CollapsibleTrigger asChild>
          <CardHeader className="cursor-pointer hover:bg-secondary/30">
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-start gap-4">
                <div className={cn(
                  "flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-sm font-semibold",
                  isModuleComplete ? "bg-beginner/20 text-beginner" : "bg-secondary text-muted-foreground"
                )}>
                  {isModuleComplete ? (
                    <CheckCircle2 className="h-5 w-5" />
                  ) : (
                    moduleNumber
                  )}
                </div>
                <div>
                  <CardTitle className="text-lg">{module.title}</CardTitle>
                  <p className="mt-1 text-sm text-muted-foreground">{module.description}</p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {module.skills.map((skill) => (
                      <Badge key={skill} variant="secondary" className="text-xs">
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-sm text-muted-foreground">
                  {completedCount}/{module.checklist.length}
                </span>
                <ChevronDown className={cn(
                  "h-5 w-5 text-muted-foreground transition-transform",
                  isOpen && "rotate-180"
                )} />
              </div>
            </div>
          </CardHeader>
        </CollapsibleTrigger>

        <CollapsibleContent>
          <CardContent className="border-t border-border pt-6">
            {/* Checklist */}
            <div className="mb-8">
              <h4 className="mb-4 font-semibold text-foreground">Learning Checklist</h4>
              <div className="space-y-3">
                {module.checklist.map((item) => (
                  <div key={item} className="flex items-center gap-3">
                    <Checkbox
                      id={`${module.id}-${item}`}
                      checked={checkedItems[item] || false}
                      onCheckedChange={(checked) => handleCheck(item, checked as boolean)}
                    />
                    <label
                      htmlFor={`${module.id}-${item}`}
                      className={cn(
                        "text-sm cursor-pointer",
                        checkedItems[item] ? "text-muted-foreground line-through" : "text-foreground"
                      )}
                    >
                      {item}
                    </label>
                  </div>
                ))}
              </div>
            </div>

            {/* Resources */}
            <div className="mb-8">
              <h4 className="mb-4 font-semibold text-foreground">Recommended Resources</h4>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {module.resources.slice(0, 6).map((resource) => (
                  <ResourceCard key={resource.id} resource={resource} />
                ))}
              </div>
            </div>

            {/* Project */}
            <div className="mb-8 rounded-xl border border-primary/20 bg-primary/5 p-6">
              <div className="mb-2 flex items-center gap-2">
                <Lightbulb className={cn("h-5 w-5", levelAccentColors[level])} />
                <h4 className="font-semibold text-foreground">Mini Project</h4>
              </div>
              <h5 className="mb-2 text-lg font-medium text-foreground">{module.project.title}</h5>
              <p className="text-sm text-muted-foreground">{module.project.description}</p>
            </div>

            {/* Common Errors */}
            {module.commonErrors && module.commonErrors.length > 0 && (
              <div>
                <h4 className="mb-4 flex items-center gap-2 font-semibold text-foreground">
                  <AlertTriangle className="h-5 w-5 text-amber-500" />
                  Common Errors & Fixes
                </h4>
                <div className="space-y-3">
                  {module.commonErrors.map((err, idx) => (
                    <div key={idx} className="rounded-lg border border-border bg-secondary/30 p-4">
                      <p className="mb-1 text-sm font-medium text-foreground">Error: {err.error}</p>
                      <p className="text-sm text-muted-foreground">Fix: {err.fix}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </CardContent>
        </CollapsibleContent>
      </Collapsible>
    </Card>
  )
}
