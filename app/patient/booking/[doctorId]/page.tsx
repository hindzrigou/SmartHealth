"use client"

import { useState } from "react"
import { useTranslation } from "react-i18next"
import { useParams, useRouter } from "next/navigation"
import { ProtectedRoute } from "@/components/protected-route"
import { Header } from "@/components/header"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Calendar } from "@/components/ui/calendar"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { ArrowLeft, CheckCircle2, Clock } from "lucide-react"
import Link from "next/link"
import { mockDoctors } from "@/lib/mock-data"
import { format } from "date-fns"
import { fr } from "date-fns/locale"

export default function BookingPage() {
  const { t } = useTranslation()
  const params = useParams()
  const router = useRouter()
  const [selectedDate, setSelectedDate] = useState<Date>()
  const [selectedTime, setSelectedTime] = useState<string>()
  const [customTime, setCustomTime] = useState<string>()
  const [showCustomTime, setShowCustomTime] = useState(false)
  const [isBooked, setIsBooked] = useState(false)

  const doctor = mockDoctors.find((d) => d.id === params.doctorId)

  if (!doctor) {
    return <div>Médecin non trouvé</div>
  }

  const timeSlots = ["09:00", "09:30", "10:00", "10:30", "11:00", "11:30", "14:00", "14:30", "15:00", "15:30", "16:00"]

  const handleBooking = () => {
    setIsBooked(true)
    setTimeout(() => {
      router.push("/patient/appointments")
    }, 2000)
  }

  return (
    <ProtectedRoute allowedRoles={["patient"]}>
      <div className="min-h-screen flex flex-col">
        <Header />

        <main className="flex-1 container py-8">
          <div className="max-w-4xl mx-auto">
            <div className="mb-6">
              <Button variant="ghost" asChild>
                <Link href="/patient/find-doctor">
                  <ArrowLeft className="h-4 w-4 mr-2" />
                  Retour à la recherche
                </Link>
              </Button>
            </div>

            {isBooked ? (
              <Card className="border-accent">
                <CardContent className="py-12 text-center space-y-4">
                  <div className="mx-auto h-16 w-16 rounded-full bg-accent/20 flex items-center justify-center">
                    <CheckCircle2 className="h-8 w-8 text-accent" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold mb-2">Rendez-vous confirmé !</h2>
                    <p className="text-muted-foreground">
                      Votre rendez-vous avec {doctor.name} a été confirmé pour le{" "}
                      {selectedDate && format(selectedDate, "d MMMM yyyy", { locale: fr })} à{" "}
                      {showCustomTime ? customTime : selectedTime}
                    </p>
                  </div>
                  <Button asChild>
                    <Link href="/patient/appointments">Voir mes rendez-vous</Link>
                  </Button>
                </CardContent>
              </Card>
            ) : (
              <>
                <div className="mb-8">
                  <h1 className="text-3xl font-bold mb-2 text-balance">Prendre rendez-vous</h1>
                  <p className="text-muted-foreground">
                    avec {doctor.name} - {doctor.specialty}
                  </p>
                </div>

                <div className="grid gap-6 md:grid-cols-2">
                  {/* Calendar */}
                  <Card>
                    <CardHeader>
                      <CardTitle>{t("booking.selectDate")}</CardTitle>
                      <CardDescription>Choisissez une date disponible</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <Calendar
                        mode="single"
                        selected={selectedDate}
                        onSelect={setSelectedDate}
                        disabled={(date) => date < new Date()}
                        className="rounded-md border"
                      />
                    </CardContent>
                  </Card>

                  {/* Time Slots */}
                  <Card>
                    <CardHeader>
                      <CardTitle>{t("booking.selectTime")}</CardTitle>
                      <CardDescription>Sélectionnez un créneau horaire</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      {!selectedDate ? (
                        <Alert>
                          <Clock className="h-4 w-4" />
                          <AlertDescription>Veuillez d'abord sélectionner une date</AlertDescription>
                        </Alert>
                      ) : (
                        <>
                          <div className="grid grid-cols-3 gap-2">
                            {timeSlots.map((time) => (
                              <Button
                                key={time}
                                variant={selectedTime === time && !showCustomTime ? "default" : "outline"}
                                onClick={() => {
                                  setSelectedTime(time)
                                  setShowCustomTime(false)
                                }}
                                className="w-full"
                              >
                                {time}
                              </Button>
                            ))}
                          </div>

                          <div className="relative">
                            <div className="absolute inset-0 flex items-center">
                              <span className="w-full border-t" />
                            </div>
                            <div className="relative flex justify-center text-xs uppercase">
                              <span className="bg-background px-2 text-muted-foreground">ou</span>
                            </div>
                          </div>

                          <div className="space-y-2">
                            <Button
                              variant={showCustomTime ? "default" : "outline"}
                              onClick={() => setShowCustomTime(!showCustomTime)}
                              className="w-full"
                            >
                              {t("booking.customTime")}
                            </Button>

                            {showCustomTime && (
                              <input
                                type="time"
                                className="w-full px-3 py-2 border rounded-md"
                                value={customTime}
                                onChange={(e) => setCustomTime(e.target.value)}
                                min="08:00"
                                max="19:00"
                              />
                            )}
                          </div>

                          <Button
                            className="w-full"
                            size="lg"
                            disabled={!selectedDate || (!selectedTime && !customTime)}
                            onClick={handleBooking}
                          >
                            {t("booking.confirmBooking")}
                          </Button>
                        </>
                      )}
                    </CardContent>
                  </Card>
                </div>
              </>
            )}
          </div>
        </main>
      </div>
    </ProtectedRoute>
  )
}
