"use client"

import { Code2, Shield, Server, Lightbulb } from "lucide-react"

const interests = [
  {
    icon: Code2,
    title: "Web Development",
    description: "Building responsive, accessible, and performant web applications using modern frameworks and best practices.",
    color: "text-primary",
  },
  {
    icon: Shield,
    title: "Product Thinking",
    description: "Turning ideas into digital products with clear purpose, thoughtful execution, and a strong user focus.",
    color: "text-secondary",
  },
  {
    icon: Server,
    title: "E-commerce",
    description: "Creating attractive storefronts and smooth shopping experiences for online businesses.",
    color: "text-accent",
  },
  {
    icon: Lightbulb,
    title: "Problem Solving",
    description: "Approaching challenges with curiosity, structure, and a practical mindset.",
    color: "text-chart-4",
  },
]

export function AboutSection() {
  return (
    <section id="about" className="py-24 px-6 md:px-12 lg:px-24">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center gap-4 mb-12">
          <div className="h-px flex-1 bg-border" />
          <h2 className="text-3xl md:text-4xl font-bold text-foreground">About Me</h2>
          <div className="h-px flex-1 bg-border" />
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Description */}
          <div className="space-y-6">
            <p className="text-lg text-muted-foreground leading-relaxed">
              I'm a developer with a deep curiosity for building useful things on the web. My journey began with simple interfaces and has evolved into creating polished digital products with a strong focus on clarity, usability, and impact.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              I enjoy turning ideas into practical experiences, especially in web development and e-commerce, and I stay motivated by solving real problems with clean, thoughtful design.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Currently seeking <span className="text-primary font-medium">internship opportunities</span> where
              I can apply my skills, learn from experienced professionals, and contribute
              to impactful projects.
            </p>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 pt-6 border-t border-border">
              <div className="text-center">
                <p className="text-3xl font-bold text-primary">10+</p>
                <p className="text-sm text-muted-foreground">Projects Built</p>
              </div>
              <div className="text-center">
                <p className="text-3xl font-bold text-secondary">5+</p>
                <p className="text-sm text-muted-foreground">Tech Stacks</p>
              </div>
              <div className="text-center">
                <p className="text-3xl font-bold text-accent">3+</p>
                <p className="text-sm text-muted-foreground">Hackathons</p>
              </div>
            </div>
          </div>

          {/* Interest cards */}
          <div className="grid sm:grid-cols-2 gap-4">
            {interests.map((interest) => (
              <div
                key={interest.title}
                className="group p-6 bg-card rounded-xl border border-border hover:border-primary/50 transition-all duration-300 hover:-translate-y-1"
              >
                <interest.icon className={`w-8 h-8 ${interest.color} mb-4`} />
                <h3 className="font-semibold text-foreground mb-2">{interest.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{interest.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
