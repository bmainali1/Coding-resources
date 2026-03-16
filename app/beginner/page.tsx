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
const beginnerResources = allResources.filter(r => r.level === "Beginner")

const beginnerModules: Module[] = [
  {
    id: "html-basics",
    title: "HTML Fundamentals",
    description: "Learn the building blocks of the web. HTML is the structure of every website.",
    skills: ["HTML5", "Semantic Tags", "Forms", "Accessibility"],
    checklist: [
      "Understand HTML document structure",
      "Learn semantic HTML elements (header, main, footer, article, section)",
      "Create forms with inputs, labels, and buttons",
      "Add images, links, and lists",
      "Understand basic accessibility (alt text, ARIA labels)"
    ],
    resources: beginnerResources.filter(r => r.topics.includes("HTML")).slice(0, 6),
    project: {
      title: "Personal Profile Page",
      description: "Create a simple personal profile page with your bio, a photo, and links to your social profiles. Use semantic HTML throughout."
    },
    commonErrors: [
      { error: "Forgetting to close tags", fix: "Always close your tags. Use an IDE with auto-close features." },
      { error: "Missing alt text on images", fix: "Every <img> needs an alt attribute for accessibility." }
    ]
  },
  {
    id: "css-basics",
    title: "CSS Styling Basics",
    description: "Make your websites beautiful. CSS controls the visual presentation of HTML.",
    skills: ["CSS Selectors", "Box Model", "Colors", "Typography"],
    checklist: [
      "Understand CSS selectors (element, class, id)",
      "Master the box model (margin, border, padding, content)",
      "Style text with fonts, sizes, and colors",
      "Add backgrounds and borders",
      "Understand CSS specificity"
    ],
    resources: beginnerResources.filter(r => r.topics.includes("CSS")).slice(0, 6),
    project: {
      title: "Styled Profile Page",
      description: "Take your HTML profile page and add CSS styling. Include custom fonts, colors, and a polished layout."
    },
    commonErrors: [
      { error: "CSS not applying", fix: "Check selector specificity and make sure the stylesheet is linked properly." },
      { error: "Margin collapse", fix: "Adjacent vertical margins collapse. Use padding or a border to prevent this." }
    ]
  },
  {
    id: "css-layout",
    title: "CSS Layout with Flexbox & Grid",
    description: "Master modern layout techniques to create responsive, complex designs.",
    skills: ["Flexbox", "CSS Grid", "Responsive Design", "Media Queries"],
    checklist: [
      "Master Flexbox for one-dimensional layouts",
      "Learn CSS Grid for two-dimensional layouts",
      "Create responsive designs with media queries",
      "Understand mobile-first design",
      "Build common layout patterns (header, sidebar, grid)"
    ],
    resources: beginnerResources.filter(r => r.topics.includes("Flexbox") || r.topics.includes("Grid") || r.topics.includes("CSS")).slice(0, 6),
    project: {
      title: "Responsive Landing Page",
      description: "Build a complete responsive landing page with a header, hero section, feature cards in a grid, and footer. It should look great on mobile and desktop."
    },
    commonErrors: [
      { error: "Flex items not wrapping", fix: "Add flex-wrap: wrap to the flex container." },
      { error: "Grid items overlapping", fix: "Check your grid-template-columns and ensure items fit the grid." }
    ]
  },
  {
    id: "js-basics",
    title: "JavaScript Fundamentals",
    description: "Add interactivity to your websites. JavaScript brings pages to life.",
    skills: ["Variables", "Functions", "Conditionals", "Loops", "Arrays"],
    checklist: [
      "Declare variables with let and const",
      "Write functions (regular and arrow)",
      "Use conditionals (if/else, switch)",
      "Iterate with loops (for, while, forEach)",
      "Work with arrays and objects"
    ],
    resources: beginnerResources.filter(r => r.topics.includes("JavaScript")).slice(0, 6),
    project: {
      title: "Interactive Quiz App",
      description: "Create a simple quiz with multiple choice questions. Track the score and show results at the end."
    },
    commonErrors: [
      { error: "undefined is not a function", fix: "Check that you're calling a function that exists and is spelled correctly." },
      { error: "Unexpected token", fix: "Look for missing brackets, parentheses, or semicolons." }
    ]
  },
  {
    id: "js-dom",
    title: "JavaScript & the DOM",
    description: "Manipulate web pages dynamically by interacting with the Document Object Model.",
    skills: ["DOM Selection", "Event Handling", "DOM Manipulation", "Forms"],
    checklist: [
      "Select elements with querySelector and getElementById",
      "Add event listeners for clicks, inputs, and more",
      "Create, modify, and remove DOM elements",
      "Handle form submissions",
      "Understand event bubbling and delegation"
    ],
    resources: beginnerResources.filter(r => r.topics.includes("JavaScript")).slice(0, 6),
    project: {
      title: "Todo List Application",
      description: "Build a todo list where users can add, complete, and delete tasks. Store tasks in localStorage."
    },
    commonErrors: [
      { error: "Cannot read property of null", fix: "The element doesn't exist when you're trying to select it. Make sure the DOM is loaded." },
      { error: "Event listener not firing", fix: "Check that you're attaching the listener to the correct element." }
    ]
  },
  {
    id: "git-basics",
    title: "Git & Version Control",
    description: "Track your code changes and collaborate with others using Git and GitHub.",
    skills: ["Git Basics", "GitHub", "Branching", "Pull Requests"],
    checklist: [
      "Initialize a Git repository",
      "Stage and commit changes",
      "Push to GitHub",
      "Create and merge branches",
      "Write meaningful commit messages"
    ],
    resources: beginnerResources.filter(r => r.topics.includes("Git") || r.topics.includes("GitHub")).slice(0, 6),
    project: {
      title: "GitHub Portfolio",
      description: "Push all your beginner projects to GitHub. Create a README for each project explaining what it does."
    },
    commonErrors: [
      { error: "Merge conflict", fix: "Open the conflicting file, resolve the differences, then add and commit." },
      { error: "Detached HEAD state", fix: "Checkout a branch with git checkout main to get back on track." }
    ]
  },
  {
    id: "first-website",
    title: "Build Your First Complete Website",
    description: "Put it all together to create a complete, professional website.",
    skills: ["Project Planning", "HTML", "CSS", "JavaScript", "Git"],
    checklist: [
      "Plan your website structure and content",
      "Create a multi-page website with navigation",
      "Add CSS styling and responsive design",
      "Include JavaScript interactivity",
      "Deploy to GitHub Pages"
    ],
    resources: beginnerResources.filter(r => r.topics.includes("Web Dev") || r.topics.includes("Projects")).slice(0, 6),
    project: {
      title: "Personal Portfolio Website",
      description: "Build and deploy a complete personal portfolio website showcasing your projects, skills, and contact information. This is your capstone beginner project!"
    },
    commonErrors: [
      { error: "Links not working after deploy", fix: "Use relative paths and make sure file names match exactly (case-sensitive)." },
      { error: "Styles not loading", fix: "Check your CSS file path and ensure it's correctly linked in your HTML." }
    ]
  }
]

const projects = [
  "Personal Profile Page",
  "Styled Profile Page",
  "Responsive Landing Page",
  "Interactive Quiz App",
  "Todo List Application",
  "Personal Portfolio Website"
]

export default function BeginnerPage() {
  const [, setRefreshKey] = useState(0)
  
  const handleProgressUpdate = useCallback(() => {
    setRefreshKey(k => k + 1)
  }, [])

  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      
      <main>
        {/* Hero Section */}
        <section className="relative overflow-hidden bg-gradient-to-b from-beginner/10 via-background to-background pb-12 pt-8 md:pb-16 md:pt-12">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mb-6">
              <Link href="/" className="inline-flex items-center text-sm text-muted-foreground hover:text-foreground">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back to Home
              </Link>
            </div>
            
            <div className="flex flex-col gap-8 lg:flex-row lg:items-start lg:justify-between">
              <div className="max-w-2xl">
                <Badge className="mb-4 bg-beginner/10 text-beginner border-beginner/20">Beginner Level</Badge>
                <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
                  Start Your Coding Journey
                </h1>
                <p className="mt-4 text-lg text-muted-foreground">
                  Perfect for complete beginners. Learn HTML, CSS, JavaScript, and Git from scratch. 
                  By the end, you'll build and deploy your own portfolio website.
                </p>
                
                <div className="mt-6 flex flex-wrap gap-4">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <BookOpen className="h-4 w-4" />
                    <span>7 Modules</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Code className="h-4 w-4" />
                    <span>6 Projects</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Trophy className="h-4 w-4" />
                    <span>Achieve: Starter</span>
                  </div>
                </div>
              </div>

              <div className="w-full lg:w-96">
                <ProgressTracker level="Beginner" totalModules={beginnerModules.length} />
              </div>
            </div>
          </div>
        </section>

        {/* Who This Is For */}
        <section className="border-b border-border bg-card/50 py-8">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-6 md:grid-cols-2">
              <Card className="bg-card">
                <CardHeader>
                  <CardTitle className="text-lg">Who This Is For</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li>• Complete beginners with no coding experience</li>
                    <li>• Students starting their first programming course</li>
                    <li>• Adults exploring tech as a career change</li>
                    <li>• Anyone who wants to build websites</li>
                  </ul>
                </CardContent>
              </Card>

              <Card className="bg-card">
                <CardHeader>
                  <CardTitle className="text-lg">What You'll Be Able To Do</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li>• Build responsive websites from scratch</li>
                    <li>• Write JavaScript to add interactivity</li>
                    <li>• Use Git and GitHub for version control</li>
                    <li>• Deploy websites for the world to see</li>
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
              {beginnerModules.map((module, index) => (
                <ModuleCard
                  key={module.id}
                  module={module}
                  level="Beginner"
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
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-beginner/10 text-sm font-semibold text-beginner">
                      {index + 1}
                    </div>
                    <span className="font-medium text-foreground">{project}</span>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* All Beginner Resources */}
        <ResourcesSection
          resources={beginnerResources}
          showFilters={true}
          initialLevel="Beginner"
          title="All Beginner Resources"
          description="Every free resource for beginners in one place"
        />

        {/* Next Level CTA */}
        <section className="bg-intermediate py-12 md:py-16">
          <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
            <h2 className="text-2xl font-bold text-white sm:text-3xl">
              Ready for the Next Challenge?
            </h2>
            <p className="mt-4 text-white/80">
              Once you've completed the beginner modules, level up to intermediate.
            </p>
            <Button asChild size="lg" variant="secondary" className="mt-8">
              <Link href="/intermediate">
                Continue to Intermediate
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
