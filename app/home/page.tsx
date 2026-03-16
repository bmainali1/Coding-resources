import Link from "next/link"
import { ArrowRight, BookOpen, Code, Rocket, CheckCircle2, Users, Trophy, Zap, MessageCircle, ChevronDown } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { ResourcesSection } from "@/components/resources-section"
import { GoalSelector } from "@/components/goal-selector"
import { FAQSection } from "@/components/faq-section"
import resourcesData from "@/lib/resources.json"

export default function HomePage() {
  const resources = resourcesData.resources

  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      
      <main>
        {/* Hero Section */}
        <section className="relative overflow-hidden bg-gradient-to-b from-primary/5 via-background to-background pb-16 pt-12 md:pb-24 md:pt-20">
          {/* Background Pattern */}
          <div className="absolute inset-0 -z-10">
            <div className="absolute left-1/4 top-0 h-72 w-72 rounded-full bg-primary/10 blur-3xl" />
            <div className="absolute right-1/4 top-1/3 h-72 w-72 rounded-full bg-accent/10 blur-3xl" />
          </div>

          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-4xl text-center">
              <Badge variant="secondary" className="mb-6">
                <Zap className="mr-1 h-3 w-3" />
                75+ Free Resources, Zero Cost
              </Badge>
              
              <h1 className="text-balance text-4xl font-bold tracking-tight text-foreground sm:text-5xl md:text-6xl lg:text-7xl">
                Coding for Dummies
                <span className="block text-primary">From Zero to Pro</span>
              </h1>
              
              <p className="mx-auto mt-6 max-w-2xl text-pretty text-lg text-muted-foreground md:text-xl">
                All the free coding resources you need in one place, organized by level. 
                Curated roadmaps, tutorials, and projects to take you from zero to pro.
              </p>

              <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
                <Button asChild size="lg" className="h-12 px-8">
                  <Link href="/roadmap">
                    Start Your Roadmap
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Link>
                </Button>
                <Button asChild variant="outline" size="lg" className="h-12 px-8 bg-transparent">
                  <Link href="#resources">Browse Free Resources</Link>
                </Button>
              </div>

              {/* Stats */}
              <div className="mt-16 grid grid-cols-2 gap-8 md:grid-cols-4">
                {[
                  { label: "Free Resources", value: "75+" },
                  { label: "Learning Paths", value: "3" },
                  { label: "Topics Covered", value: "20+" },
                  { label: "Hours of Content", value: "1000+" },
                ].map((stat) => (
                  <div key={stat.label} className="text-center">
                    <div className="text-3xl font-bold text-foreground md:text-4xl">{stat.value}</div>
                    <div className="mt-1 text-sm text-muted-foreground">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Goal Selector Section */}
        <GoalSelector />

        {/* Level Cards Section */}
        <section className="py-16 md:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto mb-12 max-w-2xl text-center">
              <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                Choose Your Level
              </h2>
              <p className="mt-4 text-lg text-muted-foreground">
                Start where you are. Each level builds on the previous, taking you from basics to advanced.
              </p>
            </div>

            <div className="grid gap-6 md:grid-cols-3">
              {/* Beginner Card */}
              <Card className="group relative overflow-hidden border-beginner/20 transition-all hover:border-beginner/50 hover:shadow-lg hover:shadow-beginner/5">
                <div className="absolute inset-x-0 top-0 h-1 bg-beginner" />
                <CardHeader>
                  <div className="mb-2 flex h-12 w-12 items-center justify-center rounded-xl bg-beginner/10">
                    <BookOpen className="h-6 w-6 text-beginner" />
                  </div>
                  <CardTitle className="text-xl">Beginner</CardTitle>
                  <CardDescription>New to coding? Start here.</CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="mb-6 space-y-2">
                    {["HTML & CSS fundamentals", "JavaScript basics", "Git version control", "Build your first website"].map((item) => (
                      <li key={item} className="flex items-center gap-2 text-sm text-muted-foreground">
                        <CheckCircle2 className="h-4 w-4 text-beginner" />
                        {item}
                      </li>
                    ))}
                  </ul>
                  <Button asChild variant="outline" className="w-full group-hover:bg-beginner group-hover:text-white group-hover:border-beginner bg-transparent">
                    <Link href="/beginner">
                      Start Beginner Path
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                </CardContent>
              </Card>

              {/* Intermediate Card */}
              <Card className="group relative overflow-hidden border-intermediate/20 transition-all hover:border-intermediate/50 hover:shadow-lg hover:shadow-intermediate/5">
                <div className="absolute inset-x-0 top-0 h-1 bg-intermediate" />
                <CardHeader>
                  <div className="mb-2 flex h-12 w-12 items-center justify-center rounded-xl bg-intermediate/10">
                    <Code className="h-6 w-6 text-intermediate" />
                  </div>
                  <CardTitle className="text-xl">Intermediate</CardTitle>
                  <CardDescription>Ready to level up your skills.</CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="mb-6 space-y-2">
                    {["React & modern frameworks", "Node.js & APIs", "Database fundamentals", "Build full-stack apps"].map((item) => (
                      <li key={item} className="flex items-center gap-2 text-sm text-muted-foreground">
                        <CheckCircle2 className="h-4 w-4 text-intermediate" />
                        {item}
                      </li>
                    ))}
                  </ul>
                  <Button asChild variant="outline" className="w-full group-hover:bg-intermediate group-hover:text-white group-hover:border-intermediate bg-transparent">
                    <Link href="/intermediate">
                      Start Intermediate Path
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                </CardContent>
              </Card>

              {/* Advanced Card */}
              <Card className="group relative overflow-hidden border-advanced/20 transition-all hover:border-advanced/50 hover:shadow-lg hover:shadow-advanced/5">
                <div className="absolute inset-x-0 top-0 h-1 bg-advanced" />
                <CardHeader>
                  <div className="mb-2 flex h-12 w-12 items-center justify-center rounded-xl bg-advanced/10">
                    <Rocket className="h-6 w-6 text-advanced" />
                  </div>
                  <CardTitle className="text-xl">Advanced</CardTitle>
                  <CardDescription>Master complex concepts.</CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="mb-6 space-y-2">
                    {["System design patterns", "Data structures & algorithms", "DevOps & deployment", "Build production apps"].map((item) => (
                      <li key={item} className="flex items-center gap-2 text-sm text-muted-foreground">
                        <CheckCircle2 className="h-4 w-4 text-advanced" />
                        {item}
                      </li>
                    ))}
                  </ul>
                  <Button asChild variant="outline" className="w-full group-hover:bg-advanced group-hover:text-white group-hover:border-advanced bg-transparent">
                    <Link href="/advanced">
                      Start Advanced Path
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Resources Section */}
        <div className="bg-card/50">
          <ResourcesSection 
            resources={resources} 
            maxItems={12}
            title="Featured Free Resources"
            description="Hand-picked, verified free resources from the best learning platforms"
          />
          <div className="pb-16 text-center">
            <Button asChild variant="outline" size="lg">
              <Link href="/beginner">
                View All Resources
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>

        {/* How It Works Section */}
        <section className="py-16 md:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto mb-12 max-w-2xl text-center">
              <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                How It Works
              </h2>
              <p className="mt-4 text-lg text-muted-foreground">
                Your journey from beginner to pro in three simple steps
              </p>
            </div>

            <div className="grid gap-8 md:grid-cols-3">
              {[
                {
                  step: "01",
                  title: "Choose Your Path",
                  description: "Select whether you're a student or adult learner, then pick your starting level based on your experience.",
                  icon: Users,
                },
                {
                  step: "02",
                  title: "Follow the Roadmap",
                  description: "Work through curated resources module by module. Track your progress and complete mini-projects.",
                  icon: BookOpen,
                },
                {
                  step: "03",
                  title: "Build Your Portfolio",
                  description: "Complete real projects at each level. Graduate from Starter to Builder to Pro with a portfolio to show for it.",
                  icon: Trophy,
                },
              ].map((item) => (
                <div key={item.step} className="relative text-center">
                  <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10">
                    <item.icon className="h-8 w-8 text-primary" />
                  </div>
                  <div className="absolute -top-2 left-1/2 -translate-x-1/2 text-6xl font-bold text-primary/10">
                    {item.step}
                  </div>
                  <h3 className="mb-2 text-xl font-semibold text-foreground">{item.title}</h3>
                  <p className="text-muted-foreground">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Roadmap Preview */}
        <section className="bg-gradient-to-b from-background via-primary/5 to-background py-16 md:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto mb-12 max-w-2xl text-center">
              <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                Your Learning Journey
              </h2>
              <p className="mt-4 text-lg text-muted-foreground">
                A clear path from complete beginner to confident developer
              </p>
            </div>

            <div className="relative mx-auto max-w-4xl">
              {/* Timeline Line */}
              <div className="absolute left-1/2 top-0 hidden h-full w-0.5 -translate-x-1/2 bg-gradient-to-b from-beginner via-intermediate to-advanced md:block" />

              {/* Milestones */}
              <div className="space-y-12">
                {[
                  {
                    level: "Beginner",
                    title: "Starter",
                    duration: "2-3 months",
                    skills: ["HTML/CSS", "JavaScript Basics", "Git", "First Website"],
                    color: "beginner",
                  },
                  {
                    level: "Intermediate",
                    title: "Builder",
                    duration: "3-6 months",
                    skills: ["React/Vue", "Node.js", "Databases", "Full-Stack Apps"],
                    color: "intermediate",
                  },
                  {
                    level: "Advanced",
                    title: "Pro",
                    duration: "6+ months",
                    skills: ["System Design", "DevOps", "Testing", "Production Apps"],
                    color: "advanced",
                  },
                ].map((milestone, index) => (
                  <div key={milestone.level} className={`flex items-center gap-8 ${index % 2 === 1 ? 'md:flex-row-reverse' : ''}`}>
                    <div className={`flex-1 ${index % 2 === 1 ? 'md:text-right' : ''}`}>
                      <Badge variant="outline" className={`mb-2 border-${milestone.color}/30 bg-${milestone.color}/10 text-${milestone.color}`}>
                        {milestone.duration}
                      </Badge>
                      <h3 className="text-xl font-semibold text-foreground">{milestone.level}</h3>
                      <p className="mb-3 text-muted-foreground">Achieve: <strong className="text-foreground">{milestone.title}</strong> status</p>
                      <div className={`flex flex-wrap gap-2 ${index % 2 === 1 ? 'md:justify-end' : ''}`}>
                        {milestone.skills.map((skill) => (
                          <Badge key={skill} variant="secondary">{skill}</Badge>
                        ))}
                      </div>
                    </div>
                    <div className={`hidden h-12 w-12 shrink-0 items-center justify-center rounded-full border-4 border-background bg-${milestone.color} md:flex`}>
                      <CheckCircle2 className="h-6 w-6 text-white" />
                    </div>
                    <div className="hidden flex-1 md:block" />
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-12 text-center">
              <Button asChild size="lg">
                <Link href="/roadmap">
                  View Full Roadmap
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>
        </section>

        {/* Testimonials Section */}
        <section className="py-16 md:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto mb-12 max-w-2xl text-center">
              <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                What Learners Say
              </h2>
              <p className="mt-4 text-lg text-muted-foreground">
                Join thousands of learners who found their path
              </p>
            </div>

            <div className="grid gap-6 md:grid-cols-3">
              {[
                {
                  name: "Alex Chen",
                  role: "College Freshman",
                  content: "Finally, a place where all the good resources are organized. No more getting lost in YouTube rabbit holes!",
                  avatar: "AC",
                },
                {
                  name: "Sarah Miller",
                  role: "Career Changer",
                  content: "As someone switching from marketing, the structured roadmap made learning to code way less overwhelming.",
                  avatar: "SM",
                },
                {
                  name: "James Wilson",
                  role: "Self-taught Developer",
                  content: "The curated resources saved me months of trial and error. Every link is actually worth clicking.",
                  avatar: "JW",
                },
              ].map((testimonial) => (
                <Card key={testimonial.name} className="bg-card">
                  <CardContent className="pt-6">
                    <div className="mb-4 flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-sm font-semibold text-primary">
                        {testimonial.avatar}
                      </div>
                      <div>
                        <div className="font-medium text-foreground">{testimonial.name}</div>
                        <div className="text-sm text-muted-foreground">{testimonial.role}</div>
                      </div>
                    </div>
                    <p className="text-muted-foreground">&ldquo;{testimonial.content}&rdquo;</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <FAQSection />

        {/* Final CTA Section */}
        <section className="bg-primary py-16 md:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <h2 className="text-3xl font-bold tracking-tight text-primary-foreground sm:text-4xl">
                Ready to Start Your Coding Journey?
              </h2>
              <p className="mt-4 text-lg text-primary-foreground/80">
                Join thousands of learners who went from complete beginners to confident developers.
              </p>
              <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
                <Button asChild size="lg" variant="secondary" className="h-12 px-8">
                  <Link href="/beginner">
                    Start as Beginner
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Link>
                </Button>
                <Button asChild size="lg" variant="outline" className="h-12 border-primary-foreground/20 px-8 text-primary-foreground hover:bg-primary-foreground/10 bg-transparent">
                  <Link href="/roadmap">View Roadmap</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  )
}
