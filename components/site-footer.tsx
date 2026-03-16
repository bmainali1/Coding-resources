import Link from "next/link"
import { Code2 } from "lucide-react"

const footerLinks = {
  learn: [
    { name: "Beginner", href: "/beginner" },
    { name: "Intermediate", href: "/intermediate" },
    { name: "Advanced", href: "/advanced" },
    { name: "Roadmap", href: "/roadmap" },
  ],
  resources: [
    { name: "All Resources", href: "/home#resources" },
    { name: "YouTube Tutorials", href: "/home#resources" },
    { name: "Free Courses", href: "/home#resources" },
    { name: "Practice Sites", href: "/home#resources" },
  ],
  company: [
    { name: "About", href: "/about" },
    { name: "Contact", href: "/about#contact" },
    { name: "FAQ", href: "/home#faq" },
  ],
}

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-card">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <Link href="/" className="flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary">
                <Code2 className="h-5 w-5 text-primary-foreground" />
              </div>
              <span className="text-lg font-bold tracking-tight text-foreground">
                Coding for Dummies
              </span>
            </Link>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              All the free coding resources you need, organized by level. Stop Googling, start learning.
            </p>
          </div>

          {/* Learn */}
          <div>
            <h3 className="text-sm font-semibold text-foreground">Learn</h3>
            <ul className="mt-4 space-y-3">
              {footerLinks.learn.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground transition-colors hover:text-primary"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h3 className="text-sm font-semibold text-foreground">Resources</h3>
            <ul className="mt-4 space-y-3">
              {footerLinks.resources.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground transition-colors hover:text-primary"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="text-sm font-semibold text-foreground">Company</h3>
            <ul className="mt-4 space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground transition-colors hover:text-primary"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-border pt-8">
          <p className="text-center text-sm text-muted-foreground">
            &copy; {new Date().getFullYear()} Coding for Dummies. Created by Albane, Bishwo & Zhuoran. All resources are owned by their respective providers.
          </p>
        </div>
      </div>
    </footer>
  )
}
