"use client"

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import {
  TrendingUp,
  Users,
  FolderOpen,
  DollarSign,
  AlertCircle,
  CheckCircle,
  Zap,
  TrendingDown,
  Award,
} from "lucide-react"
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  ScatterChart,
  Scatter,
} from "recharts"
import {
  revenueData,
  projectHealthData,
  utilizationData,
  overviewStats,
  kpiTrendData,
  departmentPerformance,
  aiRecommendations,
  resourceMetrics,
  clientEcosystemData,
  strategicInitiatives,
  topMoversData,
  keyMilestones,
} from "@/lib/mock-data"

export default function ExecutiveOverview() {
  const stats = overviewStats.map((stat) => ({
    ...stat,
    icon:
      stat.label === "Active Projects"
        ? FolderOpen
        : stat.label === "Team Members"
          ? Users
          : stat.label === "Total Revenue"
            ? DollarSign
            : TrendingUp,
    color:
      stat.label === "Active Projects"
        ? "text-primary"
        : stat.label === "Team Members"
          ? "text-secondary"
          : stat.label === "Total Revenue"
            ? "text-accent"
            : "text-primary",
  }))

  const getCSATColor = (csat: number) => {
    if (csat >= 4.8) return "#48bb78"
    if (csat >= 4.6) return "#52a3d8"
    if (csat >= 4.4) return "#e8a046"
    return "#e84545"
  }

  const getMilestoneColor = (priority: string) => {
    switch (priority) {
      case "Critical":
        return "bg-red-500/20 text-red-400 border-red-500/30"
      case "High":
        return "bg-orange-500/20 text-orange-400 border-orange-500/30"
      case "Medium":
        return "bg-blue-500/20 text-blue-400 border-blue-500/30"
      default:
        return "bg-green-500/20 text-green-400 border-green-500/30"
    }
  }

  return (
    <div className="p-8 space-y-8 bg-background">
      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, idx) => {
          const Icon = stat.icon
          return (
            <Card key={idx} className="bg-card border-border">
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">{stat.label}</p>
                    <p className="text-2xl font-bold text-foreground mt-2">{stat.value}</p>
                  </div>
                  <Icon size={32} className={`${stat.color} opacity-80`} />
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>

      {/* Client Ecosystem Overview */}
      <Card className="bg-card border-border col-span-full">
        <CardHeader>
          <CardTitle className="text-foreground">Client Ecosystem Overview</CardTitle>
          <CardDescription>Revenue (bubble size), CSAT score (color), recent activity indicator</CardDescription>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={400}>
            <ScatterChart margin={{ top: 20, right: 20, bottom: 20, left: 20 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
              <XAxis
                type="number"
                dataKey="activityScore"
                name="Activity Score"
                stroke="rgba(255,255,255,0.5)"
                domain={[0, 100]}
              />
              <YAxis type="number" dataKey="csat" name="CSAT Score" domain={[4, 5]} stroke="rgba(255,255,255,0.5)" />
              <Tooltip
                cursor={{ strokeDasharray: "3 3" }}
                contentStyle={{ backgroundColor: "#1a1a1a", border: "1px solid #333" }}
                formatter={(value) => {
                  if (typeof value === "number") {
                    return value.toFixed(2)
                  }
                  return value
                }}
                labelFormatter={(label) => `Activity: ${label}`}
              />
              <Scatter
                name="Clients"
                data={clientEcosystemData.map((client) => ({
                  ...client,
                  bubbleRadius: 4 + (client.revenue / 325000) * 21,
                }))}
                fill="#52a3d8"
              >
                {clientEcosystemData.map((entry, index) => (
                  <Cell
                    key={`cell-${index}`}
                    fill={getCSATColor(entry.csat)}
                    opacity={entry.recentActivity ? 1 : 0.6}
                  />
                ))}
              </Scatter>
            </ScatterChart>
          </ResponsiveContainer>
          <div className="mt-6 space-y-3">
            <div className="flex items-center gap-4 text-sm">
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 rounded-full" style={{ backgroundColor: "#48bb78" }}></div>
                <span className="text-foreground">Excellent CSAT (4.8+)</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 rounded-full" style={{ backgroundColor: "#52a3d8" }}></div>
                <span className="text-foreground">Good CSAT (4.6-4.8)</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 rounded-full" style={{ backgroundColor: "#e8a046" }}></div>
                <span className="text-foreground">Average CSAT (4.4-4.6)</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 rounded-full" style={{ backgroundColor: "#e84545" }}></div>
                <span className="text-foreground">Needs Attention (Below 4.4)</span>
              </div>
            </div>
          </div>
          <div className="mt-6 grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-3">
            {clientEcosystemData.map((client) => (
              <div
                key={client.id}
                className="p-3 bg-card/50 border border-border/50 rounded-lg hover:border-primary/50 transition-colors"
              >
                <p className="font-semibold text-foreground text-sm truncate">{client.name}</p>
                <div className="space-y-1 mt-2 text-xs text-muted-foreground">
                  <div className="flex justify-between">
                    <span>Revenue:</span>
                    <span className="text-foreground font-medium">${(client.revenue / 1000).toFixed(0)}K</span>
                  </div>
                  <div className="flex justify-between">
                    <span>CSAT:</span>
                    <span className="text-foreground font-medium">{client.csat.toFixed(1)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Activity:</span>
                    <span className={client.recentActivity ? "text-green-400 font-medium" : "text-muted-foreground"}>
                      {client.recentActivity ? "Active" : "Stable"}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Strategic Initiatives Progress */}
      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle className="text-foreground">Strategic Initiatives Progress</CardTitle>
          <CardDescription>Quarterly goals status and completion tracking</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {strategicInitiatives.map((initiative) => (
              <div key={initiative.id} className="space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <p className="font-medium text-foreground">{initiative.name}</p>
                    <p className="text-xs text-muted-foreground">Est. Completion: {initiative.projectedCompletion}</p>
                  </div>
                  <span
                    className={`px-2 py-1 text-xs font-semibold rounded ${
                      initiative.status === "On Track" ? "bg-green-500/20 text-green-400" : "bg-red-500/20 text-red-400"
                    }`}
                  >
                    {initiative.status}
                  </span>
                </div>
                <div className="w-full bg-input rounded-full h-2">
                  <div className="bg-primary h-2 rounded-full" style={{ width: `${initiative.progress}%` }}></div>
                </div>
                <div className="flex justify-between text-xs text-muted-foreground">
                  <span>
                    {initiative.completedPoints} of {initiative.scope} points
                  </span>
                  <span>{initiative.progress}%</span>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Top Movers & Shakers */}
      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle className="text-foreground">Top Movers & Shakers</CardTitle>
          <CardDescription>Most significant changes in the last 7 days</CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          {topMoversData.map((mover) => (
            <div key={mover.id} className="flex gap-3 p-3 bg-card/50 border border-border/50 rounded-lg">
              <div className="flex-shrink-0 pt-0.5">
                {mover.type === "success" ? (
                  <TrendingUp size={18} className="text-green-500" />
                ) : (
                  <TrendingDown size={18} className="text-red-500" />
                )}
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-medium text-foreground text-sm">{mover.title}</p>
                <p className="text-xs text-muted-foreground mt-1">{mover.description}</p>
                <p className="text-xs text-muted-foreground mt-1">{mover.timestamp}</p>
              </div>
              <span
                className={`px-2 py-1 text-xs font-semibold rounded whitespace-nowrap h-fit ${
                  mover.impact === "Critical"
                    ? "bg-red-500/20 text-red-400"
                    : mover.impact === "High"
                      ? "bg-orange-500/20 text-orange-400"
                      : "bg-blue-500/20 text-blue-400"
                }`}
              >
                {mover.impact}
              </span>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Key Company Milestones */}
      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle className="text-foreground">Key Company Milestones (Next 30 Days)</CardTitle>
          <CardDescription>Critical upcoming deadlines and deliverables</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            {keyMilestones.map((milestone) => (
              <div
                key={milestone.id}
                className={`flex items-center gap-4 p-3 border rounded-lg border-border/50 ${getMilestoneColor(milestone.priority)}`}
              >
                <div className="flex-shrink-0">
                  <Award size={16} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-sm">{milestone.title}</p>
                  <p className="text-xs opacity-75">{milestone.date}</p>
                </div>
                <div className="flex-shrink-0 text-right">
                  <p className="font-semibold text-sm">{milestone.daysUntil}d</p>
                  <p className="text-xs opacity-75">remaining</p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle className="text-foreground">Key Performance Indicators</CardTitle>
          <CardDescription>Billable rate, client satisfaction, and on-time project delivery trends</CardDescription>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={kpiTrendData}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
              <XAxis dataKey="month" stroke="rgba(255,255,255,0.5)" />
              <YAxis stroke="rgba(255,255,255,0.5)" domain={[0, 100]} />
              <Tooltip contentStyle={{ backgroundColor: "#1a1a1a", border: "1px solid #333" }} />
              <Legend />
              <Line type="monotone" dataKey="billableRate" stroke="#52a3d8" strokeWidth={2} name="Billable Rate %" />
              <Line
                type="monotone"
                dataKey="clientSatisfaction"
                stroke="#e8a046"
                strokeWidth={2}
                name="Client Satisfaction %"
              />
              <Line
                type="monotone"
                dataKey="projectOnTime"
                stroke="#48bb78"
                strokeWidth={2}
                name="On-Time Delivery %"
              />
            </LineChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Revenue vs Forecast */}
        <Card className="bg-card border-border">
          <CardHeader>
            <CardTitle className="text-foreground">Revenue vs Forecast</CardTitle>
            <CardDescription>Last 6 months comparison</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={revenueData}>
                <defs>
                  <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#52a3d8" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#52a3d8" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="colorForecast" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#e8a046" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#e8a046" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                <XAxis dataKey="month" stroke="rgba(255,255,255,0.5)" />
                <YAxis stroke="rgba(255,255,255,0.5)" />
                <Tooltip contentStyle={{ backgroundColor: "#1a1a1a", border: "1px solid #333" }} />
                <Area type="monotone" dataKey="revenue" stroke="#52a3d8" fillOpacity={1} fill="url(#colorRevenue)" />
                <Area type="monotone" dataKey="forecast" stroke="#e8a046" fillOpacity={1} fill="url(#colorForecast)" />
                <Legend />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Project Health Snapshot */}
        <Card className="bg-card border-border">
          <CardHeader>
            <CardTitle className="text-foreground">Project Health Snapshot</CardTitle>
            <CardDescription>Current project status distribution</CardDescription>
          </CardHeader>
          <CardContent className="flex justify-center items-center">
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={projectHealthData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, value }) => `${name}: ${value}%`}
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {projectHealthData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.fill} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle className="text-foreground">Department Performance</CardTitle>
          <CardDescription>Revenue and client satisfaction by department</CardDescription>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={departmentPerformance}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
              <XAxis dataKey="department" stroke="rgba(255,255,255,0.5)" />
              <YAxis stroke="rgba(255,255,255,0.5)" />
              <Tooltip contentStyle={{ backgroundColor: "#1a1a1a", border: "1px solid #333" }} />
              <Legend />
              <Bar dataKey="revenue" fill="#52a3d8" name="Revenue ($)" radius={[8, 8, 0, 0]} />
              <Bar dataKey="projects" fill="#e8a046" name="Projects" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Consultant Utilization Leaderboard */}
      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle className="text-foreground">Consultant Utilization Leaderboard</CardTitle>
          <CardDescription>Top performers by billable hours</CardDescription>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={utilizationData}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
              <XAxis dataKey="consultant" stroke="rgba(255,255,255,0.5)" angle={-45} textAnchor="end" height={100} />
              <YAxis stroke="rgba(255,255,255,0.5)" />
              <Tooltip contentStyle={{ backgroundColor: "#1a1a1a", border: "1px solid #333" }} />
              <Bar dataKey="utilization" fill="#52a3d8" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {resourceMetrics.map((metric, idx) => (
          <Card key={idx} className="bg-card border-border">
            <CardContent className="pt-6">
              <p className="text-sm font-medium text-muted-foreground mb-4">{metric.category}</p>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-bold text-foreground">{metric.percentage.toFixed(1)}%</span>
                  <span className="text-sm text-muted-foreground">
                    {metric.used} / {metric.total}
                  </span>
                </div>
                <div className="w-full bg-muted rounded-full h-2">
                  <div className="bg-primary h-2 rounded-full" style={{ width: `${metric.percentage}%` }}></div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card className="bg-gradient-to-br from-accent/10 to-primary/10 border-accent/20">
        <CardHeader>
          <div className="flex items-center gap-2">
            <Zap size={20} className="text-accent" />
            <div>
              <CardTitle className="text-foreground">AI-Powered Recommendations</CardTitle>
              <CardDescription>Data-driven insights to optimize your consulting practice</CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-3">
          {aiRecommendations.map((rec) => (
            <div key={rec.id} className="bg-card/50 border border-border/50 rounded-lg p-4 flex gap-3">
              <div className="flex-shrink-0 pt-0.5">
                {rec.impact === "Critical" ? (
                  <AlertCircle size={20} className="text-red-500" />
                ) : rec.status === "completed" ? (
                  <CheckCircle size={20} className="text-green-500" />
                ) : (
                  <Zap size={20} className="text-accent" />
                )}
              </div>
              <div className="flex-1">
                <p className="font-medium text-foreground">{rec.title}</p>
                <p className="text-sm text-muted-foreground mt-1">{rec.description}</p>
              </div>
              <span
                className={`px-2 py-1 text-xs font-semibold rounded ${
                  rec.impact === "Critical"
                    ? "bg-red-500/20 text-red-400"
                    : rec.impact === "High"
                      ? "bg-orange-500/20 text-orange-400"
                      : "bg-blue-500/20 text-blue-400"
                }`}
              >
                {rec.impact}
              </span>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* AI Insight Center Input */}
      <Card className="bg-gradient-to-br from-primary/10 to-secondary/10 border-primary/20">
        <CardHeader>
          <CardTitle className="text-foreground">Ask AI for Insights</CardTitle>
          <CardDescription>Query your business data with natural language</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex gap-3">
            <input
              type="text"
              placeholder="Ask about revenue trends, team performance, project risks..."
              className="flex-1 px-4 py-3 bg-input border border-border rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
            />
            <button className="px-6 py-3 bg-primary text-primary-foreground font-medium rounded-lg hover:opacity-90 transition-opacity whitespace-nowrap">
              Ask AI
            </button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
