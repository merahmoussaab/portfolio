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
    title: "Cybersecurity",
    description: "Gaining hands-on experience with labs and challenges to understand system and network security, vulnerabilities, and basic threat mitigation.",
    color: "text-secondary",
  },
  {
    icon: Server,
    title: "Systems Programming",
    description: "Understanding low-level computing, operating systems, and network protocols for efficient software design.",
    color: "text-accent",
  },
  {
    icon: Lightbulb,
    title: "Problem Solving",
    description: "Tackling algorithmic challenges and competitive programming to sharpen analytical thinking skills.",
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
              I'm a Computer Science student with a deep curiosity for how things work
              under the hood. My journey began with simple HTML pages and has evolved
              into exploring complex distributed systems and machine learning models <br />
              and self-driven cybersecurity projects.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Outside of coding, I contribute to open-source projects, participate in hackathons,
              and stay up-to-date with the latest tech trends. I thrive in environments that encourage
              continuous learning and problem-solving.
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
