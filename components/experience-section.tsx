"use client";

import { Briefcase, Code, Users } from "lucide-react";
import { cn } from "@/lib/utils";

const experiences = [

  {
    title: "Freelance Web Developer",
    company: "Self-Employed",
    location: "Remote",
    duration: "2024 - Present",
    type: "Freelance",
    description:
      "Building custom websites and web applications for small businesses and startups. Focus on modern, responsive designs.",
    achievements: [
      "Delivered 5+ client projects",
      "Maintained 100% client satisfaction rate",
      "Built custom e-commerce solutions",
    ],
    technologies: ["PHP", "React", "MySQL"],
    icon: Code,
    color: "accent",
  },

];

export function ExperienceSection() {
  return (
    <section id="experience" className="py-24 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <span className="text-primary font-mono text-sm tracking-wider uppercase">
            Career Path
          </span>
          <h2 className="text-4xl md:text-5xl font-bold mt-2 text-balance">
            Work <span className="text-primary">Experience</span>
          </h2>
          <p className="text-muted-foreground mt-4 max-w-2xl mx-auto">
            Building real-world experience through internships, freelance work,
            and academic roles.
          </p>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Timeline Line */}
          <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-px bg-border md:-translate-x-1/2" />

          {experiences.map((exp, index) => (
            <div
              key={exp.title}
              className={cn(
                "relative flex flex-col md:flex-row gap-8 mb-12 last:mb-0",
                index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
              )}
            >
              {/* Timeline Dot */}
              <div className="absolute left-0 md:left-1/2 w-4 h-4 rounded-full bg-primary border-4 border-background md:-translate-x-1/2 z-10" />

              {/* Content Card */}
              <div
                className={cn(
                  "flex-1 ml-8 md:ml-0",
                  index % 2 === 0 ? "md:pr-12" : "md:pl-12"
                )}
              >
                <div className="bg-card rounded-2xl p-6 border border-border hover:border-primary/50 transition-all duration-300 group">
                  <div className="flex items-start gap-4 mb-4">
                    <div
                      className={cn(
                        "p-3 rounded-xl",
                        exp.color === "primary" && "bg-primary/10",
                        exp.color === "secondary" && "bg-secondary/10",
                        exp.color === "accent" && "bg-accent/10"
                      )}
                    >
                      <exp.icon
                        className={cn(
                          "w-6 h-6",
                          exp.color === "primary" && "text-primary",
                          exp.color === "secondary" && "text-secondary",
                          exp.color === "accent" && "text-accent"
                        )}
                      />
                    </div>
                    <div className="flex-1">
                      <div className="flex flex-wrap items-center gap-2 mb-1">
                        <h3 className="font-bold text-lg group-hover:text-primary transition-colors">
                          {exp.title}
                        </h3>
                        <span className="px-2 py-0.5 bg-muted rounded-full text-xs font-mono">
                          {exp.type}
                        </span>
                      </div>
                      <p className="text-secondary font-medium">{exp.company}</p>
                      <p className="text-muted-foreground text-sm">
                        {exp.location} | {exp.duration}
                      </p>
                    </div>
                  </div>

                  <p className="text-muted-foreground text-sm mb-4">
                    {exp.description}
                  </p>

                  <div className="mb-4">
                    <h4 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2">
                      Key Achievements
                    </h4>
                    <ul className="space-y-1">
                      {exp.achievements.map((achievement) => (
                        <li
                          key={achievement}
                          className="text-sm flex items-start gap-2"
                        >
                          <span className="text-primary mt-1">-</span>
                          {achievement}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {exp.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-1 bg-muted rounded-md text-xs font-mono"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Spacer for alternating layout */}
              <div className="hidden md:block flex-1" />
            </div>
          ))}
        </div>

        {/* Open to Opportunities */}
        <div className="mt-16 text-center">
          <div className="inline-flex items-center gap-2 px-6 py-3 bg-primary/10 rounded-full border border-primary/30">
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75" />
              <span className="relative inline-flex rounded-full h-3 w-3 bg-primary" />
            </span>
            <span className="text-primary font-medium">
              Open to Summer 2026 Internship Opportunities
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
