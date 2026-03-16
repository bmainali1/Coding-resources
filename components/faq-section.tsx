"use client"

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

const faqs = [
  {
    question: "Are these resources really free?",
    answer: "Yes! Every resource on Coding for Dummies is free to access for learning. Some platforms offer optional paid certificates, but the actual learning content is always free. We clearly label any resources that have paid certificate options as 'Free Content / Paid Certificate' so you know exactly what to expect."
  },
  {
    question: "How are resources selected and verified?",
    answer: "We manually curate and verify each resource. We check that the content is currently accessible, free to use, and from reputable sources like official documentation, established learning platforms, and well-known educators. We prefer official sources and regularly verify that links are working."
  },
  {
    question: "Do I need any prior experience to start?",
    answer: "Not at all! Our Beginner level is designed for complete beginners with zero coding experience. We start with the fundamentals and gradually build up your skills. Just bring your curiosity and commitment to learn."
  },
  {
    question: "How long does it take to complete each level?",
    answer: "It varies based on your schedule and prior experience. Generally, Beginner takes 2-3 months, Intermediate takes 3-6 months, and Advanced takes 6+ months. These estimates assume 10-15 hours of learning per week."
  },
  {
    question: "Can I skip levels if I already know some coding?",
    answer: "Absolutely! If you're comfortable with HTML, CSS, and basic JavaScript, you might start at Intermediate. If you have experience with frameworks and backend development, jump into Advanced. Each level page lists prerequisites so you can assess where to start."
  },
  {
    question: "Are you affiliated with any of the resource providers?",
    answer: "No, we are not affiliated with any of the learning platforms or content creators listed. We're an independent curation service that organizes existing free resources. All content belongs to and is maintained by their respective providers."
  },
  {
    question: "How do I track my progress?",
    answer: "Each level page has a progress tracker with checkboxes that save to your browser's local storage. Check off modules as you complete them, and your progress will be saved automatically. Your completion percentage is displayed at the top of each level page."
  },
  {
    question: "What if a resource link is broken?",
    answer: "We regularly check our links, but if you find a broken one, please let us know through our contact form. We'll fix it as soon as possible. The web changes fast, and we appreciate your help keeping everything up to date."
  },
]

export function FAQSection() {
  return (
    <section id="faq" className="bg-secondary/30 py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Frequently Asked Questions
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Everything you need to know about Coding for Dummies
          </p>
        </div>

        <div className="mx-auto max-w-3xl">
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`}>
                <AccordionTrigger className="text-left text-foreground hover:text-primary">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  )
}
