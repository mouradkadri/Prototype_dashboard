"use client"

import {
  LayoutDashboard,
  FolderOpen,
  Users,
  TrendingUp,
  Users2,
  GraduationCap,
  Settings,
  DollarSign,
} from "lucide-react"

interface SidebarProps {
  currentPage: string
  onPageChange: (page: any) => void
}

export default function Sidebar({ currentPage, onPageChange }: SidebarProps) {
  const navItems = [
    { id: "overview", label: "Executive Overview", icon: LayoutDashboard },
    { id: "portfolio", label: "Project Portfolio", icon: FolderOpen },
    { id: "team", label: "Team Performance", icon: Users },
    { id: "financial", label: "Financial Analytics", icon: TrendingUp },
    { id: "clients", label: "Client Insights", icon: Users2 },
    { id: "costs", label: "Cost Tracking", icon: DollarSign },
    { id: "development", label: "Consultant Development", icon: GraduationCap },
    { id: "settings", label: "Settings", icon: Settings },
  ]

  return (
    <aside className="w-64 bg-sidebar border-r border-sidebar-border flex flex-col overflow-y-auto">
      <div className="p-6 border-b border-sidebar-border">
        <h1 className="text-xl font-bold text-sidebar-foreground flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
            <span className="text-white font-bold text-sm">AI</span>
          </div>
          MyAiPathways
        </h1>
        <p className="text-xs text-sidebar-accent-foreground mt-1">AI Consulting Platform</p>
      </div>

      <nav className="flex-1 p-4 space-y-2">
        {navItems.map((item) => {
          const Icon = item.icon
          const isActive = currentPage === item.id
          return (
            <button
              key={item.id}
              onClick={() => onPageChange(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                isActive
                  ? "bg-sidebar-primary text-sidebar-primary-foreground"
                  : "text-sidebar-foreground hover:bg-sidebar-accent"
              }`}
            >
              <Icon size={20} />
              <span className="text-sm font-medium">{item.label}</span>
            </button>
          )
        })}
      </nav>
    </aside>
  )
}
