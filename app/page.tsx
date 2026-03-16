import Link from "next/link"
import { ArrowRight, Code2, Terminal, Sparkles, BookOpen, Users, Rocket, CheckCircle2, Star, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Minimal Landing Nav */}
      <nav className="fixed top-0 z-50 w-full border-b border-border/50 bg-background/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <Link href="/" className="flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary">
              <Code2 className="h-5 w-5 text-primary-foreground" />
            </div>
            <span className="text-lg font-bold tracking-tight">
              Coding for Dummies
            </span>
          </Link>
          <div className="flex items-center gap-3">
            <Link
              href="/home"
              className="hidden rounded-md px-3 py-2 text-sm font-medium text-foreground/70 transition-colors hover:text-primary sm:block"
            >
              Explore Resources
            </Link>
            <Button asChild size="sm">
              <Link href="/beginner">
                Start Learning
                <ArrowRight className="ml-1 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative flex min-h-screen items-center justify-center overflow-hidden pt-16">
        {/* Animated Background */}
        <div className="absolute inset-0 -z-10">
          <div className="absolute left-1/4 top-1/4 h-96 w-96 rounded-full bg-primary/8 blur-[120px]" />
          <div className="absolute bottom-1/4 right-1/4 h-72 w-72 rounded-full bg-primary/5 blur-[100px]" />
          {/* Grid pattern */}
          <div
            className="absolute inset-0 opacity-[0.03]"
            style={{
              backgroundImage: "linear-gradient(rgba(255,255,255,.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.1) 1px, transparent 1px)",
              backgroundSize: "60px 60px"
            }}
          />
        </div>

        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-4xl text-center">
            {/* Tag */}
            <Badge variant="outline" className="mb-8 border-primary/30 bg-primary/5 px-4 py-1.5 text-primary">
              <Sparkles className="mr-1.5 h-3.5 w-3.5" />
              75+ Free Resources. Zero Cost. No Signup.
            </Badge>

            {/* Main Headline */}
            <h1 className="text-balance text-5xl font-bold tracking-tight sm:text-6xl md:text-7xl lg:text-8xl">
              <span className="text-foreground">Coding for</span>
              <br />
              <span className="text-primary">Dummies</span>
            </h1>

            <p className="mx-auto mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-muted-foreground sm:text-xl">
              Stop wasting time searching for resources. We curated every free course, tutorial, and project you need to go from
              <span className="font-semibold text-foreground"> complete beginner </span>
              to
              <span className="font-semibold text-primary"> confident developer</span>.
            </p>

            {/* CTA Buttons */}
            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Button asChild size="lg" className="h-14 px-10 text-base">
                <Link href="/beginner">
                  Start From Zero
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="h-14 px-10 text-base bg-transparent border-border hover:border-primary/50 hover:bg-primary/5">
                <Link href="/home">
                  Browse All Resources
                </Link>
              </Button>
            </div>

            {/* Social proof */}
            <div className="mt-12 flex flex-col items-center gap-3">
              <div className="flex -space-x-2">
                {["AD", "BM", "ZY", "JC", "KP"].map((initials, i) => (
                  <div
                    key={initials}
                    className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-background bg-secondary text-xs font-semibold text-muted-foreground"
                  >
                    {initials}
                  </div>
                ))}
              </div>
              <div className="flex items-center gap-1.5">
                {[1,2,3,4,5].map((s) => (
                  <Star key={s} className="h-4 w-4 fill-primary text-primary" />
                ))}
              </div>
              <p className="text-sm text-muted-foreground">
                Trusted by <span className="font-semibold text-foreground">2,000+</span> learners worldwide
              </p>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2">
          <div className="flex flex-col items-center gap-2 text-muted-foreground">
            <span className="text-xs">Scroll to explore</span>
            <div className="h-8 w-5 rounded-full border border-border/50 p-1">
              <div className="h-2 w-full animate-bounce rounded-full bg-primary/50" />
            </div>
          </div>
        </div>
      </section>

      {/* The Problem Section */}
      <section className="border-t border-border py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Learning to code is <span className="text-primary">overwhelming</span>
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
              There are thousands of tutorials, courses, and YouTube videos. How do you know which ones are actually good? Which ones are free? Where do you even start?
            </p>
          </div>

          <div className="mx-auto mt-16 grid max-w-5xl gap-4 md:grid-cols-3">
            {[
              {
                problem: "Too many resources",
                desc: "Google 'learn to code' and get 2 billion results. Good luck finding the good stuff.",
                icon: Terminal,
              },
              {
                problem: "No clear path",
                desc: "Random tutorials teach random things. You end up with gaps in your knowledge.",
                icon: BookOpen,
              },
              {
                problem: "Hidden paywalls",
                desc: "Start a course only to hit 'Upgrade to Premium' halfway through. Frustrating.",
                icon: Users,
              },
            ].map((item) => (
              <div
                key={item.problem}
                className="rounded-xl border border-border bg-card p-6 transition-colors hover:border-primary/30"
              >
                <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-lg bg-primary/10">
                  <item.icon className="h-5 w-5 text-primary" />
                </div>
                <h3 className="mb-2 text-lg font-semibold">{item.problem}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* The Solution Section */}
      <section className="border-t border-border bg-card/50 py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <Badge variant="outline" className="mb-4 border-primary/30 bg-primary/5 text-primary">
              The Solution
            </Badge>
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              We did the work <span className="text-primary">for you</span>
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
              We hand-picked, verified, and organized 75+ genuinely free resources into a clear learning path. No fluff. No paywalls. Just the best stuff.
            </p>
          </div>

          <div className="mx-auto mt-16 max-w-4xl">
            <div className="grid gap-6 md:grid-cols-2">
              {[
                { stat: "75+", label: "Free resources curated", sub: "Every single one verified and tested" },
                { stat: "3", label: "Clear learning paths", sub: "Beginner, Intermediate, Advanced" },
                { stat: "20+", label: "Topics covered", sub: "HTML to System Design" },
                { stat: "1000+", label: "Hours of content", sub: "Courses, videos, and tutorials" },
              ].map((item) => (
                <div
                  key={item.label}
                  className="flex items-start gap-4 rounded-xl border border-border bg-background p-6"
                >
                  <div className="text-4xl font-bold text-primary">{item.stat}</div>
                  <div>
                    <div className="font-semibold">{item.label}</div>
                    <div className="text-sm text-muted-foreground">{item.sub}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3 Levels Section */}
      <section className="border-t border-border py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto mb-16 max-w-3xl text-center">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Pick your level. <span className="text-primary">Start learning.</span>
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Whether you have never written a line of code, or you are ready for system design -- we have you covered.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {/* Beginner */}
            <Link href="/beginner" className="group">
              <div className="h-full rounded-xl border border-border bg-card p-8 transition-all hover:border-beginner/50 hover:shadow-lg hover:shadow-beginner/5">
                <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-beginner/10">
                  <BookOpen className="h-7 w-7 text-beginner" />
                </div>
                <h3 className="mb-2 text-2xl font-bold">Beginner</h3>
                <p className="mb-6 text-muted-foreground">New to coding? Start here with HTML, CSS, JavaScript basics, and Git.</p>
                <ul className="mb-8 space-y-2">
                  {["HTML & CSS fundamentals", "JavaScript basics", "Git version control", "Build your first website"].map((item) => (
                    <li key={item} className="flex items-center gap-2 text-sm text-muted-foreground">
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-beginner" />
                      {item}
                    </li>
                  ))}
                </ul>
                <div className="flex items-center gap-1 font-semibold text-beginner">
                  Start Beginner Path
                  <ChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </div>
              </div>
            </Link>

            {/* Intermediate */}
            <Link href="/intermediate" className="group">
              <div className="h-full rounded-xl border border-border bg-card p-8 transition-all hover:border-primary/50 hover:shadow-lg hover:shadow-primary/5">
                <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10">
                  <Terminal className="h-7 w-7 text-primary" />
                </div>
                <h3 className="mb-2 text-2xl font-bold">Intermediate</h3>
                <p className="mb-6 text-muted-foreground">Ready to level up with frameworks, APIs, and full-stack development.</p>
                <ul className="mb-8 space-y-2">
                  {["React & modern frameworks", "Node.js & REST APIs", "Database fundamentals", "Build full-stack apps"].map((item) => (
                    <li key={item} className="flex items-center gap-2 text-sm text-muted-foreground">
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-primary" />
                      {item}
                    </li>
                  ))}
                </ul>
                <div className="flex items-center gap-1 font-semibold text-primary">
                  Start Intermediate Path
                  <ChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </div>
              </div>
            </Link>

            {/* Advanced */}
            <Link href="/advanced" className="group">
              <div className="h-full rounded-xl border border-border bg-card p-8 transition-all hover:border-advanced/50 hover:shadow-lg hover:shadow-advanced/5">
                <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-advanced/10">
                  <Rocket className="h-7 w-7 text-advanced" />
                </div>
                <h3 className="mb-2 text-2xl font-bold">Advanced</h3>
                <p className="mb-6 text-muted-foreground">Master system design, algorithms, DevOps, and production-grade skills.</p>
                <ul className="mb-8 space-y-2">
                  {["System design patterns", "Data structures & algorithms", "DevOps & deployment", "Build production apps"].map((item) => (
                    <li key={item} className="flex items-center gap-2 text-sm text-muted-foreground">
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-advanced" />
                      {item}
                    </li>
                  ))}
                </ul>
                <div className="flex items-center gap-1 font-semibold text-advanced">
                  Start Advanced Path
                  <ChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </div>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="border-t border-border bg-card/50 py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto mb-16 max-w-3xl text-center">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Three steps to <span className="text-primary">get started</span>
            </h2>
          </div>

          <div className="mx-auto grid max-w-4xl gap-8 md:grid-cols-3">
            {[
              { step: "01", title: "Pick Your Level", desc: "Take our quick quiz or choose beginner, intermediate, or advanced based on your experience." },
              { step: "02", title: "Follow the Path", desc: "Work through curated modules in order. Each one links you to the best free resource for that topic." },
              { step: "03", title: "Build Projects", desc: "Apply what you learn by building real projects. Graduate from Starter to Builder to Pro." },
            ].map((item) => (
              <div key={item.step} className="relative text-center">
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 text-7xl font-black text-primary/10">
                  {item.step}
                </div>
                <div className="relative pt-8">
                  <h3 className="mb-2 text-xl font-semibold">{item.title}</h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Founders Strip */}
      <section className="border-t border-border py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <p className="mb-6 text-sm font-medium uppercase tracking-widest text-muted-foreground">
              Built by students, for students
            </p>
            <div className="flex items-center justify-center gap-8">
              {[
                { name: "Albane d'Epenoux", initials: "AE" },
                { name: "Bishwo Mainali", initials: "BM" },
                { name: "Zhuoran Yuan", initials: "ZY" },
              ].map((person) => (
                <div key={person.name} className="flex flex-col items-center gap-2">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-sm font-bold text-primary">
                    {person.initials}
                  </div>
                  <span className="text-xs text-muted-foreground">{person.name}</span>
                </div>
              ))}
            </div>
            <Link href="/about" className="mt-6 inline-flex items-center gap-1 text-sm text-primary hover:underline">
              Meet our team
              <ChevronRight className="h-3 w-3" />
            </Link>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="border-t border-border bg-primary py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-primary-foreground sm:text-4xl md:text-5xl">
              Your coding journey starts now.
            </h2>
            <p className="mt-4 text-lg text-primary-foreground/80">
              No excuses. No paywalls. Just pick a level and go.
            </p>
            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Button asChild size="lg" variant="secondary" className="h-14 px-10 text-base">
                <Link href="/beginner">
                  Start From Zero
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="h-14 px-10 text-base border-primary-foreground/20 text-primary-foreground hover:bg-primary-foreground/10 bg-transparent">
                <Link href="/home">
                  Explore All Resources
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Minimal Footer */}
      <footer className="border-t border-border bg-card py-8">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 sm:flex-row sm:px-6 lg:px-8">
          <div className="flex items-center gap-2">
            <div className="flex h-7 w-7 items-center justify-center rounded-md bg-primary">
              <Code2 className="h-4 w-4 text-primary-foreground" />
            </div>
            <span className="text-sm font-semibold">Coding for Dummies</span>
          </div>
          <div className="flex items-center gap-6 text-sm text-muted-foreground">
            <Link href="/home" className="hover:text-primary transition-colors">Home</Link>
            <Link href="/roadmap" className="hover:text-primary transition-colors">Roadmap</Link>
            <Link href="/about" className="hover:text-primary transition-colors">About</Link>
          </div>
          <p className="text-xs text-muted-foreground">
            &copy; {new Date().getFullYear()} Albane, Bishwo & Zhuoran
          </p>
        </div>
      </footer>
    </div>
  )
}
