"use client"

import {
  BarChart,
  Bar,
  Line,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  ComposedChart,
} from "recharts"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ArrowUpRight, ArrowDownRight, AlertCircle } from "lucide-react"
import {
  projectCosts,
  apiUsageData,
  frameworkLicenses,
  deploymentCosts,
  costBreakdownByCategory,
  costTrendData,
  costOptimizationOpportunities,
  costMetrics,
  monthlyBudgetComparison,
} from "@/lib/mock-data"

export default function CostTracking() {
  return (
    <div className="p-8 space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-foreground">Cost Tracking & Optimization</h1>
        <p className="text-muted-foreground mt-1">
          Monitor project costs, API usage, licenses, and deployment expenses
        </p>
      </div>

      {/* Top Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="pt-6">
            <div className="space-y-2">
              <p className="text-sm font-medium text-muted-foreground">Total Annual Costs</p>
              <p className="text-2xl font-bold text-foreground">
                ${(costMetrics.totalAnnualCosts / 1000000).toFixed(2)}M
              </p>
              <p className="text-xs text-muted-foreground mt-2">Across all projects</p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="space-y-2">
              <p className="text-sm font-medium text-muted-foreground">Monthly Average</p>
              <p className="text-2xl font-bold text-foreground">
                ${(costMetrics.monthlyAverageCost / 1000).toFixed(0)}K
              </p>
              <p className="text-xs text-muted-foreground mt-2">YTD average</p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="space-y-2">
              <p className="text-sm font-medium text-muted-foreground">Budget Deviation</p>
              <div className="flex items-center gap-2">
                <p className="text-2xl font-bold text-destructive">{costMetrics.budgetDeviation}</p>
                <ArrowUpRight className="text-destructive" size={20} />
              </div>
              <p className="text-xs text-muted-foreground mt-2">Over budget this month</p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="space-y-2">
              <p className="text-sm font-medium text-muted-foreground">Cost per Project</p>
              <p className="text-2xl font-bold text-foreground">${(costMetrics.costPerProject / 1000).toFixed(0)}K</p>
              <p className="text-xs text-muted-foreground mt-2">Average project cost</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Cost Breakdown & Trend */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Cost Breakdown by Category</CardTitle>
            <CardDescription>Distribution of costs across categories</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={costBreakdownByCategory}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percentage }) => `${name}: ${percentage}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="amount"
                >
                  {costBreakdownByCategory.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip formatter={(value) => `$${(value / 1000).toFixed(0)}K`} />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Monthly Cost Trend</CardTitle>
            <CardDescription>Projected vs actual costs over time</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <ComposedChart data={costTrendData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip formatter={(value) => `$${(value / 1000).toFixed(0)}K`} />
                <Legend />
                <Line type="monotone" dataKey="projectedCosts" stroke="#52a3d8" strokeWidth={2} name="Projected" />
                <Line type="monotone" dataKey="actualCosts" stroke="#e8a046" strokeWidth={2} name="Actual" />
                <Bar dataKey="savedCosts" fill="#6366f1" name="Savings/Overages" />
              </ComposedChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Budget Variance Analysis */}
      <Card>
        <CardHeader>
          <CardTitle>Monthly Budget vs Actual Spending</CardTitle>
          <CardDescription>Budget allocation and spending analysis</CardDescription>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={monthlyBudgetComparison}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip formatter={(value) => `$${(value / 1000).toFixed(0)}K`} />
              <Legend />
              <Bar dataKey="budget" fill="#52a3d8" name="Budget Allocated" />
              <Bar dataKey="actual" fill="#e8a046" name="Actual Spending" />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Project Cost Summary */}
      <Card>
        <CardHeader>
          <CardTitle>Project Cost Summary</CardTitle>
          <CardDescription>Detailed cost breakdown per project</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {projectCosts.map((project) => (
              <div key={project.projectId} className="border border-border rounded-lg p-4">
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <h3 className="font-semibold text-foreground">{project.projectName}</h3>
                    <p className="text-sm text-muted-foreground">{project.client}</p>
                  </div>
                  <Badge
                    variant={
                      project.costStatus === "On Budget"
                        ? "default"
                        : project.costStatus === "Completed"
                          ? "secondary"
                          : "destructive"
                    }
                  >
                    {project.costStatus}
                  </Badge>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-6 gap-4 mb-3">
                  <div>
                    <p className="text-xs text-muted-foreground">API Usage</p>
                    <p className="text-sm font-semibold text-foreground">
                      ${(project.apiUsageCost / 1000).toFixed(1)}K
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Licenses</p>
                    <p className="text-sm font-semibold text-foreground">
                      ${(project.frameworkLicenses / 1000).toFixed(1)}K
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Deployment</p>
                    <p className="text-sm font-semibold text-foreground">
                      ${(project.deploymentCosts / 1000).toFixed(1)}K
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Infrastructure</p>
                    <p className="text-sm font-semibold text-foreground">
                      ${(project.infrastructureCost / 1000).toFixed(1)}K
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Labor</p>
                    <p className="text-sm font-semibold text-foreground">
                      ${(project.teamLaborCost / 1000).toFixed(1)}K
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Total</p>
                    <p className="text-sm font-semibold text-foreground">${(project.totalSpent / 1000).toFixed(1)}K</p>
                  </div>
                </div>

                <div className="w-full bg-muted rounded-full h-2">
                  <div className="bg-primary h-2 rounded-full" style={{ width: `${project.percentageSpent}%` }}></div>
                </div>
                <p className="text-xs text-muted-foreground mt-2">
                  ${(project.totalBudget / 1000).toFixed(0)}K budget • {project.percentageSpent}% spent
                </p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* API Usage Details */}
      <Card>
        <CardHeader>
          <CardTitle>API Usage Costs</CardTitle>
          <CardDescription>Monthly API service costs breakdown</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="border-b border-border">
                <tr>
                  <th className="text-left py-2 px-2 text-muted-foreground font-medium">Service</th>
                  <th className="text-right py-2 px-2 text-muted-foreground font-medium">Monthly Usage</th>
                  <th className="text-right py-2 px-2 text-muted-foreground font-medium">Unit Cost</th>
                  <th className="text-right py-2 px-2 text-muted-foreground font-medium">Total Monthly</th>
                </tr>
              </thead>
              <tbody>
                {apiUsageData.map((api, idx) => (
                  <tr key={idx} className="border-b border-border hover:bg-muted">
                    <td className="py-3 px-2 text-foreground">{api.service}</td>
                    <td className="text-right py-3 px-2 text-foreground">{api.monthlyUsage.toLocaleString()}</td>
                    <td className="text-right py-3 px-2 text-foreground">${api.unitCost.toFixed(3)}</td>
                    <td className="text-right py-3 px-2 font-semibold text-foreground">
                      ${(api.totalMonthly / 1000).toFixed(1)}K
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {/* Framework Licenses */}
      <Card>
        <CardHeader>
          <CardTitle>Framework & Software Licenses</CardTitle>
          <CardDescription>Active licenses and renewal dates</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {frameworkLicenses.map((license, idx) => (
              <div
                key={idx}
                className="flex justify-between items-center p-3 border border-border rounded-lg hover:bg-muted transition-colors"
              >
                <div>
                  <p className="font-medium text-foreground">{license.name}</p>
                  <p className="text-xs text-muted-foreground">
                    {license.type} • Renews: {license.renewalDate}
                  </p>
                </div>
                <div className="text-right">
                  <p className="font-semibold text-foreground">${license.cost.toLocaleString()}</p>
                  <Badge variant="outline" className="mt-1">
                    {license.status}
                  </Badge>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Deployment Costs */}
      <Card>
        <CardHeader>
          <CardTitle>Deployment & Infrastructure Costs</CardTitle>
          <CardDescription>Cloud hosting and deployment expenses</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {deploymentCosts.map((deployment, idx) => (
              <div key={idx} className="p-4 border border-border rounded-lg">
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <p className="font-medium text-foreground">{deployment.provider}</p>
                    <p className="text-xs text-muted-foreground">{deployment.type}</p>
                  </div>
                  <Badge variant="secondary">{deployment.status}</Badge>
                </div>
                <div className="grid grid-cols-3 gap-4 text-sm">
                  <div>
                    <p className="text-muted-foreground text-xs">Base Cost</p>
                    <p className="font-semibold text-foreground">${deployment.monthlyBaseCost.toLocaleString()}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground text-xs">Scaling Costs</p>
                    <p className="font-semibold text-foreground">${deployment.scalingCosts.toLocaleString()}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground text-xs">Total Monthly</p>
                    <p className="font-semibold text-foreground text-primary">
                      ${deployment.totalMonthly.toLocaleString()}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Cost Optimization Opportunities */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <AlertCircle size={20} className="text-accent" />
            Cost Optimization Opportunities
          </CardTitle>
          <CardDescription>AI-recommended cost-saving initiatives</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {costOptimizationOpportunities.map((opportunity) => (
              <div
                key={opportunity.id}
                className="p-4 border border-border rounded-lg bg-card hover:bg-muted/50 transition-colors"
              >
                <div className="flex justify-between items-start mb-2">
                  <div className="flex-1">
                    <h4 className="font-semibold text-foreground">{opportunity.title}</h4>
                    <p className="text-sm text-muted-foreground mt-1">{opportunity.description}</p>
                  </div>
                  <Badge variant={opportunity.priority === "High" ? "destructive" : "secondary"}>
                    {opportunity.priority}
                  </Badge>
                </div>

                <div className="grid grid-cols-3 gap-4 mt-4 pt-4 border-t border-border text-sm">
                  <div>
                    <p className="text-muted-foreground text-xs">Current Cost</p>
                    <p className="font-semibold text-foreground">${(opportunity.currentCost / 1000).toFixed(1)}K/mo</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground text-xs">Projected Savings</p>
                    <p className="font-semibold text-green-600 flex items-center gap-1">
                      <ArrowDownRight size={14} />${(opportunity.projectedSavings / 1000).toFixed(1)}K/mo
                    </p>
                  </div>
                  <div>
                    <p className="text-muted-foreground text-xs">Timeframe</p>
                    <p className="font-semibold text-foreground">{opportunity.timeframe}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
