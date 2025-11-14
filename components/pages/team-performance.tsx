"use client"

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Target, Star, ArrowUp, Lightbulb } from "lucide-react"
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts"
import {
  teamMembers,
  teamSkillsMatrix,
  performanceTrendData,
  performanceRecommendations,
  teamOverallMetrics,
} from "@/lib/mock-data"

export default function TeamPerformance() {
  const getRecommendationColor = (recommendation: string) => {
    switch (recommendation) {
      case "Promotion Ready":
        return "bg-green-500/20 text-green-400"
      case "Growth Opportunity":
        return "bg-blue-500/20 text-blue-400"
      case "Skill Development":
        return "bg-purple-500/20 text-purple-400"
      case "Mentorship Program":
        return "bg-yellow-500/20 text-yellow-400"
      case "Expert Recognition":
        return "bg-pink-500/20 text-pink-400"
      default:
        return "bg-muted"
    }
  }

  return (
    <div className="p-8 space-y-8 bg-background">
      <div>
        <h2 className="text-3xl font-bold text-foreground mb-2">Team Performance</h2>
        <p className="text-muted-foreground">
          Monitor consultant productivity with AI-powered insights and development recommendations
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
        <Card className="bg-card border-border">
          <CardContent className="pt-6">
            <p className="text-xs text-muted-foreground mb-2">Avg Billable Hours</p>
            <p className="text-2xl font-bold text-foreground">{teamOverallMetrics.averageBillableHours}</p>
            <p className="text-xs text-muted-foreground mt-2">per consultant</p>
          </CardContent>
        </Card>
        <Card className="bg-card border-border">
          <CardContent className="pt-6">
            <p className="text-xs text-muted-foreground mb-2">Avg Utilization</p>
            <p className="text-2xl font-bold text-primary">{teamOverallMetrics.averageUtilization}%</p>
            <p className="text-xs text-muted-foreground mt-2">team-wide</p>
          </CardContent>
        </Card>
        <Card className="bg-card border-border">
          <CardContent className="pt-6">
            <p className="text-xs text-muted-foreground mb-2">Avg Rating</p>
            <div className="flex items-baseline gap-1">
              <p className="text-2xl font-bold text-secondary">{teamOverallMetrics.averageRating}</p>
              <Star size={16} className="text-secondary fill-secondary" />
            </div>
            <p className="text-xs text-muted-foreground mt-2">/ 5.0</p>
          </CardContent>
        </Card>
        <Card className="bg-card border-border">
          <CardContent className="pt-6">
            <p className="text-xs text-muted-foreground mb-2">Engagement Score</p>
            <p className="text-2xl font-bold text-accent">{teamOverallMetrics.teamEngagementScore}</p>
            <p className="text-xs text-muted-foreground mt-2">/ 10.0</p>
          </CardContent>
        </Card>
        <Card className="bg-card border-border">
          <CardContent className="pt-6">
            <p className="text-xs text-muted-foreground mb-2">Retention Rate</p>
            <p className="text-2xl font-bold text-green-400">{teamOverallMetrics.retentionRate}%</p>
            <p className="text-xs text-muted-foreground mt-2">year-over-year</p>
          </CardContent>
        </Card>
      </div>

      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle className="text-foreground">Performance Trends</CardTitle>
          <CardDescription>Team member performance scores over 6 months</CardDescription>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={350}>
            <LineChart data={performanceTrendData}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
              <XAxis dataKey="month" stroke="rgba(255,255,255,0.5)" />
              <YAxis stroke="rgba(255,255,255,0.5)" domain={[70, 100]} />
              <Tooltip contentStyle={{ backgroundColor: "#1a1a1a", border: "1px solid #333" }} />
              <Legend />
              <Line type="monotone" dataKey="sarah" stroke="#52a3d8" strokeWidth={2} name="Sarah Chen" />
              <Line type="monotone" dataKey="marcus" stroke="#e8a046" strokeWidth={2} name="Marcus Johnson" />
              <Line type="monotone" dataKey="emma" stroke="#48bb78" strokeWidth={2} name="Emma Rodriguez" />
              <Line type="monotone" dataKey="david" stroke="#9f7aea" strokeWidth={2} name="David Park" />
              <Line type="monotone" dataKey="lisa" stroke="#ed64a6" strokeWidth={2} name="Lisa Anderson" />
            </LineChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Team Members with Enhanced Details */}
      <div className="space-y-4">
        {teamMembers.map((member) => {
          const skills = teamSkillsMatrix.find((s) => s.memberId === member.id)
          const recommendation = performanceRecommendations.find((r) => r.memberId === member.id)

          return (
            <Card key={member.id} className="bg-card border-border">
              <CardContent className="pt-6 space-y-4">
                {/* Member Header */}
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-4 flex-1">
                    <div className="w-12 h-12 rounded-lg bg-primary/20 flex items-center justify-center flex-shrink-0">
                      <span className="font-bold text-primary">
                        {member.name
                          .split(" ")
                          .map((n: string) => n[0])
                          .join("")}
                      </span>
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-foreground flex items-center gap-2">
                        {member.name}
                        {member.rating >= 4.7 && <Star size={16} className="text-secondary fill-secondary" />}
                      </h3>
                      <p className="text-sm text-muted-foreground">
                        {member.title} • {member.department}
                      </p>
                    </div>
                  </div>
                  {recommendation && (
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-semibold ${getRecommendationColor(recommendation.recommendation)}`}
                    >
                      {recommendation.recommendation}
                    </span>
                  )}
                </div>

                {/* Metrics Grid */}
                <div className="grid grid-cols-3 gap-4 py-4 border-t border-b border-border">
                  <div>
                    <p className="text-xs text-muted-foreground mb-2">Billable Hours</p>
                    <p className="font-semibold text-foreground text-lg">{member.billableHours}</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground mb-2">Utilization</p>
                    <div className="space-y-1">
                      <p className="font-semibold text-primary text-lg">{member.utilization}%</p>
                      <div className="w-full bg-input rounded-full h-1.5">
                        <div
                          className="bg-primary h-1.5 rounded-full"
                          style={{ width: `${member.utilization}%` }}
                        ></div>
                      </div>
                    </div>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground mb-2">Rating</p>
                    <div className="flex items-center gap-1">
                      <p className="font-semibold text-secondary text-lg">{member.rating}</p>
                      <span className="text-xs text-muted-foreground">/ 5.0</span>
                    </div>
                  </div>
                </div>

                {/* Skills Matrix */}
                {skills && skills.skills.length > 0 && (
                  <div className="bg-card/50 border border-border/50 rounded-lg p-4">
                    <p className="text-sm font-semibold text-foreground mb-3 flex items-center gap-2">
                      <Target size={16} className="text-primary" />
                      Key Skills & Proficiency
                    </p>
                    <div className="space-y-2">
                      {skills.skills.map((skill, idx) => (
                        <div key={idx}>
                          <div className="flex justify-between items-center mb-1">
                            <span className="text-sm text-muted-foreground">{skill.name}</span>
                            <span className="text-xs font-semibold text-foreground">{skill.level}%</span>
                          </div>
                          <div className="w-full bg-input rounded-full h-1.5">
                            <div className="bg-primary h-1.5 rounded-full" style={{ width: `${skill.level}%` }}></div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* AI Recommendation */}
                {recommendation && (
                  <div className="bg-gradient-to-r from-accent/10 to-primary/10 border border-accent/20 rounded-lg p-4 space-y-2">
                    <p className="text-sm font-semibold text-foreground flex items-center gap-2">
                      <Lightbulb size={16} className="text-accent" />
                      Development Recommendation
                    </p>
                    <p className="text-sm text-muted-foreground">{recommendation.description}</p>
                    <button className="mt-2 text-xs font-semibold text-accent hover:text-accent/80 transition-colors flex items-center gap-1.5">
                      <ArrowUp size={14} />
                      {recommendation.action}
                    </button>
                  </div>
                )}
              </CardContent>
            </Card>
          )
        })}
      </div>
    </div>
  )
}
