"use client"

import { useEffect, useState } from "react"
import { Progress } from "@/components/ui/progress"

interface ProgressTrackerProps {
  level: "Beginner" | "Intermediate" | "Advanced"
  totalModules: number
}

export function ProgressTracker({ level, totalModules }: ProgressTrackerProps) {
  const [completedModules, setCompletedModules] = useState(0)

  useEffect(() => {
    const savedProgress = localStorage.getItem(`progress-${level.toLowerCase()}`)
    if (savedProgress) {
      const parsed = JSON.parse(savedProgress)
      const completed = Object.values(parsed).filter(Boolean).length
      setCompletedModules(completed)
    }
  }, [level])

  const progressPercentage = Math.round((completedModules / totalModules) * 100)

  const levelColors = {
    Beginner: "bg-beginner",
    Intermediate: "bg-intermediate",
    Advanced: "bg-advanced",
  }

  return (
    <div className="rounded-xl border border-border bg-card p-6">
      <div className="mb-4 flex items-center justify-between">
        <div>
          <h3 className="font-semibold text-foreground">Your Progress</h3>
          <p className="text-sm text-muted-foreground">
            {completedModules} of {totalModules} modules completed
          </p>
        </div>
        <div className="text-3xl font-bold text-foreground">{progressPercentage}%</div>
      </div>
      <Progress value={progressPercentage} className="h-3" />
      <div className="mt-4 flex items-center justify-between text-sm text-muted-foreground">
        <span>Just started</span>
        <span>Complete!</span>
      </div>
    </div>
  )
}
