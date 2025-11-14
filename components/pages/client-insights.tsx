"use client"

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Star, TrendingUp, Zap, TrendingDown } from "lucide-react"
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts"
import {
  clientEngagementData,
  clientLifecycleData,
  clientGrowthOpportunities,
  clientSegmentation,
  clientSatisfactionTrend,
  clientPortfolioMetrics,
} from "@/lib/mock-data"

export default function ClientInsights() {
  const getTrendIcon = (trend: string) => {
    return trend === "up" ? (
      <TrendingUp size={16} className="text-green-400" />
    ) : trend === "down" ? (
      <TrendingDown size={16} className="text-red-400" />
    ) : (
      <div className="w-1 h-4 bg-muted-foreground rounded"></div>
    )
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "Critical":
        return "bg-red-500/20 text-red-400"
      case "High":
        return "bg-orange-500/20 text-orange-400"
      case "Medium":
        return "bg-yellow-500/20 text-yellow-400"
      case "Low":
        return "bg-blue-500/20 text-blue-400"
      default:
        return "bg-muted"
    }
  }

  return (
    <div className="p-8 space-y-8 bg-background">
      <div>
        <h2 className="text-3xl font-bold text-foreground mb-2">Client Insights</h2>
        <p className="text-muted-foreground">
          Strategic client analysis with engagement metrics, segmentation, and growth opportunities
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="bg-card border-border">
          <CardContent className="pt-6">
            <p className="text-xs text-muted-foreground mb-2">Total Clients</p>
            <p className="text-3xl font-bold text-foreground">{clientPortfolioMetrics.totalClients}</p>
            <p className="text-xs text-muted-foreground mt-3">Active: {clientPortfolioMetrics.activeClients}</p>
          </CardContent>
        </Card>
        <Card className="bg-card border-border">
          <CardContent className="pt-6">
            <p className="text-xs text-muted-foreground mb-2">Avg Satisfaction</p>
            <div className="flex items-baseline gap-1 mt-2">
              <p className="text-3xl font-bold text-foreground">{clientPortfolioMetrics.averageSatisfaction}</p>
              <Star size={20} className="text-secondary fill-secondary" />
            </div>
            <p className="text-xs text-muted-foreground mt-3">/ 5.0</p>
          </CardContent>
        </Card>
        <Card className="bg-card border-border">
          <CardContent className="pt-6">
            <p className="text-xs text-muted-foreground mb-2">Avg Engagement</p>
            <p className="text-3xl font-bold text-primary">{clientPortfolioMetrics.averageEngagement.toFixed(1)}%</p>
            <p className="text-xs text-muted-foreground mt-3">Portfolio health</p>
          </CardContent>
        </Card>
        <Card className="bg-card border-border">
          <CardContent className="pt-6">
            <p className="text-xs text-muted-foreground mb-2">Retention Rate</p>
            <p className="text-3xl font-bold text-green-400">{clientPortfolioMetrics.clientRetentionRate}%</p>
            <p className="text-xs text-muted-foreground mt-3">Year-over-year</p>
          </CardContent>
        </Card>
      </div>

      {/* Client Satisfaction Trend */}
      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle className="text-foreground">Client Satisfaction Trends</CardTitle>
          <CardDescription>Satisfaction scores across top clients over 6 months</CardDescription>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={clientSatisfactionTrend}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
              <XAxis dataKey="month" stroke="rgba(255,255,255,0.5)" />
              <YAxis stroke="rgba(255,255,255,0.5)" domain={[3.5, 5]} />
              <Tooltip contentStyle={{ backgroundColor: "#1a1a1a", border: "1px solid #333" }} />
              <Legend />
              <Line type="monotone" dataKey="techCorp" stroke="#52a3d8" strokeWidth={2} name="TechCorp Inc" />
              <Line type="monotone" dataKey="globalRetail" stroke="#e8a046" strokeWidth={2} name="Global Retail Co" />
              <Line type="monotone" dataKey="manufacture" stroke="#48bb78" strokeWidth={2} name="ManufactureHub" />
              <Line type="monotone" dataKey="service" stroke="#9f7aea" strokeWidth={2} name="ServiceFirst" />
              <Line type="monotone" dataKey="insightCorp" stroke="#ed64a6" strokeWidth={2} name="InsightCorp" />
            </LineChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Client Segmentation and Lifecycle */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Client Segmentation */}
        <Card className="bg-card border-border">
          <CardHeader>
            <CardTitle className="text-foreground">Client Segmentation</CardTitle>
            <CardDescription>Revenue distribution by client segment</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {clientSegmentation.map((segment, idx) => (
                <div key={idx}>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm font-medium text-foreground">{segment.segment}</span>
                    <span className="text-sm font-semibold text-foreground">
                      ${(segment.revenue / 1000).toFixed(0)}K
                    </span>
                  </div>
                  <div className="flex gap-2 mb-1">
                    <div className="flex-1 bg-input rounded-full h-2">
                      <div
                        className="bg-primary h-2 rounded-full"
                        style={{ width: `${(segment.revenue / 610000) * 100}%` }}
                      ></div>
                    </div>
                    <span className="text-xs text-muted-foreground whitespace-nowrap">{segment.marginPercent}%</span>
                  </div>
                  <p className="text-xs text-muted-foreground">{segment.clientCount} clients</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Client Lifecycle Distribution */}
        <Card className="bg-card border-border">
          <CardHeader>
            <CardTitle className="text-foreground">Client Lifecycle</CardTitle>
            <CardDescription>Distribution across engagement stages</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={clientLifecycleData}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                <XAxis dataKey="stage" stroke="rgba(255,255,255,0.5)" />
                <YAxis stroke="rgba(255,255,255,0.5)" />
                <Tooltip contentStyle={{ backgroundColor: "#1a1a1a", border: "1px solid #333" }} />
                <Legend />
                <Bar dataKey="count" fill="#52a3d8" name="Client Count" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Client Engagement Dashboard */}
      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle className="text-foreground">Client Engagement Scorecard</CardTitle>
          <CardDescription>Engagement levels, satisfaction, and retention risk assessment</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {clientEngagementData.map((client) => (
              <div key={client.clientId} className="bg-card/50 border border-border/50 rounded-lg p-4">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <h4 className="font-semibold text-foreground">{client.clientName}</h4>
                      <div className="flex items-center gap-0.5">{getTrendIcon(client.engagementTrend)}</div>
                    </div>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-xs">
                      <div>
                        <p className="text-muted-foreground mb-1">Engagement</p>
                        <p className="font-semibold text-primary">{client.engagement}%</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground mb-1">Satisfaction</p>
                        <p className="font-semibold text-secondary">{client.satisfaction} / 5</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground mb-1">Projects</p>
                        <p className="font-semibold text-foreground">{client.activeProjects}</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground mb-1">Risk Level</p>
                        <span
                          className={`px-2 py-0.5 rounded text-xs font-semibold ${
                            client.retentionRisk === "Low"
                              ? "bg-green-500/20 text-green-400"
                              : client.retentionRisk === "Medium"
                                ? "bg-yellow-500/20 text-yellow-400"
                                : client.retentionRisk === "Very Low"
                                  ? "bg-green-500/20 text-green-400"
                                  : "bg-red-500/20 text-red-400"
                          }`}
                        >
                          {client.retentionRisk}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Growth Opportunities */}
      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle className="text-foreground flex items-center gap-2">
            <Zap size={20} className="text-accent" />
            Growth Opportunities
          </CardTitle>
          <CardDescription>Strategic expansion and upsell opportunities identified by AI analysis</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {clientGrowthOpportunities.map((opp) => (
            <div key={opp.clientId} className="border border-border/50 rounded-lg p-4 space-y-3">
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <h5 className="font-semibold text-foreground">{opp.clientName}</h5>
                    <span className={`px-2 py-1 rounded text-xs font-semibold ${getPriorityColor(opp.priority)}`}>
                      {opp.priority}
                    </span>
                  </div>
                  <p className="font-medium text-primary mb-2">{opp.opportunity}</p>
                  <p className="text-sm text-muted-foreground mb-3">{opp.description}</p>
                  <div className="space-y-2">
                    <p className="text-xs font-semibold text-foreground">Action Items:</p>
                    <ul className="space-y-1">
                      {opp.actionItems.map((item, idx) => (
                        <li key={idx} className="text-xs text-muted-foreground flex items-start gap-2">
                          <span className="text-primary mt-1">•</span>
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
                <div className="text-right flex-shrink-0">
                  <p className="text-xs text-muted-foreground mb-1">Potential Value</p>
                  <p className="font-bold text-secondary text-lg">{opp.estimatedValue}</p>
                </div>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  )
}
