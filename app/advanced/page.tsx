"use client"

import { useState, useCallback } from "react"
import Link from "next/link"
import { ArrowRight, BookOpen, Code, Trophy, ArrowLeft, Zap } from "lucide-react"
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
const advancedResources = allResources.filter(r => r.level === "Advanced")

const advancedModules: Module[] = [
  {
    id: "system-design",
    title: "System Design Fundamentals",
    description: "Learn to design scalable, distributed systems that handle millions of users.",
    skills: ["Load Balancing", "Caching", "Database Sharding", "Microservices"],
    checklist: [
      "Understand horizontal vs vertical scaling",
      "Learn about load balancers and reverse proxies",
      "Master caching strategies (Redis, CDN)",
      "Design database sharding strategies",
      "Understand microservices architecture"
    ],
    resources: advancedResources.filter(r => 
      r.topics.some(t => ["System Design", "Architecture", "Backend"].includes(t))
    ).slice(0, 6),
    project: {
      title: "Design a URL Shortener",
      description: "Design a complete system architecture for a URL shortening service like bit.ly. Include database schema, API design, and scaling strategies."
    },
    commonErrors: [
      { error: "Over-engineering for small scale", fix: "Start simple. Only add complexity when you have real scaling needs." },
      { error: "Ignoring failure modes", fix: "Always consider what happens when components fail. Design for resilience." }
    ]
  },
  {
    id: "advanced-algorithms",
    title: "Advanced Algorithms & Data Structures",
    description: "Master complex algorithms for competitive programming and technical interviews.",
    skills: ["Dynamic Programming", "Graph Algorithms", "Trees", "Optimization"],
    checklist: [
      "Master dynamic programming patterns",
      "Implement advanced graph algorithms (Dijkstra, A*, Floyd-Warshall)",
      "Understand tree algorithms (segment trees, tries)",
      "Learn string algorithms (KMP, Rabin-Karp)",
      "Practice competitive programming problems"
    ],
    resources: advancedResources.filter(r => 
      r.topics.some(t => ["Algorithms", "Data Structures", "Problem Solving"].includes(t))
    ).slice(0, 6),
    project: {
      title: "Solve 50 Hard LeetCode Problems",
      description: "Complete 50 hard difficulty problems on LeetCode covering DP, graphs, and advanced data structures. Track your progress and review solutions."
    },
    commonErrors: [
      { error: "Jumping to code too quickly", fix: "Spend more time understanding the problem and planning your approach." },
      { error: "Missing edge cases", fix: "Always test with empty inputs, single elements, and boundary conditions." }
    ]
  },
  {
    id: "cloud-devops",
    title: "Cloud & DevOps",
    description: "Deploy, scale, and manage applications in the cloud with modern DevOps practices.",
    skills: ["Docker", "Kubernetes", "CI/CD", "AWS/GCP/Azure"],
    checklist: [
      "Containerize applications with Docker",
      "Orchestrate containers with Kubernetes",
      "Set up CI/CD pipelines (GitHub Actions, Jenkins)",
      "Deploy to cloud platforms (AWS, GCP, or Azure)",
      "Implement infrastructure as code (Terraform)"
    ],
    resources: advancedResources.filter(r => 
      r.topics.some(t => ["DevOps", "Cloud", "Docker", "AWS"].includes(t))
    ).slice(0, 6),
    project: {
      title: "Deploy a Microservices App",
      description: "Build and deploy a multi-service application using Docker and Kubernetes with automated CI/CD pipelines."
    },
    commonErrors: [
      { error: "Hardcoding secrets", fix: "Use environment variables and secret management tools like AWS Secrets Manager." },
      { error: "No health checks", fix: "Always implement health check endpoints for container orchestration." }
    ]
  },
  {
    id: "security",
    title: "Security & Performance",
    description: "Secure your applications and optimize for blazing-fast performance.",
    skills: ["OWASP Top 10", "Authentication", "Performance Profiling", "Caching"],
    checklist: [
      "Understand OWASP Top 10 vulnerabilities",
      "Implement secure authentication (OAuth, JWT)",
      "Learn to prevent XSS, CSRF, and SQL injection",
      "Profile and optimize application performance",
      "Implement effective caching strategies"
    ],
    resources: advancedResources.filter(r => 
      r.topics.some(t => ["Security", "Performance", "Authentication"].includes(t))
    ).slice(0, 6),
    project: {
      title: "Security Audit",
      description: "Perform a complete security audit on one of your existing projects. Identify vulnerabilities and implement fixes."
    },
    commonErrors: [
      { error: "Storing passwords in plain text", fix: "Always hash passwords with bcrypt or Argon2." },
      { error: "Trusting client-side validation", fix: "Always validate and sanitize input on the server side." }
    ]
  },
  {
    id: "databases-advanced",
    title: "Advanced Databases",
    description: "Master database design, optimization, and work with various database technologies.",
    skills: ["Query Optimization", "Indexing", "NoSQL", "Replication"],
    checklist: [
      "Optimize SQL queries with EXPLAIN",
      "Design effective indexing strategies",
      "Understand database replication and sharding",
      "Work with NoSQL databases (MongoDB, Redis)",
      "Implement database transactions correctly"
    ],
    resources: advancedResources.filter(r => 
      r.topics.some(t => ["Databases", "SQL", "NoSQL", "PostgreSQL"].includes(t))
    ).slice(0, 6),
    project: {
      title: "Database Performance Optimization",
      description: "Take a slow database and optimize it. Add indexes, rewrite queries, and implement caching to improve performance 10x."
    },
    commonErrors: [
      { error: "N+1 query problem", fix: "Use eager loading or batch queries to avoid multiple database round trips." },
      { error: "Missing indexes on foreign keys", fix: "Always index columns used in WHERE, JOIN, and ORDER BY clauses." }
    ]
  },
  {
    id: "distributed-systems",
    title: "Distributed Systems",
    description: "Understand the principles behind building reliable distributed systems.",
    skills: ["CAP Theorem", "Consensus", "Replication", "Fault Tolerance"],
    checklist: [
      "Understand the CAP theorem trade-offs",
      "Learn consensus algorithms (Raft, Paxos)",
      "Implement event-driven architectures",
      "Design for eventual consistency",
      "Build fault-tolerant systems"
    ],
    resources: advancedResources.filter(r => 
      r.topics.some(t => ["Distributed Systems", "System Design", "Architecture"].includes(t))
    ).slice(0, 6),
    project: {
      title: "Build a Distributed Key-Value Store",
      description: "Implement a simple distributed key-value store with replication and basic consensus."
    },
    commonErrors: [
      { error: "Assuming network is reliable", fix: "Design for network partitions and implement retry logic with exponential backoff." },
      { error: "Split-brain scenarios", fix: "Use consensus protocols and quorum-based decision making." }
    ]
  }
]

const projects = [
  "Design a URL Shortener",
  "50 Hard LeetCode Problems",
  "Microservices Deployment",
  "Security Audit",
  "Database Optimization",
  "Distributed Key-Value Store"
]

export default function AdvancedPage() {
  const [, setRefreshKey] = useState(0)
  
  const handleProgressUpdate = useCallback(() => {
    setRefreshKey(k => k + 1)
  }, [])

  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      
      <main>
        {/* Hero Section */}
        <section className="relative overflow-hidden border-b border-border pb-12 pt-8 md:pb-16 md:pt-12">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-transparent" />
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative">
            <div className="mb-6">
              <Link href="/" className="inline-flex items-center text-sm text-muted-foreground hover:text-foreground">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back to Home
              </Link>
            </div>
            
            <div className="flex flex-col gap-8 lg:flex-row lg:items-start lg:justify-between">
              <div className="max-w-2xl">
                <Badge className="mb-4 bg-primary/10 text-primary border-primary/20">
                  <Zap className="mr-1 h-3 w-3" />
                  Advanced Level
                </Badge>
                <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
                  Master the Craft
                </h1>
                <p className="mt-4 text-lg text-muted-foreground">
                  Deep dive into system design, distributed systems, advanced algorithms, 
                  and the skills that separate senior engineers from the rest.
                </p>
                
                <div className="mt-6 flex flex-wrap gap-4">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <BookOpen className="h-4 w-4" />
                    <span>6 Modules</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Code className="h-4 w-4" />
                    <span>6 Projects</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Trophy className="h-4 w-4" />
                    <span>Achieve: Expert</span>
                  </div>
                </div>
              </div>

              <div className="w-full lg:w-96">
                <ProgressTracker level="Advanced" totalModules={advancedModules.length} />
              </div>
            </div>
          </div>
        </section>

        {/* Prerequisites */}
        <section className="border-b border-border bg-card/50 py-8">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-6 md:grid-cols-2">
              <Card className="bg-card border-border">
                <CardHeader>
                  <CardTitle className="text-lg text-foreground">Prerequisites</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li>• Strong programming skills in at least one language</li>
                    <li>• Solid understanding of data structures & algorithms</li>
                    <li>• Experience building full-stack applications</li>
                    <li>• Familiarity with databases and APIs</li>
                  </ul>
                  <p className="mt-4 text-sm">
                    <Link href="/intermediate" className="text-primary hover:underline">
                      Review intermediate level first
                    </Link>
                  </p>
                </CardContent>
              </Card>

              <Card className="bg-card border-border">
                <CardHeader>
                  <CardTitle className="text-lg text-foreground">What You'll Be Able To Do</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li>• Design scalable distributed systems</li>
                    <li>• Ace technical interviews at top companies</li>
                    <li>• Deploy production-grade applications</li>
                    <li>• Lead technical architecture decisions</li>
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
              {advancedModules.map((module, index) => (
                <ModuleCard
                  key={module.id}
                  module={module}
                  level="Advanced"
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
                <Card key={project} className="bg-card border-border">
                  <CardContent className="flex items-center gap-4 pt-6">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10 text-sm font-semibold text-primary">
                      {index + 1}
                    </div>
                    <span className="font-medium text-foreground">{project}</span>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* All Advanced Resources */}
        <ResourcesSection
          resources={advancedResources}
          showFilters={true}
          initialLevel="Advanced"
          title="All Advanced Resources"
          description="Every free resource for advanced developers in one place"
        />

        {/* Navigation */}
        <section className="border-t border-border py-12">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
              <Link href="/intermediate">
                <Button variant="outline" className="gap-2 bg-transparent">
                  <ArrowLeft className="h-4 w-4" />
                  Back to Intermediate
                </Button>
              </Link>
              <Link href="/roadmap">
                <Button className="gap-2">
                  View Complete Roadmap
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  )
}
