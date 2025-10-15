"use client"

import { useTranslation } from "react-i18next"
import { ProtectedRoute } from "@/components/protected-route"
import { Header } from "@/components/header"
import { useAuth } from "@/lib/auth-context"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Calendar, Users, FileText, Clock, Bell } from "lucide-react"
import Link from "next/link"
import { mockAppointments } from "@/lib/mock-data"

export default function DoctorDashboardPage() {
  const { t } = useTranslation()
  const { user, logout } = useAuth()

  const todayAppointments = mockAppointments.filter((apt) => apt.status === "confirmed")

  return (
    <ProtectedRoute allowedRoles={["doctor"]}>
      <div className="min-h-screen flex flex-col">
        <Header />

        <main className="flex-1 container py-8">
          {/* Welcome Section */}
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-3xl font-bold text-balance">Bonjour, Dr. {user?.name} 👨‍⚕️</h1>
              <p className="text-muted-foreground mt-1">Bienvenue sur votre espace médecin</p>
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
                <CardTitle className="text-sm font-medium">Rendez-vous aujourd'hui</CardTitle>
                <Calendar className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{todayAppointments.length}</div>
                <p className="text-xs text-muted-foreground">+2 par rapport à hier</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Patients actifs</CardTitle>
                <Users className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">142</div>
                <p className="text-xs text-muted-foreground">+12 ce mois-ci</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Ordonnances créées</CardTitle>
                <FileText className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">28</div>
                <p className="text-xs text-muted-foreground">Cette semaine</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Temps moyen</CardTitle>
                <Clock className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">25 min</div>
                <p className="text-xs text-muted-foreground">Par consultation</p>
              </CardContent>
            </Card>
          </div>

          {/* Quick Actions */}
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 mb-8">
            <Card className="hover:border-primary/50 transition-colors cursor-pointer" asChild>
              <Link href="/doctor/schedule">
                <CardHeader>
                  <Calendar className="h-8 w-8 text-primary mb-2" />
                  <CardTitle>Mon agenda</CardTitle>
                  <CardDescription>Gérer mes disponibilités et rendez-vous</CardDescription>
                </CardHeader>
              </Link>
            </Card>

            <Card className="hover:border-primary/50 transition-colors cursor-pointer" asChild>
              <Link href="/doctor/patients">
                <CardHeader>
                  <Users className="h-8 w-8 text-primary mb-2" />
                  <CardTitle>Mes patients</CardTitle>
                  <CardDescription>Accéder aux dossiers médicaux</CardDescription>
                </CardHeader>
              </Link>
            </Card>

            <Card className="hover:border-primary/50 transition-colors cursor-pointer" asChild>
              <Link href="/doctor/prescriptions/new">
                <CardHeader>
                  <FileText className="h-8 w-8 text-primary mb-2" />
                  <CardTitle>Nouvelle ordonnance</CardTitle>
                  <CardDescription>Créer une prescription médicale</CardDescription>
                </CardHeader>
              </Link>
            </Card>
          </div>

          {/* Today's Schedule */}
          <Card>
            <CardHeader>
              <CardTitle>Agenda du jour</CardTitle>
              <CardDescription>Vos consultations prévues aujourd'hui</CardDescription>
            </CardHeader>
            <CardContent>
              {todayAppointments.length > 0 ? (
                <div className="space-y-4">
                  {todayAppointments.map((apt) => (
                    <div key={apt.id} className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="space-y-1">
                        <p className="font-medium">Patient #{apt.id}</p>
                        <p className="text-sm text-muted-foreground">{apt.specialty}</p>
                        <p className="text-sm text-primary">{apt.time}</p>
                      </div>
                      <Button size="sm" asChild>
                        <Link href={`/doctor/consultation/${apt.id}`}>Voir le dossier</Link>
                      </Button>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-center text-muted-foreground py-8">Aucun rendez-vous prévu aujourd'hui</p>
              )}
            </CardContent>
          </Card>
        </main>
      </div>
    </ProtectedRoute>
  )
}
