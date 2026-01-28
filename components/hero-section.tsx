"use client"

import { Github, Linkedin, Mail, ArrowDown, FileText } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useState, useEffect } from "react"

import { useRef } from "react"

export function HeroSection() {
  const scrollToProjects = () => {
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })
  }

  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let animationFrameId: number
    let particles: Particle[] = []

    // Tech stack for the nodes
    const words = [
      "React", "Next.js", "TypeScript", "Node.js", "Python", "Go", "Rust",
      "Linux", "OS", "OWASP", "AWS", "Security", "Encryption",
      "Zero Trust", "TCP/IP", "DNS", "HTTP", "REST", "API", "SQL"
    ]

    const resize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
      initParticles()
    }

    class Particle {
      x: number
      y: number
      vx: number
      vy: number
      text?: string
      color: string

      constructor(w: number, h: number, text?: string, isLeftParticle?: boolean) {
        // 80% of particles on right side, 20% scattered across left/middle
        if (isLeftParticle) {
          this.x = Math.random() * (w / 2) // Left half only
        } else {
          this.x = Math.random() * (w / 2) + (w / 2) // Right side
        }
        this.y = Math.random() * h
        this.vx = (Math.random() - 0.5) * 0.5 // Slow movement
        this.vy = (Math.random() - 0.5) * 0.5
        this.text = text
        // Randomly assign colors based on theme vars (simulated here with hex for canvas)
        const colors = ["#22c55e", "#3b82f6", "#ef4444", "#eab308", "#a855f7"] // tailwind colors
        this.color = colors[Math.floor(Math.random() * colors.length)]
      }

      update(w: number, h: number) {
        this.x += this.vx
        this.y += this.vy

        // Bounce off edges (considering the right-side constraint for x)
        // We bounce off the exact middle (w/2) and the right edge (w)
        if (this.x < w / 2 || this.x > w) this.vx *= -1
        if (this.y < 0 || this.y > h) this.vy *= -1
      }

      draw(context: CanvasRenderingContext2D) {
        context.beginPath()
        context.arc(this.x, this.y, 2, 0, Math.PI * 2)
        context.fillStyle = this.color
        context.globalAlpha = 1 // Increased from 0.5
        context.fill()

        if (this.text) {
          context.font = "bold 14px 'JetBrains Mono', monospace" // Increased size and weight
          context.fillStyle = this.text === "Security" || this.text === "Encryption" ? "#ef4444" : this.color // Highlight specific words
          context.globalAlpha = 1 // Increased from 0.8
          context.fillText(this.text, this.x + 10, this.y + 5)
        }
      }
    }

    const initParticles = () => {
      particles = []

      const isMobile = window.innerWidth < 768

      if (isMobile) {
        // Mobile: fewer particles, no text, spread across screen
        const particleCount = 15
        for (let i = 0; i < particleCount; i++) {
          particles.push(new Particle(canvas.width, canvas.height, undefined, false))
        }
        return
      }

      const particleCount = Math.min(Math.floor(window.innerWidth / 15), 60)
      const leftParticleCount = Math.floor(particleCount * 0.2) // 20% on left

      for (let i = 0; i < particleCount; i++) {
        const isLeftParticle = i < leftParticleCount
        // Left particles: first 3 get subtle words, rest are just dots
        // Right particles: get the main tech labels
        let text: string | undefined
        if (isLeftParticle) {
          text = undefined // No words on left - just bubbles, don't interrupt reader
        } else {
          const rightIndex = i - leftParticleCount
          // Skip the last 2 words to keep rightmost area clean
          text = rightIndex < words.length - 2 ? words[rightIndex] : undefined
        }
        particles.push(new Particle(canvas.width, canvas.height, text, isLeftParticle))
      }
    }

    const drawLines = () => {
      ctx.lineWidth = 0.5 // Keep thin but distinct
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x
          const dy = particles[i].y - particles[j].y
          const distance = Math.sqrt(dx * dx + dy * dy)

          if (distance < 150) {
            ctx.beginPath()
            ctx.moveTo(particles[i].x, particles[i].y)
            ctx.lineTo(particles[j].x, particles[j].y)
            // Use gradient or brighter color for lines
            ctx.strokeStyle = `rgba(148, 163, 184, ${0.4 * (1 - distance / 150)})` // Brighter slate
            ctx.stroke()
          }
        }
      }
    }

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      particles.forEach(p => {
        p.update(canvas.width, canvas.height)
        p.draw(ctx)
      })

      drawLines()
      animationFrameId = requestAnimationFrame(animate)
    }

    window.addEventListener('resize', resize)
    resize()
    animate()

    return () => {
      window.removeEventListener('resize', resize)
      cancelAnimationFrame(animationFrameId)
    }
  }, [])

  return (
    <section className="min-h-screen flex flex-col pt-22 md:pt-0 justify-center px-6 md:px-12 lg:px-24 relative overflow-hidden">
      {/* Network Animation Background */}
      <div className="absolute inset-0 z-0 bg-background">
        <canvas
          ref={canvasRef}
          className="absolute inset-0 w-full h-full opacity-90"
        />

        {/* Gradient Mask for Smooth Transition */}
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent pointer-events-none" />
        <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-background via-background/80 to-transparent pointer-events-none" />
      </div>

      <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-8">
        {/* Left side - Text content */}
        <div className="flex-1 max-w-2xl">
          <div className="flex items-center gap-3 mb-6 border border-blue-40 px-4 py-2 rounded-full w-fit">
            <span className="inline-block w-3 h-3 rounded-full bg-green-500 animate-pulse" />
            <span className="text-green-300 font-mono text-sm">
              Available for opportunities
            </span>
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
            <a href="/resume.pdf" target="_blank">
              <Button size="lg" variant="outline" className="gap-2 border-border bg-transparent hover:bg-primary hover:bg-blue-100 cursor-pointer">
                <FileText className="w-4 h-4" />
                Resume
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