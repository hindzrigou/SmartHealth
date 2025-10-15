"use client"

import { useAuth } from "@/lib/auth-context"
import { ProtectedRoute } from "@/components/protected-route"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Users,
  UserCheck,
  Building2,
  FlaskConical,
  Activity,
  TrendingUp,
  AlertCircle,
  CheckCircle,
  Calendar,
  FileText,
  DollarSign,
} from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"

export default function AdminDashboard() {
  const { user } = useAuth()

  const stats = [
    {
      title: "Total Users",
      value: "12,458",
      change: "+12.5%",
      icon: Users,
      color: "text-blue-600",
      bgColor: "bg-blue-100",
      details: "Patients: 11,234 | Others: 1,224",
    },
    {
      title: "Active Doctors",
      value: "342",
      change: "+8.2%",
      icon: UserCheck,
      color: "text-teal-600",
      bgColor: "bg-teal-100",
      details: "Verified: 320 | Pending: 22",
    },
    {
      title: "Pharmacies",
      value: "89",
      change: "+3.1%",
      icon: Building2,
      color: "text-green-600",
      bgColor: "bg-green-100",
      details: "Active: 85 | Pending: 4",
    },
    {
      title: "Laboratories",
      value: "45",
      change: "+5.4%",
      icon: FlaskConical,
      color: "text-purple-600",
      bgColor: "bg-purple-100",
      details: "Active: 43 | Pending: 2",
    },
  ]

  const platformStats = [
    {
      title: "Total Appointments",
      value: "8,234",
      period: "This Month",
      icon: Calendar,
      color: "text-blue-600",
      bgColor: "bg-blue-50",
    },
    {
      title: "Prescriptions Issued",
      value: "15,678",
      period: "This Month",
      icon: FileText,
      color: "text-teal-600",
      bgColor: "bg-teal-50",
    },
    {
      title: "Lab Tests Completed",
      value: "4,521",
      period: "This Month",
      icon: FlaskConical,
      color: "text-purple-600",
      bgColor: "bg-purple-50",
    },
    {
      title: "Revenue Generated",
      value: "€245,890",
      period: "This Month",
      icon: DollarSign,
      color: "text-green-600",
      bgColor: "bg-green-50",
    },
  ]

  const recentActivity = [
    {
      id: 1,
      type: "user",
      action: "New patient registered",
      user: "Marie Dubois",
      time: "5 min ago",
      status: "success",
    },
    {
      id: 2,
      type: "doctor",
      action: "Doctor verification pending",
      user: "Dr. Ahmed Hassan",
      time: "12 min ago",
      status: "pending",
    },
    {
      id: 3,
      type: "pharmacy",
      action: "Pharmacy approved",
      user: "Pharmacie Centrale",
      time: "1 hour ago",
      status: "success",
    },
    { id: 4, type: "lab", action: "Lab test uploaded", user: "Lab BioMed", time: "2 hours ago", status: "success" },
    {
      id: 5,
      type: "system",
      action: "System backup completed",
      user: "System",
      time: "3 hours ago",
      status: "success",
    },
  ]

  const pendingApprovals = [
    { id: 1, type: "doctor", name: "Dr. Sophie Martin", specialty: "Cardiology", date: "2024-01-15" },
    { id: 2, type: "pharmacy", name: "Pharmacie du Centre", location: "Paris", date: "2024-01-14" },
    { id: 3, type: "lab", name: "Laboratoire Santé Plus", location: "Lyon", date: "2024-01-13" },
  ]

  return (
    <ProtectedRoute allowedRoles={["admin"]}>
      <div className="border-b bg-white shadow-sm">
        <div className="px-8 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-slate-900">Admin Dashboard</h1>
              <p className="text-slate-600 mt-1">Welcome back, {user?.name}</p>
            </div>
            <div className="flex items-center gap-2">
              <div className="px-3 py-1 bg-yellow-100 text-yellow-800 rounded-full text-sm font-medium">
                Administrator
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="p-8">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4 mb-8">
          {stats.map((stat) => (
            <Card key={stat.title} className="border-0 shadow-md">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <p className="text-sm font-medium text-slate-600">{stat.title}</p>
                    <p className="text-3xl font-bold mt-2 text-slate-900">{stat.value}</p>
                    <p className="text-sm text-green-600 mt-1 flex items-center gap-1">
                      <TrendingUp className="h-4 w-4" />
                      {stat.change}
                    </p>
                  </div>
                  <div className={`${stat.bgColor} p-3 rounded-lg`}>
                    <stat.icon className={`h-6 w-6 ${stat.color}`} />
                  </div>
                </div>
                <p className="text-xs text-slate-500 border-t pt-2">{stat.details}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        <Card className="border-0 shadow-md mb-8">
          <CardHeader>
            <CardTitle>Platform Statistics</CardTitle>
            <CardDescription>Comprehensive data from all platform actors</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
              {platformStats.map((stat) => (
                <div key={stat.title} className={`${stat.bgColor} p-4 rounded-lg`}>
                  <div className="flex items-center gap-3 mb-2">
                    <stat.icon className={`h-5 w-5 ${stat.color}`} />
                    <p className="text-sm font-medium text-slate-700">{stat.title}</p>
                  </div>
                  <p className="text-2xl font-bold text-slate-900">{stat.value}</p>
                  <p className="text-xs text-slate-600 mt-1">{stat.period}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <div className="grid gap-6 lg:grid-cols-2">
          <Card className="border-0 shadow-md">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Activity className="h-5 w-5 text-slate-700" />
                Recent Activity
              </CardTitle>
              <CardDescription>Latest platform activities and events</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentActivity.map((activity) => (
                  <div key={activity.id} className="flex items-start gap-4 pb-4 border-b last:border-0">
                    <div
                      className={`p-2 rounded-lg ${activity.status === "success" ? "bg-green-100" : "bg-yellow-100"}`}
                    >
                      {activity.status === "success" ? (
                        <CheckCircle className="h-4 w-4 text-green-600" />
                      ) : (
                        <AlertCircle className="h-4 w-4 text-yellow-600" />
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-slate-900">{activity.action}</p>
                      <p className="text-sm text-slate-600">{activity.user}</p>
                      <p className="text-xs text-slate-500 mt-1">{activity.time}</p>
                    </div>
                  </div>
                ))}
              </div>
              <Button variant="outline" className="w-full mt-4 bg-transparent" asChild>
                <Link href="/admin/activity">View All Activity</Link>
              </Button>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-md">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <AlertCircle className="h-5 w-5 text-yellow-600" />
                Pending Approvals
              </CardTitle>
              <CardDescription>Items requiring your attention</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {pendingApprovals.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center justify-between p-4 bg-yellow-50 border border-yellow-200 rounded-lg"
                  >
                    <div>
                      <p className="font-medium text-slate-900">{item.name}</p>
                      <p className="text-sm text-slate-600">
                        {item.type === "doctor" ? item.specialty : item.location}
                      </p>
                      <p className="text-xs text-slate-500 mt-1">Submitted: {item.date}</p>
                    </div>
                    <Button size="sm" className="bg-yellow-600 hover:bg-yellow-700" asChild>
                      <Link href={`/admin/${item.type}s/${item.id}`}>Review</Link>
                    </Button>
                  </div>
                ))}
              </div>
              <Button variant="outline" className="w-full mt-4 bg-transparent" asChild>
                <Link href="/admin/approvals">View All Pending</Link>
              </Button>
            </CardContent>
          </Card>
        </div>

        <Card className="mt-6 border-0 shadow-md">
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
            <CardDescription>Common administrative tasks</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
              <Button
                variant="outline"
                className="h-auto py-6 flex-col gap-2 hover:bg-slate-100 bg-transparent"
                asChild
              >
                <Link href="/admin/users">
                  <Users className="h-8 w-8 text-blue-600" />
                  <span className="font-semibold">Manage Users</span>
                </Link>
              </Button>
              <Button
                variant="outline"
                className="h-auto py-6 flex-col gap-2 hover:bg-slate-100 bg-transparent"
                asChild
              >
                <Link href="/admin/doctors">
                  <UserCheck className="h-8 w-8 text-teal-600" />
                  <span className="font-semibold">Manage Doctors</span>
                </Link>
              </Button>
              <Button
                variant="outline"
                className="h-auto py-6 flex-col gap-2 hover:bg-slate-100 bg-transparent"
                asChild
              >
                <Link href="/admin/pharmacies">
                  <Building2 className="h-8 w-8 text-green-600" />
                  <span className="font-semibold">Manage Pharmacies</span>
                </Link>
              </Button>
              <Button
                variant="outline"
                className="h-auto py-6 flex-col gap-2 hover:bg-slate-100 bg-transparent"
                asChild
              >
                <Link href="/admin/laboratories">
                  <FlaskConical className="h-8 w-8 text-purple-600" />
                  <span className="font-semibold">Manage Labs</span>
                </Link>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </ProtectedRoute>
  )
}
