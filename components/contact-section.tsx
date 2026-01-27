"use client"

import { Mail, Github, Linkedin, Twitter, MapPin, Send } from "lucide-react"
import { Button } from "@/components/ui/button"

const socialLinks = [
  { icon: Github, label: "GitHub", href: "https://github.com/hammouche-mohamed", username: "@hammouche-mohamed" },
  { icon: Linkedin, label: "LinkedIn", href: "https://www.linkedin.com/in/mohamed-hammouche", username: "in/mohamed-hammouche" },
]

export function ContactSection() {
  return (
    <section id="contact" className="py-24 px-6 md:px-12 lg:px-24 bg-card/30">
      <div className="max-w-4xl mx-auto text-center">
        <div className="flex items-center gap-4 mb-4">
          <div className="h-px flex-1 bg-border" />
          <h2 className="text-3xl md:text-4xl font-bold text-foreground">Get In Touch</h2>
          <div className="h-px flex-1 bg-border" />
        </div>

        <p className="text-muted-foreground mb-8 max-w-xl mx-auto">
          I'm currently looking for new opportunities. Whether you have a question,
          a project idea, or just want to say hi, my inbox is always open!
        </p>

        <div className="flex items-center justify-center gap-2 text-muted-foreground mb-8">
          <MapPin className="w-4 h-4" />
          <span>Algiers, Algeria</span>
        </div>

        {/* Email CTA */}
        <div className="mb-12">
          <a href="mailto:mohamed.contact23@gmail.com" target="_blank" rel="noopener noreferrer">
            <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 gap-2 text-lg px-8 py-6 cursor-pointer">
              <Mail className="w-5 h-5" />
              mohamed.contact23@gmail.com
            </Button>
          </a>
        </div>

        {/* Social links */}
        <div className="flex justify-center gap-6">
          {socialLinks.map((social) => (
            <a
              key={social.label}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col items-center gap-2 p-4 rounded-xl hover:bg-muted transition-colors"
            >
              <social.icon className="w-6 h-6 text-muted-foreground group-hover:text-primary transition-colors" />
              <span className="text-sm text-muted-foreground group-hover:text-foreground transition-colors">
                {social.username}
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
