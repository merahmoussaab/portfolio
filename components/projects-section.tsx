"use client"

import { ExternalLink, Github, Folder } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"

const projects = [
  {
    title: "Candles Commerce",
    description: "An elegant e-commerce website for selling candles with a refined storefront, product browsing, and a smooth shopping experience.",
    tags: ["Next.js", "Tailwind CSS", "TypeScript", "E-commerce"],
    category: "E-commerce",
    featured: true,
    github: "https://github.com/merahmoussaab",
    demo: "https://test-ppjoe.vercel.app/",
  },
  {
    title: "Tech Store",
    description: "A modern e-commerce platform for selling tech products such as PCs, accessories, and gadgets with a clear and conversion-focused layout.",
    tags: ["React", "Next.js", "Node.js", "E-commerce", "UI/UX"],
    category: "E-commerce",
    featured: true,
    github: "https://github.com/merahmoussaab",
    demo: "https://tech-store-dz.vercel.app/",
  },
  {
    title: "Sport Outfit Store",
    description: "A dynamic e-commerce website for selling sportswear and athletic outfits, built with an energetic and modern shopping experience.",
    tags: ["React", "Tailwind CSS", "TypeScript", "E-commerce"],
    category: "E-commerce",
    featured: true,
    github: "https://github.com/merahmoussaab",
    demo: "https://all-sport-dz.vercel.app/",
  },
]

const getCategoryColor = (category: string) => {
  switch (category) {
    case "E-commerce": return "bg-primary/20 text-primary border-primary/30"
    case "Web Dev": return "bg-primary/20 text-primary border-primary/30"
    case "Systems": return "bg-accent/70 text-accent-foreground border-accent/100"
    case "Network": return "bg-accent/20 text-accent-foreground border-secondary/30"
    case "Programming": return "bg-secondary/20 text-secondary-foreground border-secondary/30"
    default: return "bg-muted text-muted-foreground border-border"
  }
}

export function ProjectsSection() {
  const featuredProjects = projects.filter(p => p.featured)

  return (
    <section id="projects" className="py-24 px-6 md:px-12 lg:px-24 bg-card/30">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center gap-4 mb-4">
          <div className="h-px flex-1 bg-border" />
          <h2 className="text-3xl md:text-4xl font-bold text-foreground">Projects</h2>
          <div className="h-px flex-1 bg-border" />
        </div>

        <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
          A selection of web and e-commerce projects focused on building useful, polished digital experiences.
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

        <div className="text-center mt-12">
          <a href="https://github.com/merahmoussaab" target="_blank">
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
