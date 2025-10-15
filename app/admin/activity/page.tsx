"use client"

import { ProtectedRoute } from "@/components/protected-route"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Activity, User, UserCheck, Building2, FlaskConical, Settings, AlertCircle, CheckCircle } from "lucide-react"
import Link from "next/link"

export default function AdminActivityPage() {
  const activities = [
    {
      id: 1,
      type: "user",
      icon: User,
      action: "New patient registered",
      user: "Marie Dubois",
      email: "marie.dubois@email.com",
      time: "5 min ago",
      status: "success",
    },
    {
      id: 2,
      type: "doctor",
      icon: UserCheck,
      action: "Doctor verification pending",
      user: "Dr. Ahmed Hassan",
      email: "a.hassan@clinic.com",
      time: "12 min ago",
      status: "pending",
    },
    {
      id: 3,
      type: "pharmacy",
      icon: Building2,
      action: "Pharmacy approved",
      user: "Pharmacie Centrale",
      email: "contact@pharmacie-centrale.fr",
      time: "1 hour ago",
      status: "success",
    },
    {
      id: 4,
      type: "lab",
      icon: FlaskConical,
      action: "Lab test uploaded",
      user: "Lab BioMed",
      email: "info@biomed.fr",
      time: "2 hours ago",
      status: "success",
    },
    {
      id: 5,
      type: "system",
      icon: Settings,
      action: "System backup completed",
      user: "System",
      email: "system@smarthealth.com",
      time: "3 hours ago",
      status: "success",
    },
    {
      id: 6,
      type: "user",
      icon: User,
      action: "User account suspended",
      user: "Jean Dupont",
      email: "j.dupont@email.com",
      time: "4 hours ago",
      status: "warning",
    },
    {
      id: 7,
      type: "doctor",
      icon: UserCheck,
      action: "Doctor profile updated",
      user: "Dr. Sophie Bernard",
      email: "s.bernard@clinic.com",
      time: "5 hours ago",
      status: "success",
    },
    {
      id: 8,
      type: "pharmacy",
      icon: Building2,
      action: "New pharmacy application",
      user: "Pharmacie du Marché",
      email: "info@pharmacie-marche.fr",
      time: "6 hours ago",
      status: "pending",
    },
    {
      id: 9,
      type: "lab",
      icon: FlaskConical,
      action: "Lab results sent to patient",
      user: "Lab BioMed",
      email: "info@biomed.fr",
      time: "7 hours ago",
      status: "success",
    },
    {
      id: 10,
      type: "system",
      icon: Settings,
      action: "Security settings updated",
      user: "Admin",
      email: "admin@smarthealth.com",
      time: "8 hours ago",
      status: "success",
    },
  ]

  const getStatusColor = (status: string) => {
    switch (status) {
      case "success":
        return "bg-green-50 text-green-700 border-green-200"
      case "pending":
        return "bg-yellow-50 text-yellow-700 border-yellow-200"
      case "warning":
        return "bg-red-50 text-red-700 border-red-200"
      default:
        return "bg-gray-50 text-gray-700 border-gray-200"
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "success":
        return <CheckCircle className="h-4 w-4" />
      case "pending":
        return <AlertCircle className="h-4 w-4" />
      case "warning":
        return <AlertCircle className="h-4 w-4" />
      default:
        return <Activity className="h-4 w-4" />
    }
  }

  return (
    <ProtectedRoute allowedRoles={["admin"]}>
      <div className="min-h-screen bg-background">
        <div className="border-b bg-card">
          <div className="container mx-auto px-4 py-6">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-bold text-foreground">Activity Log</h1>
                <p className="text-muted-foreground mt-1">Monitor all platform activities</p>
              </div>
              <Button asChild>
                <Link href="/admin/dashboard">Back to Dashboard</Link>
              </Button>
            </div>
          </div>
        </div>

        <div className="container mx-auto px-4 py-8">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Activity className="h-5 w-5" />
                Recent Activity
              </CardTitle>
              <CardDescription>Complete log of platform activities and events</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {activities.map((activity) => (
                  <div
                    key={activity.id}
                    className={`flex items-start gap-4 p-4 rounded-lg border ${getStatusColor(activity.status)}`}
                  >
                    <div className="p-2 bg-white rounded-lg">
                      <activity.icon className="h-5 w-5" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <p className="font-medium text-foreground">{activity.action}</p>
                        <Badge variant="outline" className="text-xs">
                          {getStatusIcon(activity.status)}
                          <span className="ml-1">{activity.status}</span>
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground">{activity.user}</p>
                      <p className="text-xs text-muted-foreground">{activity.email}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-xs text-muted-foreground whitespace-nowrap">{activity.time}</p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="flex justify-center mt-6">
                <Button variant="outline">Load More Activities</Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </ProtectedRoute>
  )
}
