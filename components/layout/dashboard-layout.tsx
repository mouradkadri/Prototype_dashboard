"use client"

import { useState } from "react"
import Sidebar from "@/components/layout/sidebar"
import Header from "@/components/layout/header"
import ExecutiveOverview from "@/components/pages/executive-overview"
import ProjectPortfolio from "@/components/pages/project-portfolio"
import TeamPerformance from "@/components/pages/team-performance"
import FinancialAnalytics from "@/components/pages/financial-analytics"
import ClientInsights from "@/components/pages/client-insights"
import CostTracking from "@/components/pages/cost-tracking"
import ConsultantDevelopment from "@/components/pages/consultant-development"
import Settings from "@/components/pages/settings"

type PageName = "overview" | "portfolio" | "team" | "financial" | "clients" | "costs" | "development" | "settings"

export default function DashboardLayout() {
  const [currentPage, setCurrentPage] = useState<PageName>("overview")

  const renderPage = () => {
    switch (currentPage) {
      case "overview":
        return <ExecutiveOverview />
      case "portfolio":
        return <ProjectPortfolio />
      case "team":
        return <TeamPerformance />
      case "financial":
        return <FinancialAnalytics />
      case "clients":
        return <ClientInsights />
      case "costs":
        return <CostTracking />
      case "development":
        return <ConsultantDevelopment />
      case "settings":
        return <Settings />
      default:
        return <ExecutiveOverview />
    }
  }

  return (
    <div className="flex h-screen bg-background">
      <Sidebar currentPage={currentPage} onPageChange={setCurrentPage} />
      <div className="flex flex-col flex-1 overflow-hidden">
        <Header currentPage={currentPage} />
        <main className="flex-1 overflow-auto">{renderPage()}</main>
      </div>
    </div>
  )
}
