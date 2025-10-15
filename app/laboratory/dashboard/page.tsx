"use client"

import { useTranslation } from "react-i18next"
import { ProtectedRoute } from "@/components/protected-route"
import { Header } from "@/components/header"
import { useAuth } from "@/lib/auth-context"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { FlaskConical, Upload, Clock, CheckCircle2, Bell, TrendingUp } from "lucide-react"
import Link from "next/link"

const mockTests = [
  {
    id: "1",
    patientName: "Marie Dubois",
    type: "Prise de sang complète",
    status: "pending",
    date: "2025-10-15",
    priority: "normal",
  },
  {
    id: "2",
    patientName: "Pierre Martin",
    type: "Analyse d'urine",
    status: "in-progress",
    date: "2025-10-15",
    priority: "urgent",
  },
  {
    id: "3",
    patientName: "Sophie Laurent",
    type: "Radiographie thoracique",
    status: "completed",
    date: "2025-10-14",
    priority: "normal",
  },
]

export default function LaboratoryDashboardPage() {
  const { t } = useTranslation()
  const { user, logout } = useAuth()

  const pendingTests = mockTests.filter((test) => test.status === "pending")
  const inProgressTests = mockTests.filter((test) => test.status === "in-progress")
  const completedToday = mockTests.filter((test) => test.status === "completed" && test.date === "2025-10-14")

  return (
    <ProtectedRoute allowedRoles={["laboratory"]}>
      <div className="min-h-screen flex flex-col">
        <Header />

        <main className="flex-1 container py-8">
          {/* Welcome Section */}
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-3xl font-bold text-balance">Laboratoire {user?.name}</h1>
              <p className="text-muted-foreground mt-1">Gestion des analyses et résultats</p>
            </div>
            <div className="flex items-center gap-4">
              <Button variant="outline" size="icon">
                <Bell className="h-5 w-5" />
              </Button>
              <Button variant="outline" onClick={logout}>
                Déconnexion
              </Button>
            </div>
          </div>

          {/* Stats Cards */}
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4 mb-8">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Tests en attente</CardTitle>
                <Clock className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{pendingTests.length}</div>
                <p className="text-xs text-muted-foreground">À traiter</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">En cours</CardTitle>
                <FlaskConical className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{inProgressTests.length}</div>
                <p className="text-xs text-muted-foreground">En analyse</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Terminés aujourd'hui</CardTitle>
                <CheckCircle2 className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{completedToday.length}</div>
                <p className="text-xs text-muted-foreground">Résultats envoyés</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Tests ce mois</CardTitle>
                <TrendingUp className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">156</div>
                <p className="text-xs text-muted-foreground">+12% vs mois dernier</p>
              </CardContent>
            </Card>
          </div>

          {/* Quick Actions */}
          <div className="grid gap-4 md:grid-cols-3 mb-8">
            <Card className="hover:border-primary/50 transition-colors cursor-pointer" asChild>
              <Link href="/laboratory/tests">
                <CardHeader>
                  <FlaskConical className="h-8 w-8 text-primary mb-2" />
                  <CardTitle>Tests</CardTitle>
                  <CardDescription>Gérer les analyses en cours</CardDescription>
                </CardHeader>
              </Link>
            </Card>

            <Card className="hover:border-primary/50 transition-colors cursor-pointer" asChild>
              <Link href="/laboratory/upload">
                <CardHeader>
                  <Upload className="h-8 w-8 text-primary mb-2" />
                  <CardTitle>Upload résultats</CardTitle>
                  <CardDescription>Téléverser les résultats d'analyse</CardDescription>
                </CardHeader>
              </Link>
            </Card>

            <Card className="hover:border-primary/50 transition-colors cursor-pointer" asChild>
              <Link href="/laboratory/history">
                <CardHeader>
                  <CheckCircle2 className="h-8 w-8 text-primary mb-2" />
                  <CardTitle>Historique</CardTitle>
                  <CardDescription>Consulter les tests terminés</CardDescription>
                </CardHeader>
              </Link>
            </Card>
          </div>

          {/* Recent Tests */}
          <Card>
            <CardHeader>
              <CardTitle>Tests récents</CardTitle>
              <CardDescription>Analyses en cours et à traiter</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {mockTests.map((test) => (
                  <div key={test.id} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="space-y-1 flex-1">
                      <div className="flex items-center gap-2">
                        <p className="font-medium">{test.patientName}</p>
                        {test.priority === "urgent" && <Badge variant="destructive">Urgent</Badge>}
                      </div>
                      <p className="text-sm text-muted-foreground">{test.type}</p>
                      <p className="text-xs text-muted-foreground">{new Date(test.date).toLocaleDateString("fr-FR")}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge
                        variant={
                          test.status === "pending"
                            ? "secondary"
                            : test.status === "in-progress"
                              ? "default"
                              : "outline"
                        }
                      >
                        {test.status === "pending"
                          ? "En attente"
                          : test.status === "in-progress"
                            ? "En cours"
                            : "Terminé"}
                      </Badge>
                      <Button size="sm" asChild>
                        <Link href={`/laboratory/tests/${test.id}`}>Détails</Link>
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </main>
      </div>
    </ProtectedRoute>
  )
}
