"use client"

import { useState } from "react"
import { useTranslation } from "react-i18next"
import { ProtectedRoute } from "@/components/protected-route"
import { Header } from "@/components/header"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Calendar } from "@/components/ui/calendar"
import { ArrowLeft, Clock, Plus } from "lucide-react"
import Link from "next/link"
import { mockAppointments } from "@/lib/mock-data"
import { format } from "date-fns"
import { fr } from "date-fns/locale"

export default function DoctorSchedulePage() {
  const { t } = useTranslation()
  const [selectedDate, setSelectedDate] = useState<Date>(new Date())

  const todayAppointments = mockAppointments.filter((apt) => apt.status !== "cancelled")

  return (
    <ProtectedRoute allowedRoles={["doctor"]}>
      <div className="min-h-screen flex flex-col">
        <Header />

        <main className="flex-1 container py-8">
          <div className="mb-6">
            <Button variant="ghost" asChild>
              <Link href="/doctor/dashboard">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Retour au tableau de bord
              </Link>
            </Button>
          </div>

          <div className="mb-8 flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold mb-2 text-balance">{t("doctor.schedule")}</h1>
              <p className="text-muted-foreground">Gérez vos disponibilités et rendez-vous</p>
            </div>
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              Ajouter une disponibilité
            </Button>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {/* Calendar */}
            <Card>
              <CardHeader>
                <CardTitle>Calendrier</CardTitle>
                <CardDescription>Sélectionnez une date pour voir vos rendez-vous</CardDescription>
              </CardHeader>
              <CardContent>
                <Calendar
                  mode="single"
                  selected={selectedDate}
                  onSelect={(date) => date && setSelectedDate(date)}
                  className="rounded-md border"
                />
              </CardContent>
            </Card>

            {/* Appointments for selected date */}
            <Card>
              <CardHeader>
                <CardTitle>Rendez-vous du {format(selectedDate, "d MMMM yyyy", { locale: fr })}</CardTitle>
                <CardDescription>{todayAppointments.length} consultation(s) prévue(s)</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {todayAppointments.length > 0 ? (
                  todayAppointments.map((apt) => (
                    <div key={apt.id} className="p-4 border rounded-lg space-y-2">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <Clock className="h-4 w-4 text-muted-foreground" />
                          <span className="font-medium">{apt.time}</span>
                        </div>
                        <Badge variant={apt.status === "confirmed" ? "default" : "secondary"}>
                          {apt.status === "confirmed" ? "Confirmé" : "En attente"}
                        </Badge>
                      </div>
                      <p className="text-sm">Patient #{apt.id}</p>
                      <p className="text-sm text-muted-foreground">{apt.specialty}</p>
                      <Button size="sm" variant="outline" className="w-full bg-transparent" asChild>
                        <Link href={`/doctor/consultation/${apt.id}`}>Voir le dossier</Link>
                      </Button>
                    </div>
                  ))
                ) : (
                  <p className="text-center text-muted-foreground py-8">Aucun rendez-vous ce jour</p>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Availability Settings */}
          <Card className="mt-6">
            <CardHeader>
              <CardTitle>Mes disponibilités</CardTitle>
              <CardDescription>Configurez vos horaires de consultation</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {["Lundi", "Mardi", "Mercredi", "Jeudi", "Vendredi"].map((day) => (
                  <div key={day} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center gap-4">
                      <span className="font-medium w-24">{day}</span>
                      <Badge variant="secondary">09:00 - 12:00</Badge>
                      <Badge variant="secondary">14:00 - 18:00</Badge>
                    </div>
                    <Button variant="ghost" size="sm">
                      Modifier
                    </Button>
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
