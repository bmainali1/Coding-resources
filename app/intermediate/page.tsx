"use client"

import { useState, useCallback } from "react"
import Link from "next/link"
import { ArrowRight, BookOpen, Code, Trophy, ArrowLeft } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { ProgressTracker } from "@/components/progress-tracker"
import { ModuleCard, type Module } from "@/components/module-card"
import { ResourcesSection } from "@/components/resources-section"
import resourcesData from "@/lib/resources.json"
import type { Resource } from "@/components/resource-card"

const allResources = resourcesData.resources as Resource[]
const intermediateResources = allResources.filter(r => r.level === "Intermediate")
const beginnerResources = allResources.filter(r => r.level === "Beginner")

const intermediateModules: Module[] = [
  {
    id: "advanced-js",
    title: "Advanced JavaScript",
    description: "Deep dive into modern JavaScript features and async programming.",
    skills: ["ES6+", "Promises", "Async/Await", "Modules", "Closures"],
    checklist: [
      "Master ES6+ features (destructuring, spread, rest)",
      "Understand closures and scope",
      "Work with Promises and async/await",
      "Use JavaScript modules (import/export)",
      "Handle errors with try/catch"
    ],
    resources: [...intermediateResources, ...beginnerResources].filter(r => r.topics.includes("JavaScript")).slice(0, 6),
    project: {
      title: "Weather Dashboard",
      description: "Build a weather app that fetches data from a public API, handles loading states, and displays forecasts. Use async/await for API calls."
    },
    commonErrors: [
      { error: "Uncaught (in promise)", fix: "Add .catch() to your promises or wrap await in try/catch." },
      { error: "Module not found", fix: "Check your import paths and make sure you're using the correct syntax." }
    ]
  },
  {
    id: "react-fundamentals",
    title: "React Fundamentals",
    description: "Learn the most popular frontend framework for building user interfaces.",
    skills: ["Components", "JSX", "Props", "State", "Hooks"],
    checklist: [
      "Create functional components",
      "Write JSX and understand its rules",
      "Pass data with props",
      "Manage state with useState",
      "Handle side effects with useEffect"
    ],
    resources: intermediateResources.filter(r => r.topics.includes("React")).slice(0, 6),
    project: {
      title: "Task Management App",
      description: "Build a Trello-like task board with React. Include drag-and-drop (or simple move buttons), task categories, and local storage persistence."
    },
    commonErrors: [
      { error: "React Hook called conditionally", fix: "Hooks must be called at the top level, not inside conditions or loops." },
      { error: "Too many re-renders", fix: "Don't call setState directly in render. Use useEffect for side effects." }
    ]
  },
  {
    id: "react-advanced",
    title: "Advanced React Patterns",
    description: "Master advanced React concepts for building scalable applications.",
    skills: ["Context API", "Custom Hooks", "Performance", "Forms"],
    checklist: [
      "Share state with Context API",
      "Create reusable custom hooks",
      "Optimize with useMemo and useCallback",
      "Handle complex forms",
      "Implement proper component patterns"
    ],
    resources: intermediateResources.filter(r => r.topics.includes("React") || r.topics.includes("Web Dev")).slice(0, 6),
    project: {
      title: "E-commerce Product Page",
      description: "Build a product page with shopping cart, filters, and search. Use Context for cart state and custom hooks for product fetching."
    },
    commonErrors: [
      { error: "Context value undefined", fix: "Make sure your component is wrapped in the Context Provider." },
      { error: "Stale closure", fix: "Add all dependencies to the useEffect/useCallback dependency array." }
    ]
  },
  {
    id: "node-basics",
    title: "Node.js & Express",
    description: "Build backend servers and APIs with JavaScript.",
    skills: ["Node.js", "Express", "REST APIs", "Middleware", "Routing"],
    checklist: [
      "Set up a Node.js project",
      "Create an Express server",
      "Build RESTful API endpoints",
      "Use middleware for logging and parsing",
      "Handle errors properly"
    ],
    resources: intermediateResources.filter(r => r.topics.includes("Node.js") || r.topics.includes("Express") || r.topics.includes("APIs")).slice(0, 6),
    project: {
      title: "Blog API",
      description: "Build a REST API for a blog with CRUD operations for posts and comments. Include validation and error handling."
    },
    commonErrors: [
      { error: "CORS error", fix: "Install and configure the cors middleware in Express." },
      { error: "Cannot GET /route", fix: "Check that your route is defined and the HTTP method matches." }
    ]
  },
  {
    id: "databases",
    title: "Database Fundamentals",
    description: "Learn to store and retrieve data with both SQL and NoSQL databases.",
    skills: ["SQL", "MongoDB", "CRUD Operations", "Data Modeling"],
    checklist: [
      "Understand database types (SQL vs NoSQL)",
      "Perform CRUD operations",
      "Design database schemas",
      "Write queries and filters",
      "Connect databases to your Node.js app"
    ],
    resources: intermediateResources.filter(r => r.topics.includes("MongoDB") || r.topics.includes("Database")).slice(0, 6),
    project: {
      title: "Full-Stack Blog",
      description: "Connect your Blog API to a database. Implement user authentication and store posts/comments in MongoDB or PostgreSQL."
    },
    commonErrors: [
      { error: "MongoNetworkError", fix: "Check your connection string and make sure the database server is running." },
      { error: "Validation failed", fix: "Ensure the data you're saving matches your schema requirements." }
    ]
  },
  {
    id: "typescript",
    title: "TypeScript Essentials",
    description: "Add type safety to your JavaScript for better code quality.",
    skills: ["Types", "Interfaces", "Generics", "Type Guards"],
    checklist: [
      "Understand basic types",
      "Create interfaces and type aliases",
      "Use generics for reusable code",
      "Configure TypeScript projects",
      "Migrate JavaScript to TypeScript"
    ],
    resources: intermediateResources.filter(r => r.topics.includes("TypeScript")).slice(0, 6),
    project: {
      title: "Typed React App",
      description: "Convert one of your React projects to TypeScript. Add proper types for all components, props, and state."
    },
    commonErrors: [
      { error: "Type 'X' is not assignable", fix: "Check that your variable matches the expected type or update the type definition." },
      { error: "Property does not exist", fix: "Add the property to your interface or use optional chaining." }
    ]
  },
  {
    id: "fullstack-project",
    title: "Full-Stack Application",
    description: "Combine everything to build a complete full-stack application.",
    skills: ["React", "Node.js", "Database", "Authentication", "Deployment"],
    checklist: [
      "Design the full application architecture",
      "Build a React frontend with TypeScript",
      "Create a Node.js/Express backend",
      "Implement user authentication",
      "Deploy frontend and backend"
    ],
    resources: intermediateResources.filter(r => r.topics.includes("Full Stack") || r.topics.includes("Web Dev")).slice(0, 6),
    project: {
      title: "Social Media Dashboard",
      description: "Build a complete social media dashboard with user auth, posts, likes, and comments. Deploy it live for your portfolio!"
    },
    commonErrors: [
      { error: "Authentication token expired", fix: "Implement token refresh logic or prompt the user to log in again." },
      { error: "Deployment build failed", fix: "Check your build logs and ensure all dependencies are properly configured." }
    ]
  }
]

const projects = [
  "Weather Dashboard",
  "Task Management App",
  "E-commerce Product Page",
  "Blog API",
  "Full-Stack Blog",
  "Typed React App",
  "Social Media Dashboard"
]

export default function IntermediatePage() {
  const [, setRefreshKey] = useState(0)
  
  const handleProgressUpdate = useCallback(() => {
    setRefreshKey(k => k + 1)
  }, [])

  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      
      <main>
        {/* Hero Section */}
        <section className="relative overflow-hidden bg-gradient-to-b from-intermediate/10 via-background to-background pb-12 pt-8 md:pb-16 md:pt-12">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mb-6">
              <Link href="/" className="inline-flex items-center text-sm text-muted-foreground hover:text-foreground">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back to Home
              </Link>
            </div>
            
            <div className="flex flex-col gap-8 lg:flex-row lg:items-start lg:justify-between">
              <div className="max-w-2xl">
                <Badge className="mb-4 bg-intermediate/10 text-intermediate border-intermediate/20">Intermediate Level</Badge>
                <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
                  Level Up Your Skills
                </h1>
                <p className="mt-4 text-lg text-muted-foreground">
                  Ready to build real applications. Master React, Node.js, databases, and TypeScript. 
                  By the end, you'll create full-stack applications from scratch.
                </p>
                
                <div className="mt-6 flex flex-wrap gap-4">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <BookOpen className="h-4 w-4" />
                    <span>7 Modules</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Code className="h-4 w-4" />
                    <span>7 Projects</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Trophy className="h-4 w-4" />
                    <span>Achieve: Builder</span>
                  </div>
                </div>
              </div>

              <div className="w-full lg:w-96">
                <ProgressTracker level="Intermediate" totalModules={intermediateModules.length} />
              </div>
            </div>
          </div>
        </section>

        {/* Prerequisites & Goals */}
        <section className="border-b border-border bg-card/50 py-8">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-6 md:grid-cols-2">
              <Card className="bg-card">
                <CardHeader>
                  <CardTitle className="text-lg">Prerequisites</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li>• Solid HTML & CSS fundamentals</li>
                    <li>• JavaScript basics (variables, functions, loops)</li>
                    <li>• DOM manipulation experience</li>
                    <li>• Basic Git and GitHub usage</li>
                  </ul>
                </CardContent>
              </Card>

              <Card className="bg-card">
                <CardHeader>
                  <CardTitle className="text-lg">What You'll Be Able To Do</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li>• Build React applications with modern patterns</li>
                    <li>• Create REST APIs with Node.js and Express</li>
                    <li>• Work with databases (SQL and NoSQL)</li>
                    <li>• Build and deploy full-stack applications</li>
                  </ul>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Modules Section */}
        <section className="py-12 md:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="mb-8 text-2xl font-bold text-foreground">Learning Modules</h2>
            <div className="space-y-4">
              {intermediateModules.map((module, index) => (
                <ModuleCard
                  key={module.id}
                  module={module}
                  level="Intermediate"
                  moduleNumber={index + 1}
                  onProgressUpdate={handleProgressUpdate}
                />
              ))}
            </div>
          </div>
        </section>

        {/* Projects Summary */}
        <section className="bg-card/50 py-12 md:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="mb-8 text-2xl font-bold text-foreground">Projects You'll Build</h2>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {projects.map((project, index) => (
                <Card key={project} className="bg-card">
                  <CardContent className="flex items-center gap-4 pt-6">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-intermediate/10 text-sm font-semibold text-intermediate">
                      {index + 1}
                    </div>
                    <span className="font-medium text-foreground">{project}</span>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* All Intermediate Resources */}
        <ResourcesSection
          resources={intermediateResources}
          showFilters={true}
          initialLevel="Intermediate"
          title="All Intermediate Resources"
          description="Every free resource for intermediate developers"
        />

        {/* Next Level CTA */}
        <section className="bg-advanced py-12 md:py-16">
          <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
            <h2 className="text-2xl font-bold text-white sm:text-3xl">
              Ready to Master Advanced Concepts?
            </h2>
            <p className="mt-4 text-white/80">
              Take your skills to the professional level with advanced topics.
            </p>
            <Button asChild size="lg" variant="secondary" className="mt-8">
              <Link href="/advanced">
                Continue to Advanced
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  )
}
