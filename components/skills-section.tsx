"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";

const skillCategories = [
  {
    name: "Languages",
    skills: [
      { name: "Python", level: 100, color: "bg-primary" },
      { name: "JavaScript", level: 70, color: "bg-accent" },
      { name: "TypeScript", level: 90, color: "bg-secondary" },
      { name: "C#", level: 60, color: "bg-primary" },
      { name: "Java", level: 95, color: "bg-accent" },
      { name: "C", level: 100, color: "bg-secondary" },
      { name: "SQL", level: 95, color: "bg-primary" },
      { name: "PHP", level: 85, color: "bg-accent" },
      { name: "Go", level: 65, color: "bg-secondary" },
      { name: "HTML - not a language", level: 100, color: "bg-primary" },
      { name: "CSS - not a language", level: 99, color: "bg-accent" },
    ]

  },
  {
    name: "Frameworks",
    skills: [
      { name: "React", level: 85, color: "bg-primary" },
      { name: "Node.js", level: 65, color: "bg-accent" },
      { name: "Next.js", level: 20, color: "bg-secondary" },
      { name: "Flask", level: 20, color: "bg-primary" },
    ],
  },
  {
    name: "Tools & Tech",
    skills: [
      { name: "Git", level: 100, color: "bg-primary" },
      { name: "Bash", level: 100, color: "bg-accent" },
      { name: "Linux", level: 95, color: "bg-secondary" },
      { name: "MongoDB", level: 85, color: "bg-primary" },
      { name: "PostgreSQL", level: 95, color: "bg-accent" },
      { name: "Notion", level: 98, color: "bg-secondary" },
      { name: "Figma", level: 100, color: "bg-primary" },
    ],
  },
  {
    name: "Concepts",
    skills: [
      { name: "Data Structures", level: 90, color: "bg-primary" },
      { name: "Algorithms", level: 95, color: "bg-accent" },
      { name: "OOP", level: 90, color: "bg-secondary" },
      { name: "REST APIs", level: 100, color: "bg-primary" },
      { name: "System Design", level: 85, color: "bg-accent" },
      { name: "Networking", level: 90, color: "bg-secondary" },
      { name: "Databases", level: 95, color: "bg-primary" },
    ],
  },
];

export function SkillsSection() {
  const [activeCategory, setActiveCategory] = useState("Languages");

  const currentSkills =
    skillCategories.find((cat) => cat.name === activeCategory)?.skills || [];

  return (
    <section id="skills" className="py-24 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <span className="text-primary font-mono text-sm tracking-wider uppercase">
            Technical Arsenal
          </span>
          <h2 className="text-4xl md:text-5xl font-bold mt-2 text-balance">
            Skills & <span className="text-secondary">Languages</span>
          </h2>
          <p className="text-muted-foreground mt-4 max-w-2xl mx-auto">
            A snapshot of my technical toolkit, constantly evolving as I explore
            new technologies and deepen my expertise.
          </p>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {skillCategories.map((category) => (
            <button
              key={category.name}
              onClick={() => setActiveCategory(category.name)}
              className={cn(
                "px-6 py-3 rounded-full font-medium transition-all duration-300 cursor-pointer ",
                activeCategory === category.name
                  ? "bg-primary text-primary-foreground shadow-lg shadow-primary/25"
                  : "bg-card text-muted-foreground hover:bg-muted hover:text-foreground"
              )}
            >
              {category.name}
            </button>
          ))}
        </div>

        {/* Skills Grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {currentSkills.map((skill, index) => (
            <div
              key={skill.name}
              className="bg-card rounded-xl p-6 border border-border hover:border-primary/50 transition-all duration-300 group"
              style={{ animationDelay: `${index * 50}ms` }}
            >
              <div className="flex justify-between items-center mb-3">
                <span className="font-semibold text-lg group-hover:text-primary transition-colors">
                  {skill.name}
                </span>
                <span className="text-muted-foreground font-mono text-sm">
                  {skill.level}%
                </span>
              </div>
              <div className="h-3 bg-muted rounded-full overflow-hidden">
                <div
                  className={cn(
                    "h-full rounded-full transition-all duration-1000 ease-out",
                    skill.color
                  )}
                  style={{ width: `${skill.level}%` }}
                />
              </div>
              <div className="mt-2 text-xs text-muted-foreground">
                {skill.level >= 80
                  ? "Advanced"
                  : skill.level >= 60
                    ? "Intermediate"
                    : "Learning"}
              </div>
            </div>
          ))}
        </div>

        {/* Quick Stats */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-card rounded-xl p-6 text-center border border-border">
            <div className="text-3xl font-bold text-primary">8+</div>
            <div className="text-muted-foreground text-sm mt-1">
              Programming Languages
            </div>
          </div>
          <div className="bg-card rounded-xl p-6 text-center border border-border">
            <div className="text-3xl font-bold text-secondary">2+</div>
            <div className="text-muted-foreground text-sm mt-1">
              Frameworks
            </div>
          </div>
          <div className="bg-card rounded-xl p-6 text-center border border-border">
            <div className="text-3xl font-bold text-accent">6+</div>
            <div className="text-muted-foreground text-sm mt-1">
              Tools & Technologies
            </div>
          </div>
          <div className="bg-card rounded-xl p-6 text-center border border-border">
            <div className="text-3xl font-bold text-primary">3+</div>
            <div className="text-muted-foreground text-sm mt-1">
              Years Learning
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
