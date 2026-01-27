"use client"

import { ExternalLink, Github, Folder } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"

const projects = [
  {
    title: "Mura-website",
    description: "An all-in-one, AI-powered and gamified language learning platform designed to make mastering new languages engaging, social, and effective. It combines interactive learning tools, intelligent AI-driven feedback, and a competitive community experience to support learners at all levels.",
    tags: ["Java Script", "HTML", "CSS", "PHP", "MySQL"],
    category: "Web Dev",
    featured: true,
    github: "https://github.com/hammouche-mohamed/Mura-website",
    demo: "null",
  },
  {
    title: "Travello – Travel Booking Platform",
    description: "A modern web application that allows users to explore destinations, book hotels, trips, and activities, and plan their journeys seamlessly. It features a clean, user-friendly interface, robust search system, and responsive design for both desktop and mobile.",
    tags: ["React", "Next.js", "Node.js", "Tailwind CSS", "JavaScript", "Vercel"],
    category: "Web Dev",
    featured: true,
    github: "https://github.com/hammouche-mohamed/Travello-Travel-Booking-Platform",
    demo: "null",
  },
  {
    title: "OBLIVION – Educational Network Scanner",
    description: "A multi-threaded TCP network scanner in C with service detection, banner grabbing, and export to TXT/JSON.",
    tags: ["C", "Networking", "Cybersecurity", "Multithreading"],
    category: "Cyber Security",
    featured: true,
    github: "https://github.com/hammouche-mohamed/Oblivion-Ports-Scan",
    demo: "null",
  },

  /*other networthy projects - features : false */
  {
    title: "JUMIA Analytics Dashboard",
    description: "A full analytics web platform built to visualize and analyze JUMIA’s market performance across 11 African countries. It features real-time data integration from public sources, interactive charts, competitor comparisons, and news feeds to provide comprehensive insights into trends, traffic, and key performance indicators.",
    tags: ["React", "Vite", "FastAPI", "Chart.js", "CSS", "REST API"],
    category: "Web Dev",
    github: "https://github.com/hammouche-mohamed/jumia-alerting-system",
    demo: "null",
  },
  {
    title: "Formal Language Automaton & Grammar Tester",
    description: "A C program that lets you build an automaton using your own character set and test words based on prefix/suffix filters and user-defined grammar rules. It is useful for experimenting with basic concepts from automata theory and formal grammars.",
    tags: ["C", "Automata Theory", "Formal Grammar", "CLI", "Word Generation", "Prefix/Suffix Filters"],
    category: "Programming",
    github: "https://github.com/hammouche-mohamed/Automaton-All-in-1",
    demo: "null",
  },
  {
    title: "Process Communication & Signals in C",
    description: "A C project demonstrating inter-process communication using pipes, handling signals, and managing process handles. Useful for learning low-level OS concepts and process synchronization.",
    tags: ["C", "Pipes", "Signals", "Process Management", "Handles", "Inter-Process Communication"],
    category: "Systems",
    demo: "null",
  },
]

const getCategoryColor = (category: string) => {
  switch (category) {
    case "Cyber Security": return "bg-secondary/20 text-secondary-foreground border-secondary/30"
    case "Web Dev": return "bg-primary/20 text-primary border-primary/30"
    case "Systems": return "bg-accent/70 text-accent-foreground border-accent/100"
    case "Network": return "bg-accent/20 text-accent-foreground border-secondary/30"
    case "Programming": return "bg-secondary/20 text-secondary-foreground border-secondary/30"
    default: return "bg-muted text-muted-foreground border-border"
  }
}

export function ProjectsSection() {
  const featuredProjects = projects.filter(p => p.featured)
  const otherProjects = projects.filter(p => !p.featured)

  return (
    <section id="projects" className="py-24 px-6 md:px-12 lg:px-24 bg-card/30">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center gap-4 mb-4">
          <div className="h-px flex-1 bg-border" />
          <h2 className="text-3xl md:text-4xl font-bold text-foreground">Projects</h2>
          <div className="h-px flex-1 bg-border" />
        </div>

        <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
          A collection of projects showcasing my journey through different domains of computer science.
        </p>

        {/* Featured Projects */}
        <div className="grid lg:grid-cols-3 gap-6 mb-12">
          {featuredProjects.map((project) => (
            <div
              key={project.title}
              className="group bg-card rounded-xl border border-border p-6 flex flex-col hover:border-primary/50 transition-all duration-300 hover:-translate-y-2"
            >
              <div className="flex items-start justify-between mb-4">
                <Folder className="w-10 h-10 text-primary" />
                <div className="flex gap-2">
                  {project.github && (
                    <a href={project.github} target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors">
                      <Github className="w-5 h-5" />
                    </a>
                  )}
                  {project.demo !== "null" && project.demo !== "" && (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-muted-foreground hover:text-primary transition-colors"
                    >
                      <ExternalLink className="w-5 h-5" />
                    </a>
                  )}
                </div>
              </div>

              <Badge variant="outline" className={`w-fit mb-3 ${getCategoryColor(project.category)}`}>
                {project.category}
              </Badge>

              <h3 className="text-xl font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">
                {project.title}
              </h3>

              <p className="text-muted-foreground text-sm leading-relaxed mb-4 flex-grow">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-2 mt-auto">
                {project.tags.map((tag) => (
                  <span key={tag} className="text-xs font-mono text-muted-foreground px-2 py-1 bg-muted rounded">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Other Projects */}
        <h3 className="text-xl font-semibold text-foreground mb-6">Other Noteworthy Projects</h3>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {otherProjects.map((project) => (
            <div
              key={project.title}
              className="group bg-card/50 rounded-lg border border-border p-5 hover:border-primary/30 transition-all duration-200"
            >
              <div className="flex items-center justify-between mb-3">
                <Badge variant="outline" className={`text-xs ${getCategoryColor(project.category)}`}>
                  {project.category}
                </Badge>
                <div className="flex gap-2">
                  {project.github && (
                    <a href={project.github} target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors">
                      <Github className="w-4 h-4" />
                    </a>
                  )}
                  {project.demo !== "null" && project.demo !== "" && (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-muted-foreground hover:text-primary transition-colors"
                    >
                      <ExternalLink className="w-5 h-5" />
                    </a>
                  )}
                </div>
              </div>

              <h4 className="font-medium text-foreground mb-2 group-hover:text-primary transition-colors">
                {project.title}
              </h4>

              <p className="text-muted-foreground text-sm leading-relaxed mb-3">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-2.5">
                {project.tags.slice(0, 3).map((tag) => (
                  <span key={tag} className="text-xs font-mono text-muted-foreground px-2 py-1 bg-muted rounded">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <a href="https://github.com/hammouche-mohamed" target="_blank">
            <Button variant="outline" size="lg" className="gap-2 border-border hover:bg-primary hover:bg-blue-100 bg-transparent cursor-pointer">
              <Github className="w-4 h-4" />
              View More on GitHub
            </Button>
          </a>
        </div>
      </div>
    </section>
  )
}
