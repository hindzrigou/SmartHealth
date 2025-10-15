"use client"

import { useTranslation } from "react-i18next"
import { ProtectedRoute } from "@/components/protected-route"
import { Header } from "@/components/header"
import { useAuth } from "@/lib/auth-context"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Calendar, FileText, Pill, MessageSquare, User, Bell } from "lucide-react"
import Link from "next/link"
import { mockAppointments, mockPrescriptions } from "@/lib/mock-data"

export default function PatientDashboardPage() {
  const { t } = useTranslation()
  const { user, logout } = useAuth()

  const upcomingAppointments = mockAppointments.filter((apt) => apt.status !== "cancelled").slice(0, 2)

  return (
    <ProtectedRoute allowedRoles={["patient"]}>
      <div className="min-h-screen flex flex-col">
        <Header />

        <main className="flex-1 container py-8">
          {/* Welcome Section */}
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-3xl font-bold text-balance">Bonjour, {user?.name} 👋</h1>
              <p className="text-muted-foreground mt-1">Bienvenue sur votre tableau de bord patient</p>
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

          {/* Quick Actions */}
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4 mb-8">
            <Card className="hover:border-primary/50 transition-colors cursor-pointer" asChild>
              <Link href="/patient/find-doctor">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Trouver un médecin</CardTitle>
                  <User className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <p className="text-xs text-muted-foreground">Rechercher et prendre RDV</p>
                </CardContent>
              </Link>
            </Card>

            <Card className="hover:border-primary/50 transition-colors cursor-pointer" asChild>
              <Link href="/patient/appointments">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Mes rendez-vous</CardTitle>
                  <Calendar className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <p className="text-2xl font-bold">{upcomingAppointments.length}</p>
                  <p className="text-xs text-muted-foreground">À venir</p>
                </CardContent>
              </Link>
            </Card>

            <Card className="hover:border-primary/50 transition-colors cursor-pointer" asChild>
              <Link href="/patient/medical-record">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Dossier médical</CardTitle>
                  <FileText className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <p className="text-xs text-muted-foreground">Accéder à mon historique</p>
                </CardContent>
              </Link>
            </Card>

            <Card className="hover:border-primary/50 transition-colors cursor-pointer" asChild>
              <Link href="/patient/chatbot">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Assistant IA</CardTitle>
                  <MessageSquare className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <p className="text-xs text-muted-foreground">Disponible 24/7</p>
                </CardContent>
              </Link>
            </Card>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {/* Upcoming Appointments */}
            <Card>
              <CardHeader>
                <CardTitle>Prochains rendez-vous</CardTitle>
                <CardDescription>Vos consultations à venir</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {upcomingAppointments.length > 0 ? (
                  upcomingAppointments.map((apt) => (
                    <div key={apt.id} className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="space-y-1">
                        <p className="font-medium">{apt.doctorName}</p>
                        <p className="text-sm text-muted-foreground">{apt.specialty}</p>
                        <p className="text-sm text-primary">
                          {new Date(apt.date).toLocaleDateString("fr-FR")} à {apt.time}
                        </p>
                      </div>
                      <div
                        className={`px-3 py-1 rounded-full text-xs ${
                          apt.status === "confirmed"
                            ? "bg-accent/20 text-accent-foreground"
                            : "bg-muted text-muted-foreground"
                        }`}
                      >
                        {apt.status === "confirmed" ? "Confirmé" : "En attente"}
                      </div>
                    </div>
                  ))
                ) : (
                  <p className="text-center text-muted-foreground py-8">Aucun rendez-vous à venir</p>
                )}
                <Button variant="outline" className="w-full bg-transparent" asChild>
                  <Link href="/patient/appointments">Voir tous les rendez-vous</Link>
                </Button>
              </CardContent>
            </Card>

            {/* Recent Prescriptions */}
            <Card>
              <CardHeader>
                <CardTitle>Ordonnances récentes</CardTitle>
                <CardDescription>Vos prescriptions médicales</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {mockPrescriptions.slice(0, 2).map((prescription) => (
                  <div key={prescription.id} className="p-4 border rounded-lg space-y-2">
                    <div className="flex items-center justify-between">
                      <p className="font-medium">{prescription.doctorName}</p>
                      <Pill className="h-4 w-4 text-muted-foreground" />
                    </div>
                    <p className="text-sm text-muted-foreground">
                      {new Date(prescription.date).toLocaleDateString("fr-FR")}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {prescription.medications.map((med, idx) => (
                        <span key={idx} className="text-xs bg-muted px-2 py-1 rounded">
                          {med}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
                <Button variant="outline" className="w-full bg-transparent" asChild>
                  <Link href="/patient/prescriptions">Voir toutes les ordonnances</Link>
                </Button>
              </CardContent>
            </Card>
          </div>
        </main>
      </div>
    </ProtectedRoute>
  )
}
