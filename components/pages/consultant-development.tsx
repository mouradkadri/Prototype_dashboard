"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Award, BookOpen } from "lucide-react"
import { developmentPrograms, certifications } from "@/lib/mock-data"

export default function ConsultantDevelopment() {
  return (
    <div className="p-8 space-y-6 bg-background">
      <div>
        <h2 className="text-3xl font-bold text-foreground mb-2">Consultant Development</h2>
        <p className="text-muted-foreground">Manage training programs and professional development</p>
      </div>

      <div className="space-y-6">
        {/* Training Programs */}
        <div>
          <h3 className="text-xl font-semibold text-foreground mb-4 flex items-center gap-2">
            <BookOpen size={24} className="text-primary" />
            Active Training Programs
          </h3>
          <div className="space-y-3">
            {developmentPrograms.map((program) => (
              <Card key={program.id} className="bg-card border-border">
                <CardContent className="pt-6">
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <h4 className="font-semibold text-foreground">{program.name}</h4>
                      <p className="text-sm text-muted-foreground mt-1">
                        {program.instructor} • {program.duration}
                      </p>
                    </div>
                    <div className="flex items-center gap-6">
                      <div className="text-right">
                        <p className="text-xs text-muted-foreground mb-1">Enrolled</p>
                        <p className="font-semibold text-foreground">{program.enrolled} consultants</p>
                      </div>
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-medium ${
                          program.status === "In Progress"
                            ? "bg-primary/20 text-primary"
                            : program.status === "Completed"
                              ? "bg-green-500/20 text-green-400"
                              : "bg-secondary/20 text-secondary"
                        }`}
                      >
                        {program.status}
                      </span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Certifications */}
        <div>
          <h3 className="text-xl font-semibold text-foreground mb-4 flex items-center gap-2">
            <Award size={24} className="text-secondary" />
            Professional Certifications
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {certifications.map((cert, idx) => (
              <Card key={idx} className="bg-card border-border">
                <CardContent className="pt-6">
                  <h4 className="font-semibold text-foreground">{cert.name}</h4>
                  <p className="text-2xl font-bold text-secondary mt-3">{cert.completions} certified</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
