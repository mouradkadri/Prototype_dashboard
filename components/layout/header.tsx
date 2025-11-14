"use client"

import { Bell, Search, User, Sun, Moon } from "lucide-react"
import { useTheme } from "@/hooks/use-theme"

interface HeaderProps {
  currentPage: string
}

const pageNames: Record<string, string> = {
  overview: "Executive Overview",
  portfolio: "Project Portfolio",
  team: "Team Performance",
  financial: "Financial Analytics",
  clients: "Client Insights",
  development: "Consultant Development",
  settings: "Settings",
}

export default function Header({ currentPage }: HeaderProps) {
  const { theme, toggleTheme } = useTheme()

  return (
    <header className="bg-card border-b border-border px-8 py-4 flex items-center justify-between">
      <div>
        <h2 className="text-2xl font-bold text-foreground">{pageNames[currentPage] || "Dashboard"}</h2>
        <p className="text-sm text-muted-foreground mt-1">Welcome to MyAiPathways Intelligence Hub</p>
      </div>

      <div className="flex items-center gap-4">
        <div className="relative hidden md:block">
          <Search size={18} className="absolute left-3 top-2.5 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search..."
            className="pl-10 pr-4 py-2 bg-input border border-border rounded-lg text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
          />
        </div>
        <button
          onClick={toggleTheme}
          className="p-2 hover:bg-input rounded-lg transition-colors"
          aria-label="Toggle theme"
        >
          {theme === "dark" ? (
            <Sun size={20} className="text-foreground" />
          ) : (
            <Moon size={20} className="text-foreground" />
          )}
        </button>
        <button className="p-2 hover:bg-input rounded-lg transition-colors relative">
          <Bell size={20} className="text-foreground" />
          <span className="absolute top-1 right-1 w-2 h-2 bg-secondary rounded-full"></span>
        </button>
        <button className="w-10 h-10 rounded-lg bg-input flex items-center justify-center hover:bg-border transition-colors">
          <User size={20} className="text-foreground" />
        </button>
      </div>
    </header>
  )
}
