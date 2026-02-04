import { GraduationCap, Award, Code, Calendar } from "lucide-react";

const education = {
  degree: "Bachelor of Science in Computer Science",
  university: "ESST - Ecole Supérieure des Sciences et de la Technologie",
  location: "Algiers, Algeria",
  duration: "2023 - 2026 (Expected)",
  /*gpa: "11/20",*/
  relevantCourses: [
    "Data Structures & Algorithms",
    "Machine Structure",
    "OOP",
    "Web Development",
    "Database Management",
    "Computer Networks",
    "Software Engineering",
    "Operating Systems",
    "Language Theory",
    "Graphs Theory",
    "Information Systems",
    "Mathematics",
  ],


};


const achievements = [
  /*{
    title: "Bachelor's Degree in Computer Science",
    description: "GPA: 11.5/20",
    year: "2026",
    icon: Award,
  },*/

  {
    title: "Web Developer",
    description: "Coded the official website of Devshroom Club",
    year: "2024",
    icon: Code,
  },
  {
    title: "Hackathon Top 2",
    description: "2nd place at Devshroom Hackathon",
    year: "2025",
    icon: Award,
  },

];

const certifications = [
  {
    name: "Cyber Security Basics",
    issuer: "Coursera",
    date: "2025",
  },
  {
    name: "Full Stack Web Development",
    issuer: "Devshroom & Open Minds Clubs + Coursera",
    date: "2025",
  },
  {
    name: "Introduction to UI/UX Design",
    issuer: "Coursera",
    date: "2023",
  },

];

export function EducationSection() {
  return (
    <section id="education" className="py-24 px-4 bg-card/50">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <span className="text-primary font-mono text-sm tracking-wider uppercase">
            Academic Journey
          </span>
          <h2 className="text-4xl md:text-5xl font-bold mt-2 text-balance">
            Education & <span className="text-accent">Achievements</span>
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Main Education Card */}
          <div className="bg-card rounded-2xl p-8 border border-border hover:border-primary/50 transition-all duration-300">
            <div className="flex items-start gap-4 mb-6">
              <div className="p-3 bg-primary/10 rounded-xl">
                <GraduationCap className="w-8 h-8 text-primary" />
              </div>
              <div>
                <h3 className="text-xl font-bold">{education.degree}</h3>
                <p className="text-secondary font-medium">
                  {education.university}
                </p>
                <p className="text-muted-foreground text-sm">
                  {education.location}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-4 mb-6">
              <div className="flex items-center gap-2 text-sm">
                <Calendar className="w-4 h-4 text-muted-foreground" />
                <span>{education.duration}</span>
              </div>
              {/* <div className="flex items-center gap-2 text-sm">
                <Award className="w-4 h-4 text-accent" />
                <span className="text-accent font-semibold">
                  GPA: {education.gpa}
                </span>
              </div>*/}
            </div>

            <div>
              <h4 className="font-semibold mb-3 text-muted-foreground text-sm uppercase tracking-wider">
                Relevant Coursework
              </h4>
              <div className="flex flex-wrap gap-2">
                {education.relevantCourses.map((course) => (
                  <span
                    key={course}
                    className="px-3 py-1 bg-muted rounded-full text-sm text-foreground"
                  >
                    {course}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Achievements */}
          <div className="space-y-4">
            <h3 className="text-xl font-bold mb-4">Achievements</h3>
            {achievements.map((achievement) => (
              <div
                key={achievement.title}
                className="bg-card rounded-xl p-5 border border-border hover:border-accent/50 transition-all duration-300 flex items-start gap-4"
              >
                <div className="p-2 bg-accent/10 rounded-lg">
                  <achievement.icon className="w-5 h-5 text-accent" />
                </div>
                <div className="flex-1">
                  <div className="flex justify-between items-start">
                    <h4 className="font-semibold">{achievement.title}</h4>
                    <span className="text-xs text-muted-foreground font-mono">
                      {achievement.year}
                    </span>
                  </div>
                  <p className="text-muted-foreground text-sm mt-1">
                    {achievement.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Certifications */}
        <div className="mt-12">
          <h3 className="text-xl font-bold mb-6 text-center">Certifications</h3>
          <div className="grid md:grid-cols-3 gap-4">
            {certifications.map((cert) => (
              <div
                key={cert.name}
                className="bg-card rounded-xl p-5 border border-border hover:border-secondary/50 transition-all duration-300 text-center"
              >
                <div className="w-12 h-12 bg-secondary/10 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Award className="w-6 h-6 text-secondary" />
                </div>
                <h4 className="font-semibold text-sm">{cert.name}</h4>
                <p className="text-muted-foreground text-xs mt-1">
                  {cert.issuer}
                </p>
                <p className="text-primary text-xs font-mono mt-2">
                  {cert.date}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
