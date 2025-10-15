"use client"

import { useTranslation } from "react-i18next"
import { ProtectedRoute } from "@/components/protected-route"
import { Header } from "@/components/header"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Calendar, Clock, ArrowLeft, X } from "lucide-react"
import Link from "next/link"
import { mockAppointments } from "@/lib/mock-data"

export default function AppointmentsPage() {
  const { t } = useTranslation()

  return (
    <ProtectedRoute allowedRoles={["patient"]}>
      <div className="min-h-screen flex flex-col">
        <Header />

        <main className="flex-1 container py-8">
          <div className="mb-6">
            <Button variant="ghost" asChild>
              <Link href="/patient/dashboard">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Retour au tableau de bord
              </Link>
            </Button>
          </div>

          <div className="mb-8 flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold mb-2 text-balance">{t("patient.appointments")}</h1>
              <p className="text-muted-foreground">Gérez vos consultations médicales</p>
            </div>
            <Button asChild>
              <Link href="/patient/find-doctor">
                <Calendar className="h-4 w-4 mr-2" />
                Nouveau rendez-vous
              </Link>
            </Button>
          </div>

          <div className="space-y-4">
            {mockAppointments.map((apt) => (
              <Card key={apt.id}>
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div>
                      <CardTitle>{apt.doctorName}</CardTitle>
                      <CardDescription>{apt.specialty}</CardDescription>
                    </div>
                    <Badge variant={apt.status === "confirmed" ? "default" : "secondary"}>
                      {apt.status === "confirmed" ? "Confirmé" : "En attente"}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div className="flex flex-col sm:flex-row gap-4 text-sm">
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <Calendar className="h-4 w-4" />
                        <span>{new Date(apt.date).toLocaleDateString("fr-FR")}</span>
                      </div>
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <Clock className="h-4 w-4" />
                        <span>{apt.time}</span>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Button variant="outline" size="sm">
                        Modifier
                      </Button>
                      <Button variant="outline" size="sm">
                        <X className="h-4 w-4 mr-1" />
                        Annuler
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </main>
      </div>
    </ProtectedRoute>
  )
}
