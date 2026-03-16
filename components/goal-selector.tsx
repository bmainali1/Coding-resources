"use client"

import { useState, useEffect } from "react"
import { GraduationCap, Briefcase, Check } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { cn } from "@/lib/utils"

type Goal = "student" | "adult" | null

export function GoalSelector() {
  const [selectedGoal, setSelectedGoal] = useState<Goal>(null)

  useEffect(() => {
    const savedGoal = localStorage.getItem("learningGoal") as Goal
    if (savedGoal) {
      setSelectedGoal(savedGoal)
    }
  }, [])

  const handleSelectGoal = (goal: Goal) => {
    setSelectedGoal(goal)
    if (goal) {
      localStorage.setItem("learningGoal", goal)
    }
  }

  return (
    <section className="py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Choose Your Goal
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            We&apos;ll personalize your learning path based on your situation
          </p>
        </div>

        <div className="mx-auto grid max-w-3xl gap-6 md:grid-cols-2">
          {/* Student Path */}
          <Card 
            className={cn(
              "cursor-pointer transition-all duration-300 hover:shadow-lg",
              selectedGoal === "student" 
                ? "border-primary ring-2 ring-primary ring-offset-2" 
                : "border-border hover:border-primary/50"
            )}
            onClick={() => handleSelectGoal("student")}
          >
            <CardHeader className="text-center">
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10">
                <GraduationCap className="h-8 w-8 text-primary" />
              </div>
              <CardTitle className="flex items-center justify-center gap-2 text-xl">
                Student
                {selectedGoal === "student" && (
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-primary">
                    <Check className="h-3 w-3 text-primary-foreground" />
                  </span>
                )}
              </CardTitle>
              <CardDescription>College/University Student</CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>• Structured learning alongside coursework</li>
                <li>• Build portfolio for internships</li>
                <li>• Focus on fundamentals first</li>
                <li>• Recommended: 10-15 hours/week</li>
              </ul>
            </CardContent>
          </Card>

          {/* Adult Path */}
          <Card 
            className={cn(
              "cursor-pointer transition-all duration-300 hover:shadow-lg",
              selectedGoal === "adult" 
                ? "border-primary ring-2 ring-primary ring-offset-2" 
                : "border-border hover:border-primary/50"
            )}
            onClick={() => handleSelectGoal("adult")}
          >
            <CardHeader className="text-center">
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-accent/10">
                <Briefcase className="h-8 w-8 text-accent" />
              </div>
              <CardTitle className="flex items-center justify-center gap-2 text-xl">
                Adult Learner
                {selectedGoal === "adult" && (
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-primary">
                    <Check className="h-3 w-3 text-primary-foreground" />
                  </span>
                )}
              </CardTitle>
              <CardDescription>Career Changer / Upskiller</CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>• Flexible, self-paced learning</li>
                <li>• Focus on practical, job-ready skills</li>
                <li>• Build projects relevant to your goals</li>
                <li>• Recommended: 5-10 hours/week</li>
              </ul>
            </CardContent>
          </Card>
        </div>

        {selectedGoal && (
          <div className="mt-8 text-center">
            <p className="text-sm text-muted-foreground">
              Great choice! Your recommendations are now personalized for {selectedGoal === "student" ? "students" : "adult learners"}.
            </p>
          </div>
        )}
      </div>
    </section>
  )
}
