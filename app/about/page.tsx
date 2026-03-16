import Link from "next/link";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Heart,
  Target,
  Users,
  BookOpen,
  Github,
  Twitter,
  Linkedin,
  Mail,
  ArrowRight,
  CheckCircle2,
  Star,
  GraduationCap,
  Code,
  Lightbulb,
} from "lucide-react";

const founders = [
  {
    name: "Albane d'Epenoux",
    role: "Co-Founder & Learning Experience Lead",
    avatar: "AE",
    bio: "A passionate educator with a background in cognitive science and UX design. Albane believes that learning to code should feel like an adventure, not a chore. She spent years studying how people learn best and applies those insights to curate resources that actually stick. When she's not organizing learning paths, you'll find her mentoring first-generation college students or exploring the latest in educational technology.",
    icon: Lightbulb,
    focus: "Learning Design",
  },
  {
    name: "Bishwo Mainali",
    role: "Co-Founder & Technical Lead",
    avatar: "BM",
    bio: "A self-taught developer who went from knowing zero code to working at top tech companies. Bishwo knows firsthand how overwhelming it can be to find quality resources when you're starting out. He channels that experience into vetting every tutorial and course on the platform, ensuring each one meets the bar he wishes existed when he was learning. His mission: make the path to becoming a developer as clear as possible.",
    icon: Code,
    focus: "Technical Curation",
  },
  {
    name: "Zhuoran Yuan",
    role: "Co-Founder & Community Lead",
    avatar: "ZY",
    bio: "A computer science graduate who pivoted from academic research to democratizing tech education. Zhuoran noticed that the best resources were often buried under paywalls or scattered across the internet, accessible only to those who knew where to look. She's dedicated to building bridges between learners worldwide and the resources they need to succeed. Her focus is on making coding education truly global and inclusive.",
    icon: GraduationCap,
    focus: "Community & Access",
  },
];

const values = [
  {
    icon: Heart,
    title: "100% Free Forever",
    description:
      "Every resource we recommend is completely free. No paywalls, no premium tiers, no hidden costs. Quality education should be accessible to everyone, everywhere.",
  },
  {
    icon: Target,
    title: "Curated, Not Aggregated",
    description:
      "We don't just list every resource we find. Each one is carefully vetted for quality, accuracy, and teaching effectiveness. Quality over quantity, always.",
  },
  {
    icon: Users,
    title: "Community Driven",
    description:
      "Built by developers, for developers. Our recommendations come from real experience and community feedback, not sponsorships or affiliate deals.",
  },
  {
    icon: BookOpen,
    title: "Structured Learning",
    description:
      "Stop wondering what to learn next. We organize resources into clear learning paths so you always know your next step on the journey.",
  },
];

const stats = [
  { number: "70+", label: "Curated Resources" },
  { number: "100%", label: "Free to Access" },
  { number: "3", label: "Skill Levels" },
  { number: "0", label: "Ads or Sponsors" },
];

const criteria = [
  "Free or has substantial free content",
  "Actively maintained and updated",
  "Positive community feedback",
  "Clear, beginner-friendly explanations",
  "Practical, project-based approach",
  "Accessible without account requirements when possible",
];

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />

      <main>
        {/* Hero Section */}
        <section className="relative overflow-hidden border-b border-border bg-gradient-to-br from-primary/5 via-background to-accent/5">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-primary/10 via-transparent to-transparent" />
          <div className="container relative mx-auto px-4 py-16 md:py-24">
            <div className="max-w-3xl mx-auto text-center">
              <Badge className="mb-4" variant="outline">
                <Star className="h-3 w-3 mr-1" />
                About Us
              </Badge>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-foreground mb-6 text-balance">
                Learning to Code Should Be Free
              </h1>
              <p className="text-xl text-muted-foreground">
                We started Coding for Dummies because we believe the best coding resources
                shouldn&apos;t be hidden behind paywalls or buried in endless
                Google searches.
              </p>
            </div>
          </div>
        </section>

        {/* Stats */}
        <section className="border-b border-border bg-card/50">
          <div className="container mx-auto px-4 py-12">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {stats.map((stat) => (
                <div key={stat.label} className="text-center">
                  <div className="text-3xl md:text-4xl font-bold text-primary mb-1">
                    {stat.number}
                  </div>
                  <div className="text-sm text-muted-foreground">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Founders Section */}
        <section className="py-16 md:py-24">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <Badge className="mb-4" variant="outline">
                <Users className="h-3 w-3 mr-1" />
                Meet the Team
              </Badge>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                The People Behind the Platform
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Three friends who believe everyone deserves access to quality coding education, 
                regardless of their background or budget.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
              {founders.map((founder) => (
                <div
                  key={founder.name}
                  className="group relative bg-card rounded-2xl border border-border p-8 transition-all hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5"
                >
                  {/* Avatar & Badge */}
                  <div className="flex items-start justify-between mb-6">
                    <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-primary/20 to-accent/20 text-xl font-bold text-primary">
                      {founder.avatar}
                    </div>
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10">
                      <founder.icon className="h-5 w-5 text-primary" />
                    </div>
                  </div>

                  {/* Name & Role */}
                  <h3 className="text-xl font-bold text-foreground mb-1">
                    {founder.name}
                  </h3>
                  <p className="text-sm text-primary font-medium mb-1">
                    {founder.role}
                  </p>
                  <Badge variant="secondary" className="mb-4 text-xs">
                    {founder.focus}
                  </Badge>

                  {/* Bio */}
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {founder.bio}
                  </p>

                  {/* Social Links */}
                  <div className="mt-6 pt-6 border-t border-border flex items-center gap-3">
                    <a
                      href="#"
                      className="flex h-8 w-8 items-center justify-center rounded-lg bg-secondary text-muted-foreground transition-colors hover:bg-primary hover:text-primary-foreground"
                    >
                      <Linkedin className="h-4 w-4" />
                    </a>
                    <a
                      href="#"
                      className="flex h-8 w-8 items-center justify-center rounded-lg bg-secondary text-muted-foreground transition-colors hover:bg-primary hover:text-primary-foreground"
                    >
                      <Twitter className="h-4 w-4" />
                    </a>
                    <a
                      href="#"
                      className="flex h-8 w-8 items-center justify-center rounded-lg bg-secondary text-muted-foreground transition-colors hover:bg-primary hover:text-primary-foreground"
                    >
                      <Github className="h-4 w-4" />
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Mission */}
        <section className="py-16 md:py-24 border-t border-border bg-muted/30">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto">
              <h2 className="text-3xl font-bold text-foreground mb-6 text-center">
                Our Mission
              </h2>
              <div className="prose prose-lg dark:prose-invert mx-auto">
                <p className="text-muted-foreground text-lg leading-relaxed mb-6">
                  When you&apos;re learning to code, the hardest part isn&apos;t
                  the code itself - it&apos;s figuring out where to start and
                  what to learn next. There are thousands of tutorials,
                  courses, and resources out there, but finding the good ones
                  takes almost as much time as learning itself.
                </p>
                <p className="text-muted-foreground text-lg leading-relaxed mb-6">
                  Coding for Dummies solves this problem by curating the best free
                  resources and organizing them into clear learning paths.
                  Whether you&apos;re writing your first line of code or
                  preparing for a senior engineering interview, we help you
                  find exactly what you need.
                </p>
                <p className="text-muted-foreground text-lg leading-relaxed">
                  No ads. No affiliate links. No premium tiers. Just honest
                  recommendations from developers who&apos;ve used these
                  resources themselves.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Values */}
        <section className="py-16 border-t border-border">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-foreground mb-4">
                What We Believe
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                These principles guide every decision we make about what to
                include on Coding for Dummies.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
              {values.map((value) => (
                <div
                  key={value.title}
                  className="p-6 rounded-xl bg-card border border-border"
                >
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                    <value.icon className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold text-foreground mb-2">
                    {value.title}
                  </h3>
                  <p className="text-muted-foreground">{value.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Selection Criteria */}
        <section className="py-16 border-t border-border bg-muted/30">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto">
              <div className="text-center mb-12">
                <h2 className="text-3xl font-bold text-foreground mb-4">
                  How We Choose Resources
                </h2>
                <p className="text-muted-foreground">
                  Not everything makes the cut. Here&apos;s what we look for:
                </p>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                {criteria.map((criterion) => (
                  <div
                    key={criterion}
                    className="flex items-start gap-3 p-4 rounded-lg bg-card border border-border"
                  >
                    <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                    <span className="text-foreground">{criterion}</span>
                  </div>
                ))}
              </div>

              <p className="text-center text-muted-foreground mt-8">
                Know a great resource that should be included?{" "}
                <a
                  href="mailto:hello@codingfordummies.dev"
                  className="text-primary hover:underline"
                >
                  Send us a suggestion
                </a>
              </p>
            </div>
          </div>
        </section>

        {/* Connect */}
        <section className="py-16 border-t border-border">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center">
              <h2 className="text-3xl font-bold text-foreground mb-4">
                Connect With Us
              </h2>
              <p className="text-muted-foreground mb-8">
                Have feedback, suggestions, or just want to say hi? We&apos;d
                love to hear from you.
              </p>

              <div className="flex flex-wrap justify-center gap-4">
                <a
                  href="https://github.com"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Button variant="outline" className="gap-2 bg-transparent">
                    <Github className="h-4 w-4" />
                    GitHub
                  </Button>
                </a>
                <a
                  href="https://twitter.com"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Button variant="outline" className="gap-2 bg-transparent">
                    <Twitter className="h-4 w-4" />
                    Twitter
                  </Button>
                </a>
                <a href="mailto:hello@codingfordummies.dev">
                  <Button variant="outline" className="gap-2 bg-transparent">
                    <Mail className="h-4 w-4" />
                    Email
                  </Button>
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-16 border-t border-border bg-primary">
          <div className="container mx-auto px-4">
            <div className="max-w-2xl mx-auto text-center">
              <h2 className="text-3xl font-bold text-primary-foreground mb-4">
                Ready to Start Learning?
              </h2>
              <p className="text-primary-foreground/80 mb-8">
                Jump into our curated resources and start your coding journey
                today. No sign-up required.
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <Link href="/beginner">
                  <Button size="lg" variant="secondary" className="gap-2">
                    Start as Beginner
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </Link>
                <Link href="/roadmap">
                  <Button size="lg" variant="outline" className="bg-transparent border-primary-foreground/20 text-primary-foreground hover:bg-primary-foreground/10">
                    View Full Roadmap
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
