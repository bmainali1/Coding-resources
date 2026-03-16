"use client";

import { useState } from "react";
import Link from "next/link";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  ArrowRight,
  CheckCircle2,
  Circle,
  BookOpen,
  Code,
  Rocket,
  Star,
  Download,
  Share2,
} from "lucide-react";

const roadmapStages = [
  {
    level: "beginner",
    title: "Foundation",
    duration: "2-4 months",
    color: "teal",
    description: "Build your programming fundamentals from scratch.",
    milestones: [
      {
        title: "Learn HTML & CSS",
        description: "Structure and style web pages",
        resources: ["MDN Web Docs", "freeCodeCamp", "W3Schools"],
        projects: ["Personal portfolio page", "Recipe website", "Landing page"],
      },
      {
        title: "Master JavaScript Basics",
        description: "Variables, functions, loops, and DOM manipulation",
        resources: ["JavaScript.info", "Eloquent JavaScript", "Codecademy"],
        projects: ["Calculator", "To-do list", "Quiz app"],
      },
      {
        title: "Version Control with Git",
        description: "Track changes and collaborate with others",
        resources: ["Git Documentation", "GitHub Learning Lab"],
        projects: ["Create first repository", "Make pull requests"],
      },
      {
        title: "Command Line Basics",
        description: "Navigate and use terminal efficiently",
        resources: ["Command Line Crash Course", "Linux Journey"],
        projects: ["Automate file organization", "Write bash scripts"],
      },
    ],
  },
  {
    level: "intermediate",
    title: "Specialization",
    duration: "4-8 months",
    color: "blue",
    description: "Choose your path and build real-world applications.",
    milestones: [
      {
        title: "Choose a Framework",
        description: "React, Vue, Angular, or backend frameworks",
        resources: ["React.dev", "Vue.js Docs", "The Odin Project"],
        projects: ["Full CRUD application", "API integration project"],
      },
      {
        title: "Database Fundamentals",
        description: "SQL, NoSQL, and data modeling",
        resources: ["PostgreSQL Tutorial", "MongoDB University"],
        projects: ["Design database schema", "Build data-driven app"],
      },
      {
        title: "API Development",
        description: "REST APIs, authentication, and best practices",
        resources: ["REST API Tutorial", "Auth0 Docs"],
        projects: ["Build a REST API", "Implement authentication"],
      },
      {
        title: "Testing & Debugging",
        description: "Unit tests, integration tests, and debugging tools",
        resources: ["Jest Documentation", "Testing Library Docs"],
        projects: ["Write test suite", "Debug production issues"],
      },
    ],
  },
  {
    level: "advanced",
    title: "Mastery",
    duration: "6-12 months",
    color: "orange",
    description: "Architect systems and lead engineering efforts.",
    milestones: [
      {
        title: "System Design",
        description: "Design scalable, distributed systems",
        resources: ["System Design Primer", "ByteByteGo"],
        projects: ["Design URL shortener", "Design chat system"],
      },
      {
        title: "Cloud & DevOps",
        description: "Deploy and manage applications at scale",
        resources: ["AWS Free Tier", "Kubernetes Docs"],
        projects: ["Set up CI/CD pipeline", "Deploy to cloud"],
      },
      {
        title: "Performance Optimization",
        description: "Profile and optimize for speed",
        resources: ["Web.dev Performance", "Chrome DevTools"],
        projects: ["Optimize existing app", "Implement caching"],
      },
      {
        title: "Security Best Practices",
        description: "Secure applications against vulnerabilities",
        resources: ["OWASP Top 10", "PortSwigger Academy"],
        projects: ["Security audit", "Implement auth flow"],
      },
    ],
  },
];

const getLevelColors = (level: string) => {
  switch (level) {
    case "beginner":
      return {
        bg: "bg-teal-50 dark:bg-teal-950/30",
        border: "border-teal-200 dark:border-teal-800",
        text: "text-teal-600 dark:text-teal-400",
        badge: "bg-teal-100 text-teal-700 dark:bg-teal-900/50 dark:text-teal-300",
        button: "bg-teal-600 hover:bg-teal-700 text-white",
      };
    case "intermediate":
      return {
        bg: "bg-blue-50 dark:bg-blue-950/30",
        border: "border-blue-200 dark:border-blue-800",
        text: "text-blue-600 dark:text-blue-400",
        badge: "bg-blue-100 text-blue-700 dark:bg-blue-900/50 dark:text-blue-300",
        button: "bg-blue-600 hover:bg-blue-700 text-white",
      };
    case "advanced":
      return {
        bg: "bg-orange-50 dark:bg-orange-950/30",
        border: "border-orange-200 dark:border-orange-800",
        text: "text-orange-600 dark:text-orange-400",
        badge: "bg-orange-100 text-orange-700 dark:bg-orange-900/50 dark:text-orange-300",
        button: "bg-orange-600 hover:bg-orange-700 text-white",
      };
    default:
      return {
        bg: "bg-muted",
        border: "border-border",
        text: "text-primary",
        badge: "bg-primary/10 text-primary",
        button: "bg-primary hover:bg-primary/90 text-primary-foreground",
      };
  }
};

export default function RoadmapPage() {
  const [completedMilestones, setCompletedMilestones] = useState<string[]>([]);

  const toggleMilestone = (milestoneId: string) => {
    setCompletedMilestones((prev) =>
      prev.includes(milestoneId)
        ? prev.filter((id) => id !== milestoneId)
        : [...prev, milestoneId]
    );
  };

  const totalMilestones = roadmapStages.reduce(
    (acc, stage) => acc + stage.milestones.length,
    0
  );
  const progress = Math.round(
    (completedMilestones.length / totalMilestones) * 100
  );

  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />

      <main>
        {/* Hero Section */}
        <section className="relative overflow-hidden border-b border-border bg-gradient-to-br from-primary/5 via-background to-accent/5">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/10 via-transparent to-transparent" />
          <div className="container relative mx-auto px-4 py-16 md:py-24">
            <div className="max-w-3xl mx-auto text-center">
              <Badge className="mb-4" variant="outline">
                <Star className="h-3 w-3 mr-1" />
                Complete Learning Path
              </Badge>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-foreground mb-6 text-balance">
                Developer Roadmap
              </h1>
              <p className="text-xl text-muted-foreground mb-8">
                A structured path from complete beginner to professional
                developer. Track your progress and never wonder what to learn
                next.
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <Button size="lg" className="gap-2">
                  <Download className="h-4 w-4" />
                  Download PDF
                </Button>
                <Button size="lg" variant="outline" className="gap-2 bg-transparent">
                  <Share2 className="h-4 w-4" />
                  Share Roadmap
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Progress Bar */}
        <section className="border-b border-border bg-card/50">
          <div className="container mx-auto px-4 py-8">
            <div className="max-w-3xl mx-auto">
              <div className="flex items-center justify-between mb-3">
                <span className="text-sm font-medium text-foreground">
                  Your Progress
                </span>
                <span className="text-sm text-muted-foreground">
                  {completedMilestones.length} of {totalMilestones} milestones
                </span>
              </div>
              <div className="h-3 bg-muted rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-teal-500 via-blue-500 to-orange-500 transition-all duration-500 ease-out"
                  style={{ width: `${progress}%` }}
                />
              </div>
              <p className="text-sm text-muted-foreground mt-2 text-center">
                Click on milestones to mark them complete
              </p>
            </div>
          </div>
        </section>

        {/* Roadmap Timeline */}
        <section className="py-16 md:py-24">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              {roadmapStages.map((stage, stageIndex) => {
                const colors = getLevelColors(stage.level);
                const stageCompleted = stage.milestones.every((_, mIndex) =>
                  completedMilestones.includes(`${stage.level}-${mIndex}`)
                );

                return (
                  <div key={stage.level} className="relative">
                    {/* Connector Line */}
                    {stageIndex < roadmapStages.length - 1 && (
                      <div className="absolute left-6 top-24 bottom-0 w-0.5 bg-gradient-to-b from-border via-border to-transparent" />
                    )}

                    {/* Stage Header */}
                    <div className="flex items-start gap-4 mb-8">
                      <div
                        className={`flex-shrink-0 w-12 h-12 rounded-xl ${colors.bg} ${colors.border} border-2 flex items-center justify-center`}
                      >
                        {stageIndex === 0 && (
                          <BookOpen className={`h-6 w-6 ${colors.text}`} />
                        )}
                        {stageIndex === 1 && (
                          <Code className={`h-6 w-6 ${colors.text}`} />
                        )}
                        {stageIndex === 2 && (
                          <Rocket className={`h-6 w-6 ${colors.text}`} />
                        )}
                      </div>
                      <div className="flex-grow">
                        <div className="flex items-center gap-3 mb-2">
                          <h2 className="text-2xl font-bold text-foreground">
                            {stage.title}
                          </h2>
                          <Badge className={colors.badge}>{stage.duration}</Badge>
                          {stageCompleted && (
                            <Badge variant="outline" className="text-teal-600">
                              <CheckCircle2 className="h-3 w-3 mr-1" />
                              Complete
                            </Badge>
                          )}
                        </div>
                        <p className="text-muted-foreground">
                          {stage.description}
                        </p>
                      </div>
                    </div>

                    {/* Milestones */}
                    <div className="ml-6 pl-10 border-l-2 border-border space-y-4 mb-12">
                      {stage.milestones.map((milestone, mIndex) => {
                        const milestoneId = `${stage.level}-${mIndex}`;
                        const isCompleted =
                          completedMilestones.includes(milestoneId);

                        return (
                          <div
                            key={milestoneId}
                            className={`relative p-6 rounded-xl border transition-all cursor-pointer ${
                              isCompleted
                                ? `${colors.bg} ${colors.border} border-2`
                                : "bg-card border-border hover:border-primary/30"
                            }`}
                            onClick={() => toggleMilestone(milestoneId)}
                          >
                            {/* Connector Dot */}
                            <div
                              className={`absolute -left-[27px] top-8 w-4 h-4 rounded-full border-2 ${
                                isCompleted
                                  ? `${colors.bg} ${colors.border}`
                                  : "bg-background border-border"
                              }`}
                            >
                              {isCompleted && (
                                <CheckCircle2
                                  className={`h-3 w-3 ${colors.text} absolute -top-0.5 -left-0.5`}
                                />
                              )}
                            </div>

                            <div className="flex items-start justify-between gap-4">
                              <div className="flex-grow">
                                <div className="flex items-center gap-2 mb-2">
                                  {isCompleted ? (
                                    <CheckCircle2
                                      className={`h-5 w-5 ${colors.text}`}
                                    />
                                  ) : (
                                    <Circle className="h-5 w-5 text-muted-foreground" />
                                  )}
                                  <h3 className="font-semibold text-foreground">
                                    {milestone.title}
                                  </h3>
                                </div>
                                <p className="text-sm text-muted-foreground mb-4 ml-7">
                                  {milestone.description}
                                </p>

                                <div className="ml-7 space-y-3">
                                  <div>
                                    <span className="text-xs font-medium text-muted-foreground uppercase tracking-wide">
                                      Resources
                                    </span>
                                    <div className="flex flex-wrap gap-1.5 mt-1">
                                      {milestone.resources.map((resource) => (
                                        <Badge
                                          key={resource}
                                          variant="secondary"
                                          className="text-xs"
                                        >
                                          {resource}
                                        </Badge>
                                      ))}
                                    </div>
                                  </div>
                                  <div>
                                    <span className="text-xs font-medium text-muted-foreground uppercase tracking-wide">
                                      Projects
                                    </span>
                                    <div className="flex flex-wrap gap-1.5 mt-1">
                                      {milestone.projects.map((project) => (
                                        <Badge
                                          key={project}
                                          variant="outline"
                                          className="text-xs"
                                        >
                                          {project}
                                        </Badge>
                                      ))}
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>

                    {/* Stage CTA */}
                    <div className="ml-6 pl-10 mb-16">
                      <Link href={`/${stage.level}`}>
                        <Button className={`${colors.button} gap-2`}>
                          Explore {stage.title} Resources
                          <ArrowRight className="h-4 w-4" />
                        </Button>
                      </Link>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Tips Section */}
        <section className="py-16 border-t border-border bg-muted/30">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-2xl font-bold text-foreground mb-8 text-center">
                Tips for Success
              </h2>
              <div className="grid md:grid-cols-3 gap-6">
                <div className="p-6 rounded-xl bg-card border border-border">
                  <div className="w-10 h-10 rounded-lg bg-teal-100 dark:bg-teal-900/30 flex items-center justify-center mb-4">
                    <span className="text-lg font-bold text-teal-600 dark:text-teal-400">
                      1
                    </span>
                  </div>
                  <h3 className="font-semibold text-foreground mb-2">
                    Build Projects
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    Don&apos;t just watch tutorials. Build real projects that
                    solve actual problems. This is how you truly learn.
                  </p>
                </div>
                <div className="p-6 rounded-xl bg-card border border-border">
                  <div className="w-10 h-10 rounded-lg bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center mb-4">
                    <span className="text-lg font-bold text-blue-600 dark:text-blue-400">
                      2
                    </span>
                  </div>
                  <h3 className="font-semibold text-foreground mb-2">
                    Stay Consistent
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    30 minutes daily beats 5 hours once a week. Build a habit
                    and stick with it even when it&apos;s hard.
                  </p>
                </div>
                <div className="p-6 rounded-xl bg-card border border-border">
                  <div className="w-10 h-10 rounded-lg bg-orange-100 dark:bg-orange-900/30 flex items-center justify-center mb-4">
                    <span className="text-lg font-bold text-orange-600 dark:text-orange-400">
                      3
                    </span>
                  </div>
                  <h3 className="font-semibold text-foreground mb-2">
                    Join Communities
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    Connect with other learners. Share your progress, ask
                    questions, and help others when you can.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
