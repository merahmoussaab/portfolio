"use client"

import { Github, Linkedin, Mail, ArrowDown } from "lucide-react"
import { Button } from "@/components/ui/button"

export function HeroSection() {
  const scrollToProjects = () => {
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })
  }
  return (
    <section className="min-h-screen flex flex-col pt-22 md:pt-0 justify-center px-6 md:px-12 lg:px-24 relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute top-20 right-10 w-72 h-72 bg-primary/20 rounded-full blur-3xl" />
      <div className="absolute bottom-20 left-10 w-96 h-96 bg-secondary/20 rounded-full blur-3xl" />
      <div className="absolute top-1/2 left-1/2 w-64 h-64 bg-accent/10 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />

      <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-8">
        {/* Left side - Text content */}
        <div className="flex-1 max-w-2xl">
          <div className="flex items-center gap-3 mb-6">
            <span className="inline-block w-3 h-3 rounded-full bg-green-500 animate-pulse" />
            <span className="text-green-300 font-mono text-sm">Available for opportunities</span>
          </div>

          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold leading-tight mb-6 text-balance">
            <span className="text-foreground">Hi, I'm </span>
            <span className="text-primary">Hammouche Mohamed</span>
          </h1>

          <p className="text-xl md:text-2xl text-muted-foreground mb-4 font-medium">
            Computer Science Student
          </p>

          <p className="text-lg text-muted-foreground max-w-2xl mb-8 leading-relaxed">
            Passionate about building innovative solutions across web development,
            cybersecurity, and systems programming, with a strong interest in creative and practical technologies.
          </p>

          <div className="flex flex-wrap gap-4 mb-12">
            <a href="mailto:mohamed.contact23@gmail.com" target="_blank">
              <Button size="lg" className="bg-primary text-primary-foreground gap-2 cursor-pointer hover:bg-primary/90 transition-colors">
                <Mail className="w-4 h-4" />
                Get in Touch
              </Button>
            </a>
            <a href="https://github.com/hammouche-mohamed" target="_blank">
              <Button size="lg" variant="outline" className="gap-2 border-border bg-transparent hover:bg-primary hover:bg-blue-100 cursor-pointer">
                <Github className="w-4 h-4" />
                GitHub
              </Button>
            </a>
            <a href="https://www.linkedin.com/in/mohamed-hammouche" target="_blank">
              <Button size="lg" variant="outline" className="gap-2 border-border bg-transparent hover:bg-primary hover:bg-blue-100 cursor-pointer">
                <Linkedin className="w-4 h-4" />
                LinkedIn
              </Button>
            </a>
          </div>

          {/* Tech stack pills */}
          <div className="flex flex-wrap gap-2">
            {["React", "Node.js", "Python", "JavaScript", "C#", "Java", "Go", "C", "PHP", "SQL", "CSS", "HTML"].map((tech) => (
              <span
                key={tech}
                className="px-4 py-2 bg-muted rounded-full text-sm font-mono text-muted-foreground border border-border hover:border-primary hover:text-primary transition-colors cursor-default"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Right side - Code terminal visual (hidden on small/medium devices) */}
        <div className="hidden xl:flex flex-shrink-0 justify-end">
          <div className="bg-card border border-border rounded-xl overflow-hidden shadow-2xl w-[420px] h-[36vh] flex flex-col justify-start">
            {/* Terminal header */}
            <div className="flex items-center gap-2 px-4 py-2 bg-muted/50 border-b border-border">
              <div className="w-3 h-3 rounded-full bg-red-500" />
              <div className="w-3 h-3 rounded-full bg-yellow-500" />
              <div className="w-3 h-3 rounded-full bg-green-500" />
              <span className="ml-2 text-xs text-muted-foreground font-mono">hammouche.dev</span>
            </div>

            {/* Terminal content */}
            <div className="p-4 font-mono text-sm space-y-2 overflow-y-auto">
              <div className="flex items-center gap-2">
                <span className="text-secondary">const</span>
                <span className="text-accent">developer</span>
                <span className="text-muted-foreground">=</span>
                <span className="text-primary">{"{"}</span>
              </div>
              <div className="pl-4 space-y-1">
                <div>
                  <span className="text-foreground">name</span>
                  <span className="text-muted-foreground">: </span>
                  <span className="text-green-400">{'"Hammouche Mohamed"'}</span>
                  <span className="text-muted-foreground">,</span>
                </div>
                <div>
                  <span className="text-foreground">role</span>
                  <span className="text-muted-foreground">: </span>
                  <span className="text-green-400">{'"CS/CyS Student"'}</span>
                  <span className="text-muted-foreground">,</span>
                </div>
                <div>
                  <span className="text-foreground">skills</span>
                  <span className="text-muted-foreground">: [</span>
                </div>
                <div className="pl-4">
                  <span className="text-green-400">{'"Web Dev"'}</span>
                  <span className="text-muted-foreground">,</span>
                </div>
                <div className="pl-4">
                  <span className="text-green-400">{'"CS/CyS"'}</span>
                  <span className="text-muted-foreground">,</span>
                </div>
                <div className="pl-4">
                  <span className="text-green-400">{'"Systems"'}</span>
                </div>
                <div>
                  <span className="text-muted-foreground">],</span>
                </div>
                <div>
                  <span className="text-foreground">status</span>
                  <span className="text-muted-foreground">: </span>
                  <span className="text-green-400">{'"Learning"'}</span>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-primary">{"}"}</span>
                <span className="text-muted-foreground">;</span>
              </div>

              {/* Blinking cursor */}
              <div className="flex items-center gap-1 mt-2">
                <span className="text-secondary">{">"}</span>
                <span className="w-2 h-5 bg-primary animate-pulse" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <button
        onClick={scrollToProjects}
        className="hidden md:flex absolute bottom-10 left-1/2 -translate-x-1/2 flex-col items-center gap-2 text-muted-foreground hover:text-primary transition-colors cursor-pointer"
      >
        <span className="text-sm font-mono uppercase tracking-wider">Scroll to explore Projects</span>
        <ArrowDown className="w-5 h-5 animate-bounce" />
      </button>
    </section>
  )
}