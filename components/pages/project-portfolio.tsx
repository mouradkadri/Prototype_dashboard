"use client"

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { AlertTriangle, CheckCircle, Users, AlertCircle, LinkIcon, FileText } from "lucide-react"
import {
  projects,
  projectTimelines,
  projectRiskAssessment,
  projectPortfolioMetrics,
  projectDependencies,
} from "@/lib/mock-data"
import { useState } from "react"

export default function ProjectPortfolio() {
  const [selectedProject, setSelectedProject] = useState<number | null>(null)

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Completed":
        return "bg-green-500/20 text-green-400 border-green-500/30"
      case "On Track":
        return "bg-primary/20 text-primary border-primary/30"
      case "In Progress":
        return "bg-secondary/20 text-secondary border-secondary/30"
      case "At Risk":
        return "bg-red-500/20 text-red-400 border-red-500/30"
      default:
        return "bg-muted"
    }
  }

  const getRiskColor = (riskLevel: string) => {
    switch (riskLevel) {
      case "Low":
        return "bg-green-500/20 text-green-400"
      case "Medium":
        return "bg-yellow-500/20 text-yellow-400"
      case "High":
        return "bg-red-500/20 text-red-400"
      case "Complete":
        return "bg-blue-500/20 text-blue-400"
      default:
        return "bg-muted"
    }
  }

  const getRiskIcon = (riskLevel: string) => {
    switch (riskLevel) {
      case "Low":
        return <CheckCircle size={16} />
      case "Medium":
        return <AlertCircle size={16} />
      case "High":
        return <AlertTriangle size={16} />
      case "Complete":
        return <CheckCircle size={16} />
      default:
        return null
    }
  }

  const getProjectDependencies = (projectId: number) => {
    const deps = projectDependencies.find((d) => d.id === projectId)
    if (!deps || deps.dependencies.length === 0) return null
    return deps.dependencies.map((depId) => projects.find((p) => p.id === depId))
  }

  const getDependentProjects = (projectId: number) => {
    return projectDependencies
      .filter((d) => d.dependencies.includes(projectId))
      .map((d) => projects.find((p) => p.id === d.id))
  }

  const analyzeDependencyImpact = (projectId: number) => {
    const dependents = getDependentProjects(projectId)
    const project = projects.find((p) => p.id === projectId)
    const timeline = projectTimelines.find((t) => t.projectId === projectId)

    if (dependents.length === 0) return null

    return {
      impactedProjects: dependents,
      totalCount: dependents.length,
      riskMessage:
        timeline && timeline.daysRemaining < 30
          ? `Critical: Project ends in ${timeline.daysRemaining} days, affecting ${dependents.length} dependent projects`
          : `Project delay will impact ${dependents.length} dependent projects`,
    }
  }

  const projectDocuments = (projectId: number) => {
    return [
      { name: "Statement of Work", type: "PDF", url: "#" },
      { name: "Contract & Terms", type: "PDF", url: "#" },
      { name: "Project Charter", type: "PDF", url: "#" },
      { name: "Resource Plan", type: "Spreadsheet", url: "#" },
    ]
  }

  return (
    <div className="p-8 space-y-8 bg-background">
      <div>
        <h2 className="text-3xl font-bold text-foreground mb-2">Project Portfolio</h2>
        <p className="text-muted-foreground">
          Manage and track all active consulting projects with risk assessment, timeline visibility, and cross-project
          dependencies
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="bg-card border-border">
          <CardContent className="pt-6">
            <p className="text-sm text-muted-foreground">Total Projects</p>
            <p className="text-3xl font-bold text-foreground mt-2">{projectPortfolioMetrics.totalProjects}</p>
            <div className="mt-4 space-y-1 text-xs text-muted-foreground">
              <p>On Track: {projectPortfolioMetrics.onTrack}</p>
              <p>At Risk: {projectPortfolioMetrics.atRisk}</p>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-card border-border">
          <CardContent className="pt-6">
            <p className="text-sm text-muted-foreground">Total Budget</p>
            <p className="text-3xl font-bold text-foreground mt-2">{projectPortfolioMetrics.totalBudget}</p>
            <p className="mt-4 text-xs text-muted-foreground">Utilized: {projectPortfolioMetrics.budgetUtilized}</p>
          </CardContent>
        </Card>

        <Card className="bg-card border-border">
          <CardContent className="pt-6">
            <p className="text-sm text-muted-foreground">Avg. Completion</p>
            <p className="text-3xl font-bold text-foreground mt-2">{projectPortfolioMetrics.averageCompletion}%</p>
            <div className="mt-3 w-full bg-input rounded-full h-1.5">
              <div
                className="bg-primary h-1.5 rounded-full"
                style={{ width: `${projectPortfolioMetrics.averageCompletion}%` }}
              ></div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-card border-border">
          <CardContent className="pt-6">
            <p className="text-sm text-muted-foreground">Team Utilization</p>
            <p className="text-3xl font-bold text-foreground mt-2">{projectPortfolioMetrics.teamUtilization}%</p>
            <div className="mt-3 w-full bg-input rounded-full h-1.5">
              <div
                className="bg-secondary h-1.5 rounded-full"
                style={{ width: `${projectPortfolioMetrics.teamUtilization}%` }}
              ></div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle className="text-foreground">Cross-Project Dependency Network</CardTitle>
          <CardDescription>How project delays will cascade through dependent projects</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {projects.map((project) => {
              const dependencies = getProjectDependencies(project.id)
              const dependents = getDependentProjects(project.id)

              return (
                <div key={project.id} className="p-4 bg-card/50 border border-border/50 rounded-lg space-y-2">
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="font-semibold text-foreground">{project.name}</p>
                      <p className="text-xs text-muted-foreground">{project.client}</p>
                    </div>
                    <span
                      className={`px-2 py-1 rounded-full text-xs font-medium border ${getStatusColor(project.status)}`}
                    >
                      {project.status}
                    </span>
                  </div>

                  {/* Dependency arrows */}
                  <div className="flex gap-4 text-xs">
                    {dependencies && dependencies.length > 0 && (
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <LinkIcon size={14} />
                        <span>Depends on:</span>
                        <div className="flex gap-2">
                          {dependencies.map((dep) => (
                            <span key={dep?.id} className="px-2 py-1 bg-input rounded text-foreground">
                              {dep?.name}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}

                    {dependents && dependents.length > 0 && (
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <LinkIcon size={14} />
                        <span>Impacts:</span>
                        <div className="flex gap-2">
                          {dependents.map((dep) => (
                            <span key={dep?.id} className="px-2 py-1 bg-input rounded text-foreground">
                              {dep?.name}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}

                    {!dependencies && !dependents && <span className="text-muted-foreground">No dependencies</span>}
                  </div>

                  {analyzeDependencyImpact(project.id) && (
                    <div className="p-2 bg-red-500/10 border border-red-500/30 rounded text-xs text-red-400">
                      {analyzeDependencyImpact(project.id)?.riskMessage}
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        </CardContent>
      </Card>

      {/* Projects List with Enhanced Details */}
      <div className="space-y-4">
        {projects.map((project) => {
          const timeline = projectTimelines.find((t) => t.projectId === project.id)
          const risk = projectRiskAssessment.find((r) => r.projectId === project.id)
          const isSelected = selectedProject === project.id

          return (
            <Card
              key={project.id}
              className={`bg-card border-border hover:border-primary/50 transition-colors cursor-pointer ${
                isSelected ? "border-primary/50 bg-card/80" : ""
              }`}
              onClick={() => setSelectedProject(isSelected ? null : project.id)}
            >
              <CardContent className="pt-6">
                <div className="space-y-4">
                  {/* Header with Status */}
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold text-foreground">{project.name}</h3>
                      <p className="text-sm text-muted-foreground mt-1">{project.client}</p>
                    </div>
                    <div className="flex gap-2">
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-medium border ${getStatusColor(project.status)}`}
                      >
                        {project.status}
                      </span>
                      {risk && (
                        <span
                          className={`px-3 py-1 rounded-full text-xs font-medium flex items-center gap-1.5 border border-transparent ${getRiskColor(risk.riskLevel)}`}
                        >
                          {getRiskIcon(risk.riskLevel)}
                          {risk.riskLevel}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Progress Bar */}
                  <div>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-sm text-muted-foreground">Progress</span>
                      <span className="text-sm font-semibold text-foreground">{project.progress}%</span>
                    </div>
                    <div className="w-full bg-input rounded-full h-2">
                      <div className="bg-primary h-2 rounded-full" style={{ width: `${project.progress}%` }}></div>
                    </div>
                  </div>

                  {/* Metrics Grid */}
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 py-4 border-t border-b border-border">
                    <div>
                      <p className="text-xs text-muted-foreground mb-1">Budget</p>
                      <p className="font-semibold text-foreground text-sm">{project.budget}</p>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground mb-1">Team Size</p>
                      <div className="flex items-center gap-1.5">
                        <Users size={14} className="text-muted-foreground" />
                        <p className="font-semibold text-foreground text-sm">{project.team}</p>
                      </div>
                    </div>
                    {timeline && (
                      <>
                        <div>
                          <p className="text-xs text-muted-foreground mb-1">Duration</p>
                          <p className="font-semibold text-foreground text-sm">
                            {timeline.daysRemaining > 0 ? `${timeline.daysRemaining}d left` : "Completed"}
                          </p>
                        </div>
                        <div>
                          <p className="text-xs text-muted-foreground mb-1">Milestones</p>
                          <p className="font-semibold text-foreground text-sm">
                            {timeline.milestonesCompleted}/{timeline.totalMilestones}
                          </p>
                        </div>
                      </>
                    )}
                  </div>

                  {/* Risk Assessment */}
                  {risk && risk.risks.length > 0 && (
                    <div className="bg-card/50 border border-border/50 rounded-lg p-3 space-y-2">
                      <p className="text-xs font-semibold text-muted-foreground flex items-center gap-1.5">
                        <AlertTriangle size={14} />
                        Identified Risks
                      </p>
                      <div className="space-y-1">
                        {risk.risks.map((r, idx) => (
                          <p key={idx} className="text-sm text-muted-foreground">
                            • {r}
                          </p>
                        ))}
                      </div>
                      <p className="text-xs text-muted-foreground pt-2 border-t border-border/50">
                        <span className="font-semibold">Mitigation:</span> {risk.mitigation}
                      </p>
                    </div>
                  )}

                  {isSelected && (
                    <div className="bg-card/50 border border-border/50 rounded-lg p-3 space-y-2">
                      <p className="text-xs font-semibold text-muted-foreground flex items-center gap-1.5">
                        <FileText size={14} />
                        Project Documents
                      </p>
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                        {projectDocuments(project.id).map((doc, idx) => (
                          <a
                            key={idx}
                            href={doc.url}
                            className="p-2 bg-input border border-border/50 rounded hover:border-primary/50 transition-colors text-center"
                          >
                            <FileText size={16} className="mx-auto mb-1 text-primary" />
                            <p className="text-xs text-foreground font-medium truncate">{doc.name}</p>
                            <p className="text-xs text-muted-foreground">{doc.type}</p>
                          </a>
                        ))}
                      </div>
                      <p className="text-xs text-muted-foreground pt-2 border-t border-border/50">
                        Click to access documents in Google Workspace or SharePoint
                      </p>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>
    </div>
  )
}
