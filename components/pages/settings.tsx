"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Bell, Lock, Users, Download } from "lucide-react"

export default function Settings() {
  return (
    <div className="p-8 space-y-6 bg-background">
      <div>
        <h2 className="text-3xl font-bold text-foreground mb-2">Settings</h2>
        <p className="text-muted-foreground">Manage your dashboard and account preferences</p>
      </div>

      <div className="space-y-6 max-w-2xl">
        {/* Notifications */}
        <Card className="bg-card border-border">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-foreground">
              <Bell size={20} />
              Notification Preferences
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {["Email Alerts", "Project Updates", "Team Communications", "Weekly Reports"].map((pref) => (
              <div key={pref} className="flex items-center justify-between">
                <label className="text-foreground">{pref}</label>
                <input type="checkbox" defaultChecked className="w-4 h-4" />
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Security */}
        <Card className="bg-card border-border">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-foreground">
              <Lock size={20} />
              Security Settings
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <button className="w-full px-4 py-2 bg-input border border-border rounded-lg hover:bg-border transition-colors text-left text-foreground">
              Change Password
            </button>
            <button className="w-full px-4 py-2 bg-input border border-border rounded-lg hover:bg-border transition-colors text-left text-foreground">
              Enable Two-Factor Authentication
            </button>
          </CardContent>
        </Card>

        {/* Team Management */}
        <Card className="bg-card border-border">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-foreground">
              <Users size={20} />
              Team Management
            </CardTitle>
          </CardHeader>
          <CardContent>
            <button className="w-full px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:opacity-90 transition-opacity font-medium">
              Manage Team Members
            </button>
          </CardContent>
        </Card>

        {/* Data & Export */}
        <Card className="bg-card border-border">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-foreground">
              <Download size={20} />
              Data & Export
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <button className="w-full px-4 py-2 bg-input border border-border rounded-lg hover:bg-border transition-colors text-left text-foreground">
              Export Dashboard Data (CSV)
            </button>
            <button className="w-full px-4 py-2 bg-input border border-border rounded-lg hover:bg-border transition-colors text-left text-foreground">
              Download Reports (PDF)
            </button>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
