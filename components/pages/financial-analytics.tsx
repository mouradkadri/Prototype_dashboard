"use client"

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts"
import {
  profitabilityData,
  clientRevenueData,
  financialSummary,
  expenseCategoryData,
  marginAnalysisData,
  billableRateAnalysis,
  financialForecast,
  financialMetrics,
  clientValueMetrics,
  marginOptimizationInsights,
  scenarioPlans,
  runwayMetrics,
} from "@/lib/mock-data"
import { TrendingUp, Brain, Zap } from "lucide-react"
import { useState } from "react"

export default function FinancialAnalytics() {
  const [selectedScenario, setSelectedScenario] = useState(0)

  return (
    <div className="p-8 space-y-8 bg-background">
      <div>
        <h2 className="text-3xl font-bold text-foreground mb-2">Financial Analytics</h2>
        <p className="text-muted-foreground">
          Comprehensive financial performance, forecasting, scenario planning, and strategic insights
        </p>
      </div>

      {/* Key Financial Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="bg-card border-border">
          <CardContent className="pt-6">
            <p className="text-sm text-muted-foreground">Total Revenue (YTD)</p>
            <p className="text-3xl font-bold text-foreground mt-2">{financialSummary.totalRevenueYTD}</p>
            <p className="text-xs text-green-400 mt-2">{financialSummary.revenueGrowth}</p>
          </CardContent>
        </Card>
        <Card className="bg-card border-border">
          <CardContent className="pt-6">
            <p className="text-sm text-muted-foreground">Total Expenses (YTD)</p>
            <p className="text-3xl font-bold text-foreground mt-2">{financialSummary.totalExpensesYTD}</p>
            <p className="text-xs text-green-400 mt-2">{financialSummary.costOptimization}</p>
          </CardContent>
        </Card>
        <Card className="bg-card border-border">
          <CardContent className="pt-6">
            <p className="text-sm text-muted-foreground">Net Profit (YTD)</p>
            <p className="text-3xl font-bold text-primary mt-2">{financialSummary.netProfitYTD}</p>
            <p className="text-xs text-green-400 mt-2">{financialSummary.marginImprovement}</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="bg-card border-border">
          <CardContent className="pt-6">
            <p className="text-xs text-muted-foreground mb-2">Gross Margin</p>
            <p className="text-2xl font-bold text-foreground">{financialMetrics.grossMargin}</p>
            <p className="text-xs text-muted-foreground mt-3">Industry: 35-45%</p>
          </CardContent>
        </Card>
        <Card className="bg-card border-border">
          <CardContent className="pt-6">
            <p className="text-xs text-muted-foreground mb-2">Operating Margin</p>
            <p className="text-2xl font-bold text-foreground">{financialMetrics.operatingMargin}</p>
            <p className="text-xs text-muted-foreground mt-3">Industry: 20-30%</p>
          </CardContent>
        </Card>
        <Card className="bg-card border-border">
          <CardContent className="pt-6">
            <p className="text-xs text-muted-foreground mb-2">ROI</p>
            <p className="text-2xl font-bold text-secondary">{financialMetrics.roi}</p>
            <p className="text-xs text-muted-foreground mt-3">Year-to-date</p>
          </CardContent>
        </Card>
        <Card className="bg-card border-border">
          <CardContent className="pt-6">
            <p className="text-xs text-muted-foreground mb-2">Cash Runway</p>
            <p className="text-2xl font-bold text-green-400">{runwayMetrics.estimatedRunway}</p>
            <p className="text-xs text-muted-foreground mt-3">Current position: {runwayMetrics.currentCashPosition}</p>
          </CardContent>
        </Card>
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Profitability Trend */}
        <Card className="bg-card border-border">
          <CardHeader>
            <CardTitle className="text-foreground">Profitability Trend</CardTitle>
            <CardDescription>Revenue, expenses, and profit by month</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={profitabilityData}>
                <defs>
                  <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#52a3d8" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#52a3d8" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="colorExpenses" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#e8a046" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#e8a046" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                <XAxis dataKey="month" stroke="rgba(255,255,255,0.5)" />
                <YAxis stroke="rgba(255,255,255,0.5)" />
                <Tooltip contentStyle={{ backgroundColor: "#1a1a1a", border: "1px solid #333" }} />
                <Legend />
                <Area type="monotone" dataKey="revenue" stroke="#52a3d8" fillOpacity={1} fill="url(#colorRevenue)" />
                <Area type="monotone" dataKey="expenses" stroke="#e8a046" fillOpacity={1} fill="url(#colorExpenses)" />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Revenue by Client */}
        <Card className="bg-card border-border">
          <CardHeader>
            <CardTitle className="text-foreground">Revenue by Client</CardTitle>
            <CardDescription>Top 5 revenue-generating clients</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={clientRevenueData}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                <XAxis dataKey="client" stroke="rgba(255,255,255,0.5)" angle={-45} textAnchor="end" height={100} />
                <YAxis stroke="rgba(255,255,255,0.5)" />
                <Tooltip contentStyle={{ backgroundColor: "#1a1a1a", border: "1px solid #333" }} />
                <Bar dataKey="revenue" fill="#62a146" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Profit Margin Trend */}
        <Card className="bg-card border-border">
          <CardHeader>
            <CardTitle className="text-foreground">Profit Margin Trend</CardTitle>
            <CardDescription>Monthly margin percentage and trend analysis</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={marginAnalysisData}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                <XAxis dataKey="month" stroke="rgba(255,255,255,0.5)" />
                <YAxis stroke="rgba(255,255,255,0.5)" domain={[0, 50]} />
                <Tooltip contentStyle={{ backgroundColor: "#1a1a1a", border: "1px solid #333" }} />
                <Legend />
                <Line
                  type="monotone"
                  dataKey="margin"
                  stroke="#48bb78"
                  strokeWidth={3}
                  dot={{ r: 4 }}
                  name="Profit Margin (%)"
                />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Expense Breakdown */}
        <Card className="bg-card border-border">
          <CardHeader>
            <CardTitle className="text-foreground">Expense Categories</CardTitle>
            <CardDescription>YTD expense distribution by category</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {expenseCategoryData.map((expense, idx) => (
                <div key={idx}>
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-sm font-medium text-foreground">{expense.category}</span>
                    <span className="text-sm font-semibold text-foreground">
                      ${(expense.amount / 1000).toFixed(0)}K
                    </span>
                  </div>
                  <div className="w-full bg-input rounded-full h-2">
                    <div className="bg-secondary h-2 rounded-full" style={{ width: `${expense.percentage}%` }}></div>
                  </div>
                  <p className="text-xs text-muted-foreground mt-0.5">{expense.percentage}% of total</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle className="text-foreground">Client Lifetime Value vs Acquisition Cost</CardTitle>
          <CardDescription>Profitability analysis by client segment showing ROI on acquisition</CardDescription>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={clientValueMetrics}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
              <XAxis dataKey="segment" stroke="rgba(255,255,255,0.5)" />
              <YAxis stroke="rgba(255,255,255,0.5)" yAxisId="left" />
              <YAxis stroke="rgba(255,255,255,0.5)" yAxisId="right" orientation="right" />
              <Tooltip contentStyle={{ backgroundColor: "#1a1a1a", border: "1px solid #333" }} />
              <Legend />
              <Bar yAxisId="left" dataKey="clv" fill="#52a3d8" radius={[8, 8, 0, 0]} name="CLV ($)" />
              <Bar yAxisId="left" dataKey="cac" fill="#e8a046" radius={[8, 8, 0, 0]} name="CAC ($)" />
            </BarChart>
          </ResponsiveContainer>
          <div className="mt-4 grid grid-cols-4 gap-3 text-xs">
            {clientValueMetrics.map((metric, idx) => (
              <div key={idx} className="p-2 bg-card/50 border border-border/50 rounded">
                <p className="font-semibold text-foreground">{metric.segment}</p>
                <p className="text-muted-foreground mt-1">ROI: {metric.roi}x</p>
                <p className="text-green-400 font-semibold">Payback</p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle className="text-foreground">Interactive Scenario Planner</CardTitle>
          <CardDescription>Model different business scenarios and see financial impact</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3 mb-6">
            {scenarioPlans.map((scenario, idx) => (
              <button
                key={idx}
                onClick={() => setSelectedScenario(idx)}
                className={`p-3 rounded-lg border transition-all text-left ${
                  selectedScenario === idx
                    ? "bg-primary/20 border-primary text-foreground"
                    : "bg-card/50 border-border/50 hover:border-primary/30 text-muted-foreground"
                }`}
              >
                <p className="font-semibold text-sm">{scenario.name}</p>
                <p className="text-xs mt-1 line-clamp-2">{scenario.description}</p>
              </button>
            ))}
          </div>

          <div className="p-4 bg-card/50 border border-border/50 rounded-lg space-y-3">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <p className="text-xs text-muted-foreground mb-1">Projected Revenue</p>
                <p className="text-2xl font-bold text-blue-400">
                  ${(scenarioPlans[selectedScenario].projectedRevenue / 1000).toFixed(0)}K
                </p>
                <p className="text-xs text-muted-foreground mt-1">12-month projection</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground mb-1">Projected Costs</p>
                <p className="text-2xl font-bold text-orange-400">
                  ${(scenarioPlans[selectedScenario].projectedCosts / 1000).toFixed(0)}K
                </p>
                <p className="text-xs text-muted-foreground mt-1">12-month projection</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground mb-1">Projected Profit</p>
                <p className="text-2xl font-bold text-green-400">
                  ${(scenarioPlans[selectedScenario].projectedProfit / 1000).toFixed(0)}K
                </p>
                <p className="text-xs text-muted-foreground mt-1">
                  {(
                    (scenarioPlans[selectedScenario].projectedProfit /
                      scenarioPlans[selectedScenario].projectedRevenue) *
                    100
                  ).toFixed(1)}
                  % margin
                </p>
              </div>
            </div>
            <p className="text-xs text-muted-foreground p-2 bg-input rounded">
              <span className="font-semibold">Assumptions:</span> {scenarioPlans[selectedScenario].assumptions}
            </p>
          </div>
        </CardContent>
      </Card>

      <Card className="bg-gradient-to-br from-purple-500/10 to-pink-500/10 border-purple-500/20">
        <CardHeader>
          <div className="flex items-center gap-2">
            <Brain size={20} className="text-purple-400" />
            <div>
              <CardTitle className="text-foreground">AI Margin Optimization Agent</CardTitle>
              <CardDescription>Insights from project and consultant analysis</CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-3">
          {marginOptimizationInsights.map((insight) => (
            <div key={insight.id} className="bg-card/50 border border-purple-500/20 rounded-lg p-4 space-y-2">
              <div className="flex items-start justify-between gap-3">
                <div className="flex-1">
                  <p className="font-semibold text-foreground flex items-center gap-2">
                    <Zap size={16} className="text-purple-400" />
                    {insight.title}
                  </p>
                  <p className="text-sm text-muted-foreground mt-1">{insight.description}</p>
                </div>
                <span
                  className={`px-2 py-1 text-xs font-semibold rounded whitespace-nowrap h-fit ${
                    insight.priority === "High" ? "bg-red-500/20 text-red-400" : "bg-blue-500/20 text-blue-400"
                  }`}
                >
                  {insight.priority}
                </span>
              </div>
              <div className="p-2 bg-input rounded text-xs text-foreground">
                <p className="font-semibold mb-1">Recommendation:</p>
                <p>{insight.recommendation}</p>
              </div>
              <p className="text-xs text-green-400 font-semibold">Potential Impact: {insight.potentialImpact}</p>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Billable Rate Analysis */}
      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle className="text-foreground">Billable Rate Analysis</CardTitle>
          <CardDescription>Consultant rates, utilization, and revenue realization</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-3 px-4 font-semibold text-foreground">Consultant</th>
                  <th className="text-right py-3 px-4 font-semibold text-foreground">Hourly Rate</th>
                  <th className="text-right py-3 px-4 font-semibold text-foreground">Utilization</th>
                  <th className="text-right py-3 px-4 font-semibold text-foreground">Realization %</th>
                </tr>
              </thead>
              <tbody>
                {billableRateAnalysis.map((analyst, idx) => (
                  <tr key={idx} className="border-b border-border/50 hover:bg-card/50 transition-colors">
                    <td className="py-3 px-4 text-foreground">{analyst.consultant}</td>
                    <td className="text-right py-3 px-4 font-semibold text-primary">${analyst.billableRate}</td>
                    <td className="text-right py-3 px-4 text-foreground">{analyst.utilizationRate}%</td>
                    <td className="text-right py-3 px-4 font-semibold text-secondary">{analyst.realization}%</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {/* Financial Forecast */}
      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle className="text-foreground flex items-center gap-2">
            <TrendingUp size={20} className="text-primary" />
            Financial Forecast (Next 6 Months)
          </CardTitle>
          <CardDescription>Projected revenue, expenses, and profit</CardDescription>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={350}>
            <AreaChart data={financialForecast}>
              <defs>
                <linearGradient id="colorForecastRevenue" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#52a3d8" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#52a3d8" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="colorForecastProfit" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#48bb78" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#48bb78" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
              <XAxis dataKey="month" stroke="rgba(255,255,255,0.5)" />
              <YAxis stroke="rgba(255,255,255,0.5)" />
              <Tooltip contentStyle={{ backgroundColor: "#1a1a1a", border: "1px solid #333" }} />
              <Legend />
              <Area
                type="monotone"
                dataKey="revenue"
                stroke="#52a3d8"
                fillOpacity={1}
                fill="url(#colorForecastRevenue)"
                name="Projected Revenue"
              />
              <Area
                type="monotone"
                dataKey="profit"
                stroke="#48bb78"
                fillOpacity={1}
                fill="url(#colorForecastProfit)"
                name="Projected Profit"
              />
            </AreaChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
    </div>
  )
}
