// Centralized mock data service for AI Consulting Dashboard
// This service provides all mock data used across the dashboard pages
// Can be easily replaced with API calls in the future

// Executive Overview Data
export const revenueData = [
  { month: "Jan", revenue: 45000, forecast: 48000 },
  { month: "Feb", revenue: 52000, forecast: 51000 },
  { month: "Mar", revenue: 48000, forecast: 50000 },
  { month: "Apr", revenue: 61000, forecast: 60000 },
  { month: "May", revenue: 55000, forecast: 58000 },
  { month: "Jun", revenue: 67000, forecast: 65000 },
]

export const projectHealthData = [
  { name: "On Track", value: 65, fill: "#52a3d8" },
  { name: "At Risk", value: 20, fill: "#e8a046" },
  { name: "Off Track", value: 15, fill: "#e84545" },
]

export const utilizationData = [
  { consultant: "Sarah Chen", utilization: 92 },
  { consultant: "Marcus Johnson", utilization: 88 },
  { consultant: "Emma Rodriguez", utilization: 85 },
  { consultant: "David Park", utilization: 80 },
  { consultant: "Lisa Anderson", utilization: 78 },
]

export const overviewStats = [
  { label: "Active Projects", value: "24" },
  { label: "Team Members", value: "47" },
  { label: "Total Revenue", value: "$285K" },
  { label: "Growth Rate", value: "+23%" },
]

// Project Portfolio Data
export const projects = [
  {
    id: 1,
    name: "Enterprise AI Implementation",
    client: "TechVenture Inc",
    status: "In Progress",
    progress: 75,
    budget: "$450K",
    team: 8,
  },
  {
    id: 2,
    name: "ML Model Development & Deployment",
    client: "DataForward Systems",
    status: "On Track",
    progress: 60,
    budget: "$320K",
    team: 6,
  },
  {
    id: 3,
    name: "AI-Driven Process Automation",
    client: "AutomationPro Ltd",
    status: "Completed",
    progress: 100,
    budget: "$280K",
    team: 5,
  },
  {
    id: 4,
    name: "Generative AI Strategy Consulting",
    client: "InnovateTech Corp",
    status: "In Progress",
    progress: 45,
    budget: "$380K",
    team: 7,
  },
  {
    id: 5,
    name: "AI Ethics & Governance Framework",
    client: "ComplianceFirst",
    status: "At Risk",
    progress: 55,
    budget: "$520K",
    team: 9,
  },
]

// Team Performance Data
export const teamMembers = [
  {
    id: 1,
    name: "Sarah Chen",
    title: "Senior Consultant",
    department: "Strategy",
    billableHours: 1840,
    utilization: 92,
    rating: 4.8,
  },
  {
    id: 2,
    name: "Marcus Johnson",
    title: "Consultant",
    department: "Operations",
    billableHours: 1760,
    utilization: 88,
    rating: 4.6,
  },
  {
    id: 3,
    name: "Emma Rodriguez",
    title: "Consultant",
    department: "Technology",
    billableHours: 1700,
    utilization: 85,
    rating: 4.7,
  },
  {
    id: 4,
    name: "David Park",
    title: "Junior Consultant",
    department: "Operations",
    billableHours: 1600,
    utilization: 80,
    rating: 4.4,
  },
  {
    id: 5,
    name: "Lisa Anderson",
    title: "Senior Consultant",
    department: "Finance",
    billableHours: 1560,
    utilization: 78,
    rating: 4.9,
  },
]

// Financial Analytics Data
export const profitabilityData = [
  { month: "Jan", revenue: 45000, expenses: 32000, profit: 13000 },
  { month: "Feb", revenue: 52000, expenses: 35000, profit: 17000 },
  { month: "Mar", revenue: 48000, expenses: 34000, profit: 14000 },
  { month: "Apr", revenue: 61000, expenses: 38000, profit: 23000 },
  { month: "May", revenue: 55000, expenses: 36000, profit: 19000 },
  { month: "Jun", revenue: 67000, expenses: 40000, profit: 27000 },
]

export const clientRevenueData = [
  { client: "TechVenture", revenue: 85000 },
  { client: "DataForward Systems", revenue: 72000 },
  { client: "AutomationPro Ltd", revenue: 58000 },
  { client: "InnovateTech Corp", revenue: 45000 },
  { client: "ComplianceFirst", revenue: 125000 },
]

export const financialSummary = {
  totalRevenueYTD: "$328K",
  totalExpensesYTD: "$215K",
  netProfitYTD: "$113K",
  revenueGrowth: "↑ 15% from last quarter",
  costOptimization: "↓ 5% cost optimization",
  marginImprovement: "↑ 28% margin improvement",
}

// Client Insights Data
export const clients = [
  {
    id: 1,
    name: "TechVenture Inc",
    industry: "AI & Tech",
    rating: 4.8,
    projects: 3,
    revenue: "$285K",
    status: "Active",
  },
  {
    id: 2,
    name: "DataForward Systems",
    industry: "Data & Analytics",
    rating: 4.6,
    projects: 2,
    revenue: "$195K",
    status: "Active",
  },
  {
    id: 3,
    name: "AutomationPro Ltd",
    industry: "Automation",
    rating: 4.7,
    projects: 2,
    revenue: "$155K",
    status: "Active",
  },
  {
    id: 4,
    name: "InnovateTech Corp",
    industry: "Innovation",
    rating: 4.4,
    projects: 1,
    revenue: "$85K",
    status: "Potential",
  },
  {
    id: 5,
    name: "ComplianceFirst",
    industry: "Enterprise",
    rating: 4.9,
    projects: 4,
    revenue: "$325K",
    status: "VIP",
  },
]

// Consultant Development Data
export const developmentPrograms = [
  {
    id: 1,
    name: "Advanced Leadership Skills",
    instructor: "Dr. Michael Torres",
    duration: "8 weeks",
    enrolled: 12,
    status: "In Progress",
  },
  {
    id: 2,
    name: "Data Analytics Mastery",
    instructor: "Jane Smith",
    duration: "6 weeks",
    enrolled: 18,
    status: "In Progress",
  },
  {
    id: 3,
    name: "Client Communication Excellence",
    instructor: "Robert Chen",
    duration: "4 weeks",
    enrolled: 25,
    status: "Completed",
  },
  {
    id: 4,
    name: "Strategic Thinking Workshop",
    instructor: "Dr. Emily Watson",
    duration: "5 weeks",
    enrolled: 15,
    status: "Scheduled",
  },
]

export const certifications = [
  { name: "McKinsey Method Certification", completions: 8 },
  { name: "Six Sigma Green Belt", completions: 12 },
  { name: "Project Management Pro", completions: 6 },
  { name: "Business Analytics Specialist", completions: 14 },
]

export const kpiTrendData = [
  { month: "Jan", billableRate: 78, clientSatisfaction: 82, projectOnTime: 85 },
  { month: "Feb", billableRate: 81, clientSatisfaction: 84, projectOnTime: 82 },
  { month: "Mar", billableRate: 79, clientSatisfaction: 83, projectOnTime: 88 },
  { month: "Apr", billableRate: 85, clientSatisfaction: 86, projectOnTime: 90 },
  { month: "May", billableRate: 83, clientSatisfaction: 87, projectOnTime: 89 },
  { month: "Jun", billableRate: 89, clientSatisfaction: 89, projectOnTime: 92 },
]

export const departmentPerformance = [
  { department: "Strategy", revenue: 95000, projects: 5, satisfaction: 4.8 },
  { department: "Operations", revenue: 78000, projects: 4, satisfaction: 4.6 },
  { department: "Technology", revenue: 82000, projects: 3, satisfaction: 4.7 },
  { department: "Finance", revenue: 45000, projects: 2, satisfaction: 4.9 },
]

export const aiRecommendations = [
  {
    id: 1,
    title: "Optimize Resource Allocation",
    description:
      "Sarah Chen and Lisa Anderson are at 90%+ utilization. Consider redistributing workload to balance team capacity.",
    impact: "High",
    status: "pending",
  },
  {
    id: 2,
    title: "Client Retention Opportunity",
    description:
      "InsightCorp is your top performer with $325K revenue. Recommend quarterly strategic reviews to strengthen relationship.",
    impact: "High",
    status: "pending",
  },
  {
    id: 3,
    title: "Project Risk Alert",
    description:
      "Data Analytics Platform project is at risk with 55% progress. Recommend resource boost and timeline review.",
    impact: "Critical",
    status: "pending",
  },
  {
    id: 4,
    title: "Performance Incentive",
    description:
      "Marcus Johnson achieved 88% utilization with 4.6 rating. Consider for leadership track or senior role.",
    impact: "Medium",
    status: "pending",
  },
]

export const resourceMetrics = [
  { category: "Billable Hours Capacity", used: 8520, total: 9400, percentage: 90.6 },
  { category: "Active Client Engagements", used: 24, total: 30, percentage: 80 },
  { category: "Team Capacity Utilization", used: 92, total: 100, percentage: 92 },
  { category: "Project Pipeline", used: 8, total: 12, percentage: 66.7 },
]

export const projectTimelines = [
  {
    projectId: 1,
    startDate: "Jan 15, 2024",
    endDate: "Aug 30, 2024",
    daysRemaining: 45,
    milestonesCompleted: 12,
    totalMilestones: 15,
  },
  {
    projectId: 2,
    startDate: "Feb 20, 2024",
    endDate: "Sep 15, 2024",
    daysRemaining: 60,
    milestonesCompleted: 9,
    totalMilestones: 15,
  },
  {
    projectId: 3,
    startDate: "Oct 1, 2023",
    endDate: "Jun 30, 2024",
    daysRemaining: 0,
    milestonesCompleted: 18,
    totalMilestones: 18,
  },
  {
    projectId: 4,
    startDate: "Mar 1, 2024",
    endDate: "Oct 15, 2024",
    daysRemaining: 75,
    milestonesCompleted: 7,
    totalMilestones: 16,
  },
  {
    projectId: 5,
    startDate: "Jan 20, 2024",
    endDate: "Aug 20, 2024",
    daysRemaining: 30,
    milestonesCompleted: 9,
    totalMilestones: 16,
  },
]

export const projectRiskAssessment = [
  {
    projectId: 1,
    riskLevel: "Low",
    risks: ["Budget tracking", "Resource availability"],
    mitigation: "Weekly budget reviews, cross-training team members",
  },
  {
    projectId: 2,
    riskLevel: "Low",
    risks: ["Client expectations", "Scope creep"],
    mitigation: "Monthly stakeholder alignment, change control process",
  },
  {
    projectId: 3,
    riskLevel: "Complete",
    risks: [],
    mitigation: "Project closed successfully",
  },
  {
    projectId: 4,
    riskLevel: "Medium",
    risks: ["Timeline delay", "Resource gap"],
    mitigation: "Resource reallocation approved, timeline adjustment +2 weeks",
  },
  {
    projectId: 5,
    riskLevel: "High",
    risks: ["Schedule risk", "Client requirements changed", "Resource constraint"],
    mitigation: "Emergency resource boost approved, senior consultant assigned",
  },
]

export const projectPortfolioMetrics = {
  totalProjects: 24,
  onTrack: 15,
  atRisk: 5,
  completed: 4,
  totalBudget: "$2.4M",
  budgetUtilized: "$1.8M",
  averageCompletion: 73,
  teamUtilization: 85,
}

export const teamSkillsMatrix = [
  {
    memberId: 1,
    memberName: "Sarah Chen",
    skills: [
      { name: "Strategic Planning", level: 95 },
      { name: "Leadership", level: 90 },
      { name: "Client Relations", level: 88 },
      { name: "Data Analysis", level: 85 },
    ],
  },
  {
    memberId: 2,
    memberName: "Marcus Johnson",
    skills: [
      { name: "Process Optimization", level: 92 },
      { name: "Project Management", level: 88 },
      { name: "Team Collaboration", level: 85 },
      { name: "Problem Solving", level: 87 },
    ],
  },
  {
    memberId: 3,
    memberName: "Emma Rodriguez",
    skills: [
      { name: "Technology Integration", level: 94 },
      { name: "Architecture Design", level: 90 },
      { name: "Cloud Solutions", level: 88 },
      { name: "Agile Methodology", level: 85 },
    ],
  },
  {
    memberId: 4,
    memberName: "David Park",
    skills: [
      { name: "Data Analytics", level: 86 },
      { name: "SQL Optimization", level: 84 },
      { name: "Reporting", level: 82 },
      { name: "Business Intelligence", level: 80 },
    ],
  },
  {
    memberId: 5,
    memberName: "Lisa Anderson",
    skills: [
      { name: "Financial Analysis", level: 96 },
      { name: "Budgeting", level: 94 },
      { name: "Forecasting", level: 92 },
      { name: "Risk Management", level: 90 },
    ],
  },
]

export const performanceTrendData = [
  { month: "Jan", sarah: 88, marcus: 82, emma: 85, david: 78, lisa: 92 },
  { month: "Feb", sarah: 89, marcus: 84, emma: 86, david: 79, lisa: 93 },
  { month: "Mar", sarah: 87, marcus: 85, emma: 87, david: 80, lisa: 94 },
  { month: "Apr", sarah: 90, marcus: 87, emma: 88, david: 82, lisa: 95 },
  { month: "May", sarah: 91, marcus: 88, emma: 89, david: 84, lisa: 94 },
  { month: "Jun", sarah: 92, marcus: 89, emma: 90, david: 85, lisa: 96 },
]

export const performanceRecommendations = [
  {
    memberId: 1,
    memberName: "Sarah Chen",
    recommendation: "Promotion Ready",
    description: "Consistently high performance with strong leadership skills. Recommend for Partner track program.",
    action: "Initiate promotion discussion",
  },
  {
    memberId: 2,
    memberName: "Marcus Johnson",
    recommendation: "Growth Opportunity",
    description: "Strong project management skills. Consider assigning to lead complex transformation initiative.",
    action: "Assign leadership role on high-impact project",
  },
  {
    memberId: 3,
    memberName: "Emma Rodriguez",
    recommendation: "Skill Development",
    description: "Excellent technical skills. Recommend client-facing training for business acumen development.",
    action: "Enroll in Advanced Client Communication course",
  },
  {
    memberId: 4,
    memberName: "David Park",
    recommendation: "Mentorship Program",
    description: "Solid performer showing steady growth. Pair with senior consultant for skill acceleration.",
    action: "Assign Sarah Chen as mentor",
  },
  {
    memberId: 5,
    memberName: "Lisa Anderson",
    recommendation: "Expert Recognition",
    description: "Highest performer across all metrics. Consider as internal subject matter expert and mentor.",
    action: "Establish internal consulting practice",
  },
]

export const teamOverallMetrics = {
  averageBillableHours: 1712,
  averageUtilization: 84.6,
  averageRating: 4.68,
  teamEngagementScore: 8.7,
  retentionRate: 98,
}

export const expenseCategoryData = [
  { category: "Salaries", amount: 85000, percentage: 39.5 },
  { category: "Infrastructure", amount: 35000, percentage: 16.3 },
  { category: "Travel", amount: 28000, percentage: 13 },
  { category: "Training", amount: 22000, percentage: 10.2 },
  { category: "Consulting Services", amount: 25000, percentage: 11.6 },
  { category: "Other", amount: 20000, percentage: 9.3 },
]

export const marginAnalysisData = [
  { month: "Jan", revenue: 45000, cogs: 32000, margin: 28.9 },
  { month: "Feb", revenue: 52000, cogs: 35000, margin: 32.7 },
  { month: "Mar", revenue: 48000, cogs: 34000, margin: 29.2 },
  { month: "Apr", revenue: 61000, cogs: 38000, margin: 37.7 },
  { month: "May", revenue: 55000, cogs: 36000, margin: 34.5 },
  { month: "Jun", revenue: 67000, cogs: 40000, margin: 40.3 },
]

export const billableRateAnalysis = [
  { consultant: "Sarah Chen", billableRate: 350, utilizationRate: 92, realization: 94 },
  { consultant: "Marcus Johnson", billableRate: 275, utilizationRate: 88, realization: 91 },
  { consultant: "Emma Rodriguez", billableRate: 300, utilizationRate: 85, realization: 88 },
  { consultant: "David Park", billableRate: 200, utilizationRate: 80, realization: 85 },
  { consultant: "Lisa Anderson", billableRate: 400, utilizationRate: 78, realization: 96 },
]

export const financialForecast = [
  { month: "Jul", revenue: 72000, expenses: 42000, profit: 30000 },
  { month: "Aug", revenue: 75000, expenses: 43000, profit: 32000 },
  { month: "Sep", revenue: 70000, expenses: 42500, profit: 27500 },
  { month: "Oct", revenue: 78000, expenses: 44000, profit: 34000 },
  { month: "Nov", revenue: 80000, expenses: 45000, profit: 35000 },
  { month: "Dec", revenue: 85000, expenses: 46000, profit: 39000 },
]

export const financialMetrics = {
  grossMargin: "42.3%",
  operatingMargin: "34.5%",
  netMargin: "28.8%",
  roi: "156%",
  cashFlowHealth: "Strong",
  debtToEquity: "0.32",
  currentRatio: "2.45",
  workingCapital: "$185K",
}

// Client-focused analytics and strategic insights data
export const clientEngagementData = [
  {
    clientId: 1,
    clientName: "TechVenture Inc",
    engagement: 92,
    satisfaction: 4.8,
    activeProjects: 3,
    engagementTrend: "up",
    retentionRisk: "Low",
    growthPotential: "High",
  },
  {
    clientId: 2,
    clientName: "DataForward Systems",
    engagement: 78,
    satisfaction: 4.6,
    activeProjects: 2,
    engagementTrend: "stable",
    retentionRisk: "Low",
    growthPotential: "Medium",
  },
  {
    clientId: 3,
    clientName: "AutomationPro Ltd",
    engagement: 85,
    satisfaction: 4.7,
    activeProjects: 2,
    engagementTrend: "up",
    retentionRisk: "Low",
    growthPotential: "High",
  },
  {
    clientId: 4,
    clientName: "InnovateTech Corp",
    engagement: 62,
    satisfaction: 4.4,
    activeProjects: 1,
    engagementTrend: "down",
    retentionRisk: "Medium",
    growthPotential: "Medium",
  },
  {
    clientId: 5,
    clientName: "ComplianceFirst",
    engagement: 96,
    satisfaction: 4.9,
    activeProjects: 4,
    engagementTrend: "up",
    retentionRisk: "Very Low",
    growthPotential: "Very High",
  },
]

export const clientLifecycleData = [
  { stage: "New Clients", count: 3, revenue: 45000 },
  { stage: "Growth Phase", count: 8, revenue: 185000 },
  { stage: "Mature", count: 12, revenue: 285000 },
  { stage: "VIP/Strategic", count: 2, revenue: 325000 },
]

export const clientGrowthOpportunities = [
  {
    clientId: 5,
    clientName: "ComplianceFirst",
    opportunity: "Expand AI Governance",
    description: "Strong engagement with AI Ethics framework. Opportunity to expand to compliance automation services.",
    estimatedValue: "$150K-200K",
    actionItems: [
      "Schedule governance strategy review",
      "Develop compliance automation proposal",
      "Assign account manager",
    ],
    priority: "High",
  },
  {
    clientId: 1,
    clientName: "TechVenture Inc",
    opportunity: "Multi-Year AI Roadmap",
    description: "Leading satisfaction scores and active AI projects. Ideal candidate for long-term partnership.",
    estimatedValue: "$400K-500K",
    actionItems: ["Propose multi-year AI roadmap", "Develop customized implementation plan", "Strengthen relationship"],
    priority: "High",
  },
  {
    clientId: 3,
    clientName: "AutomationPro Ltd",
    opportunity: "Intelligent Process Automation",
    description: "Excellent engagement in automation. Recommend advanced RPA and AI integration services.",
    estimatedValue: "$180K-250K",
    actionItems: ["Conduct IPA assessment", "Develop AI automation proposal", "Present to decision makers"],
    priority: "Medium",
  },
  {
    clientId: 4,
    clientName: "InnovateTech Corp",
    opportunity: "Relationship Renewal",
    description: "Engagement declining. Focus on retention and identifying innovation needs.",
    estimatedValue: "$50K-100K",
    actionItems: ["Executive strategy call", "Conduct AI readiness assessment", "Present growth opportunities"],
    priority: "Critical",
  },
]

export const clientSegmentation = [
  { segment: "Enterprise", clientCount: 2, revenue: 610000, marginPercent: 42 },
  { segment: "Mid-Market", clientCount: 8, revenue: 385000, marginPercent: 38 },
  { segment: "Growth", clientCount: 13, revenue: 190000, marginPercent: 35 },
  { segment: "Emerging", clientCount: 18, revenue: 145000, marginPercent: 28 },
]

export const clientSatisfactionTrend = [
  { month: "Jan", techCorp: 4.6, globalRetail: 4.5, manufacture: 4.5, service: 4.2, insightCorp: 4.7 },
  { month: "Feb", techCorp: 4.7, globalRetail: 4.5, manufacture: 4.6, service: 4.1, insightCorp: 4.8 },
  { month: "Mar", techCorp: 4.7, globalRetail: 4.6, manufacture: 4.6, service: 4.3, insightCorp: 4.8 },
  { month: "Apr", techCorp: 4.8, globalRetail: 4.6, manufacture: 4.7, service: 4.3, insightCorp: 4.9 },
  { month: "May", techCorp: 4.8, globalRetail: 4.6, manufacture: 4.7, service: 4.4, insightCorp: 4.9 },
  { month: "Jun", techCorp: 4.8, globalRetail: 4.6, manufacture: 4.7, service: 4.4, insightCorp: 4.9 },
]

export const clientPortfolioMetrics = {
  totalClients: 41,
  activeClients: 37,
  vipClients: 2,
  averageSatisfaction: 4.68,
  averageEngagement: 82.6,
  clientRetentionRate: 96,
  clientLifetimeValue: "$428K",
}

export const projectCosts = [
  {
    projectId: 1,
    projectName: "Enterprise AI Implementation",
    client: "TechVenture Inc",
    totalBudget: 450000,
    totalSpent: 337500,
    apiUsageCost: 12500,
    frameworkLicenses: 8750,
    deploymentCosts: 5200,
    infrastructureCost: 45000,
    teamLaborCost: 266050,
    costStatus: "On Budget",
    percentageSpent: 75,
  },
  {
    projectId: 2,
    projectName: "ML Model Development & Deployment",
    client: "DataForward Systems",
    totalBudget: 320000,
    totalSpent: 224000,
    apiUsageCost: 8200,
    frameworkLicenses: 5500,
    deploymentCosts: 3100,
    infrastructureCost: 28000,
    teamLaborCost: 179200,
    costStatus: "On Budget",
    percentageSpent: 70,
  },
  {
    projectId: 3,
    projectName: "AI-Driven Process Automation",
    client: "AutomationPro Ltd",
    totalBudget: 280000,
    totalSpent: 280000,
    apiUsageCost: 9800,
    frameworkLicenses: 6200,
    deploymentCosts: 2800,
    infrastructureCost: 32000,
    teamLaborCost: 229200,
    costStatus: "Completed",
    percentageSpent: 100,
  },
  {
    projectId: 4,
    projectName: "Generative AI Strategy Consulting",
    client: "InnovateTech Corp",
    totalBudget: 380000,
    totalSpent: 285000,
    apiUsageCost: 11200,
    frameworkLicenses: 7800,
    deploymentCosts: 4500,
    infrastructureCost: 38000,
    teamLaborCost: 223500,
    costStatus: "On Budget",
    percentageSpent: 75,
  },
  {
    projectId: 5,
    projectName: "AI Ethics & Governance Framework",
    client: "ComplianceFirst",
    totalBudget: 520000,
    totalSpent: 468000,
    apiUsageCost: 15600,
    frameworkLicenses: 12400,
    deploymentCosts: 8200,
    infrastructureCost: 52000,
    teamLaborCost: 380000,
    costStatus: "Over Budget",
    percentageSpent: 90,
  },
]

export const apiUsageData = [
  { service: "AWS API Gateway", monthlyUsage: 2500, unitCost: 3.5, totalMonthly: 8750 },
  { service: "Google Cloud API", monthlyUsage: 1800, unitCost: 2.8, totalMonthly: 5040 },
  { service: "Auth0 API Calls", monthlyUsage: 5000, unitCost: 0.8, totalMonthly: 4000 },
  { service: "Stripe Transactions", monthlyUsage: 800, unitCost: 2.9, totalMonthly: 2320 },
  { service: "SendGrid Email API", monthlyUsage: 15000, unitCost: 0.1, totalMonthly: 1500 },
  { service: "Twilio SMS API", monthlyUsage: 3000, unitCost: 0.0075, totalMonthly: 2250 },
]

export const frameworkLicenses = [
  { name: "Enterprise License - Node.js", type: "Annual", cost: 4800, renewalDate: "Jan 15, 2025", status: "Active" },
  { name: "React Advanced Features", type: "Monthly", cost: 299, renewalDate: "Monthly", status: "Active" },
  { name: "Database Pro License", type: "Annual", cost: 6200, renewalDate: "Mar 22, 2025", status: "Active" },
  { name: "Security Suite - Vault Pro", type: "Monthly", cost: 599, renewalDate: "Monthly", status: "Active" },
  { name: "DevOps Platform Enterprise", type: "Annual", cost: 8400, renewalDate: "Jun 10, 2025", status: "Active" },
  { name: "Analytics Pro - Premium", type: "Monthly", cost: 450, renewalDate: "Monthly", status: "Active" },
]

export const deploymentCosts = [
  {
    provider: "AWS EC2 Instances",
    type: "Monthly Recurring",
    monthlyBaseCost: 3200,
    scalingCosts: 800,
    totalMonthly: 4000,
    status: "Active",
  },
  {
    provider: "Vercel Hosting",
    type: "Variable Pay-as-you-go",
    monthlyBaseCost: 100,
    scalingCosts: 150,
    totalMonthly: 250,
    status: "Active",
  },
  {
    provider: "Database Hosting - Neon",
    type: "Monthly Recurring",
    monthlyBaseCost: 400,
    scalingCosts: 200,
    totalMonthly: 600,
    status: "Active",
  },
  {
    provider: "Redis Cache - Upstash",
    type: "Variable Pay-as-you-go",
    monthlyBaseCost: 50,
    scalingCosts: 100,
    totalMonthly: 150,
    status: "Active",
  },
  {
    provider: "CDN & DDoS Protection",
    type: "Monthly Recurring",
    monthlyBaseCost: 600,
    scalingCosts: 250,
    totalMonthly: 850,
    status: "Active",
  },
]

export const costBreakdownByCategory = [
  { category: "Team Labor", percentage: 45, amount: 234000, color: "#52a3d8" },
  { category: "Infrastructure & Hosting", percentage: 25, amount: 130000, color: "#e8a046" },
  { category: "API Usage", percentage: 8, amount: 41600, color: "#6366f1" },
  { category: "Framework Licenses", percentage: 12, amount: 62400, color: "#ec4899" },
  { category: "Deployment & DevOps", percentage: 7, amount: 36400, color: "#8b5cf6" },
  { category: "Other", percentage: 3, amount: 15600, color: "#78716c" },
]

export const costTrendData = [
  { month: "Jan", projectedCosts: 145000, actualCosts: 142000, savedCosts: 3000 },
  { month: "Feb", projectedCosts: 158000, actualCosts: 161000, savedCosts: -3000 },
  { month: "Mar", projectedCosts: 152000, actualCosts: 148000, savedCosts: 4000 },
  { month: "Apr", projectedCosts: 168000, actualCosts: 172000, savedCosts: -4000 },
  { month: "May", projectedCosts: 165000, actualCosts: 163000, savedCosts: 2000 },
  { month: "Jun", projectedCosts: 175000, actualCosts: 182000, savedCosts: -7000 },
]

export const costOptimizationOpportunities = [
  {
    id: 1,
    title: "AWS Reserved Instances",
    description: "Converting to reserved instances could save 40% on EC2 costs",
    currentCost: 4000,
    projectedSavings: 1600,
    timeframe: "1 year commitment",
    priority: "High",
  },
  {
    id: 2,
    title: "Database Query Optimization",
    description: "Optimize slow queries to reduce database compute costs",
    currentCost: 2400,
    projectedSavings: 480,
    timeframe: "1 month implementation",
    priority: "Medium",
  },
  {
    id: 3,
    title: "API Rate Consolidation",
    description: "Consolidate API calls to reduce transaction costs",
    currentCost: 15200,
    projectedSavings: 2280,
    timeframe: "2 weeks implementation",
    priority: "High",
  },
  {
    id: 4,
    title: "Downsize Unused Instances",
    description: "Remove or downgrade non-production instances",
    currentCost: 1200,
    projectedSavings: 900,
    timeframe: "1 week",
    priority: "Low",
  },
  {
    id: 5,
    title: "Evaluate License Consolidation",
    description: "Renegotiate volume discounts with license vendors",
    currentCost: 21000,
    projectedSavings: 3150,
    timeframe: "1 month negotiation",
    priority: "Medium",
  },
]

export const costMetrics = {
  totalAnnualCosts: 2158000,
  monthlyAverageCost: 179833,
  costPerProject: 431600,
  costPerConsultant: 45915,
  costSavingsYTD: -8000,
  budgetDeviation: "+5.2%",
  projectedYearEndCost: 2280000,
}

export const monthlyBudgetComparison = [
  { month: "Jan", budget: 185000, actual: 142000, variance: 43000 },
  { month: "Feb", budget: 185000, actual: 161000, variance: 24000 },
  { month: "Mar", budget: 185000, actual: 148000, variance: 37000 },
  { month: "Apr", budget: 195000, actual: 172000, variance: 23000 },
  { month: "May", budget: 195000, actual: 163000, variance: 32000 },
  { month: "Jun", budget: 200000, actual: 182000, variance: 18000 },
]

export const clientEcosystemData = [
  { id: 1, name: "TechVenture Inc", revenue: 285000, csat: 4.8, recentActivity: true, activityScore: 95 },
  { id: 2, name: "DataForward Systems", revenue: 195000, csat: 4.6, recentActivity: false, activityScore: 78 },
  { id: 3, name: "AutomationPro Ltd", revenue: 155000, csat: 4.7, recentActivity: true, activityScore: 85 },
  { id: 4, name: "InnovateTech Corp", revenue: 85000, csat: 4.4, recentActivity: false, activityScore: 62 },
  { id: 5, name: "ComplianceFirst", revenue: 325000, csat: 4.9, recentActivity: true, activityScore: 96 },
]

export const strategicInitiatives = [
  {
    id: 1,
    name: "Build Enterprise AI Practice",
    scope: 100,
    progress: 65,
    completedPoints: 65,
    remainingPoints: 35,
    projectedCompletion: "Q4 2024",
    status: "On Track",
  },
  {
    id: 2,
    name: "Increase AI Project Margins by 8%",
    scope: 100,
    progress: 48,
    completedPoints: 48,
    remainingPoints: 52,
    projectedCompletion: "Q3 2024",
    status: "At Risk",
  },
  {
    id: 3,
    name: "Launch AI Training Academy",
    scope: 100,
    progress: 72,
    completedPoints: 72,
    remainingPoints: 28,
    projectedCompletion: "Q2 2024",
    status: "On Track",
  },
  {
    id: 4,
    name: "Expand to International Markets",
    scope: 100,
    progress: 35,
    completedPoints: 35,
    remainingPoints: 65,
    projectedCompletion: "Q1 2025",
    status: "On Track",
  },
]

export const topMoversData = [
  {
    id: 1,
    type: "success",
    title: "Enterprise AI Win",
    description: "▲ TechVenture Inc: Signed $450K Enterprise AI Implementation contract",
    timestamp: "2 hours ago",
    impact: "High",
  },
  {
    id: 2,
    type: "warning",
    title: "Client Satisfaction Alert",
    description: "▼ DataForward Systems: CSAT score dropped from 4.8 to 4.4",
    timestamp: "5 hours ago",
    impact: "High",
  },
  {
    id: 3,
    type: "success",
    title: "ML Deployment Success",
    description: "▲ AI Model deployment completed 2 weeks ahead of schedule",
    timestamp: "1 day ago",
    impact: "Medium",
  },
  {
    id: 4,
    type: "warning",
    title: "Infrastructure Costs",
    description: "▲ GPU/compute costs increased by 18% due to model training scale-up",
    timestamp: "1 day ago",
    impact: "Medium",
  },
  {
    id: 5,
    type: "success",
    title: "New Enterprise Client",
    description: "✓ Signed partnership with ComplianceFirst for AI Ethics framework - $325K ARR",
    timestamp: "2 days ago",
    impact: "Critical",
  },
]

export const keyMilestones = [
  {
    id: 1,
    title: "Enterprise AI Implementation Launch",
    date: "Jul 15, 2024",
    daysUntil: 5,
    status: "Upcoming",
    priority: "Critical",
  },
  {
    id: 2,
    title: "Q3 AI Practice Review",
    date: "Jul 20, 2024",
    daysUntil: 10,
    status: "Upcoming",
    priority: "High",
  },
  {
    id: 3,
    title: "Client Summit - AI Strategy",
    date: "Jul 25, 2024",
    daysUntil: 15,
    status: "Upcoming",
    priority: "High",
  },
  {
    id: 4,
    title: "AI Academy Curriculum Review",
    date: "Aug 5, 2024",
    daysUntil: 26,
    status: "Upcoming",
    priority: "Medium",
  },
  {
    id: 5,
    title: "Annual Performance & Development Review",
    date: "Aug 15, 2024",
    daysUntil: 36,
    status: "Upcoming",
    priority: "High",
  },
]

export const projectDependencies = [
  { id: 1, name: "Enterprise AI Implementation", dependencies: [2] },
  { id: 2, name: "ML Model Development & Deployment", dependencies: [] },
  { id: 3, name: "AI-Driven Process Automation", dependencies: [1] },
  { id: 4, name: "Generative AI Strategy Consulting", dependencies: [1, 3] },
  { id: 5, name: "AI Ethics & Governance Framework", dependencies: [] },
]

export const clientValueMetrics = [
  { segment: "Enterprise", clv: 385000, cac: 25000, roi: 1440 },
  { segment: "Mid-Market", clv: 215000, cac: 18000, roi: 1094 },
  { segment: "Growth", clv: 95000, cac: 12000, roi: 692 },
  { segment: "Emerging", clv: 35000, cac: 8000, roi: 338 },
]

export const cashFlowData = [
  { name: "Client Payments", value: 285000, type: "inflow", category: "Revenue" },
  { name: "Investment Proceeds", value: 0, type: "inflow", category: "Capital" },
  { name: "Other Income", value: 12000, type: "inflow", category: "Other" },
]

export const expenseFlowData = [
  { name: "Payroll", value: 95000, type: "outflow", category: "Operations" },
  { name: "Software & Infrastructure", value: 28000, type: "outflow", category: "Operations" },
  { name: "Facilities & Rent", value: 18000, type: "outflow", category: "Operations" },
  { name: "Marketing", value: 12000, type: "outflow", category: "Growth" },
  { name: "Travel & Entertainment", value: 8000, type: "outflow", category: "Operations" },
]

export const runwayMetrics = {
  currentCashPosition: "$485K",
  monthlyBurn: 145000,
  estimatedRunway: "3.3 months",
  projectedCashFlow: "$125K positive",
}

export const marginOptimizationInsights = [
  {
    id: 1,
    title: "Margin Pattern Detected",
    description: "Projects scoped by Sarah and managed by David consistently have 15% higher profit margin",
    recommendation: "Analyze their scoping and management techniques to create best-practice template",
    potentialImpact: "3-5% enterprise-wide margin improvement",
    priority: "High",
  },
  {
    id: 2,
    title: "Resource Utilization Opportunity",
    description: "Senior consultants at 90%+ utilization leaving capacity gaps for junior consultants",
    recommendation: "Implement structured mentorship program matching utilization to growth",
    potentialImpact: "$120K additional revenue",
    priority: "High",
  },
  {
    id: 3,
    title: "Project Type Analysis",
    description: "Technology projects show 20% higher margins vs Operations engagements",
    recommendation: "Reallocate resources to technology-focused opportunities",
    potentialImpact: "4-6% overall margin improvement",
    priority: "Medium",
  },
]

export const scenarioPlans = [
  {
    id: 1,
    name: "Base Case",
    description: "Current trajectory maintained",
    assumptions: "No major changes in team or client base",
    projectedRevenue: 1020000,
    projectedCosts: 720000,
    projectedProfit: 300000,
  },
  {
    id: 2,
    name: "Add 5 Consultants",
    description: "Hire 5 new consultants",
    assumptions: "3 months ramp time, average billing rate $250/hr",
    projectedRevenue: 1285000,
    projectedCosts: 895000,
    projectedProfit: 390000,
  },
  {
    id: 3,
    name: "Increase Pricing 10%",
    description: "Increase billable rates by 10%",
    assumptions: "No client churn, same utilization rates",
    projectedRevenue: 1122000,
    projectedCosts: 720000,
    projectedProfit: 402000,
  },
  {
    id: 4,
    name: "Lose Largest Client",
    description: "InsightCorp ($325K annually) leaves",
    assumptions: "Cannot replace revenue in same timeframe",
    projectedRevenue: 695000,
    projectedCosts: 620000,
    projectedProfit: 75000,
  },
]
