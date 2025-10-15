"use client"

import { useParams } from "next/navigation"
import { useTranslation } from "react-i18next"
import { ProtectedRoute } from "@/components/protected-route"
import { Header } from "@/components/header"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { ArrowLeft, User, FileText, FlaskConical, Calendar, Download } from "lucide-react"
import Link from "next/link"
import { mockPrescriptions, mockLabResults, mockAppointments } from "@/lib/mock-data"

export default function PatientEHRPage() {
  const { t } = useTranslation()
  const params = useParams()

  const patientInfo = {
    id: params.patientId,
    name: "Marie Dubois",
    age: 45,
    gender: "Féminin",
    bloodType: "A+",
    allergies: ["Pénicilline", "Arachides"],
    conditions: ["Hypertension", "Cholestérol élevé"],
  }

  return (
    <ProtectedRoute allowedRoles={["doctor"]}>
      <div className="min-h-screen flex flex-col">
        <Header />

        <main className="flex-1 container py-8">
          <div className="mb-6">
            <Button variant="ghost" asChild>
              <Link href="/doctor/patients">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Retour aux patients
              </Link>
            </Button>
          </div>

          {/* Patient Info Header */}
          <Card className="mb-6">
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-4">
                  <div className="h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center">
                    <User className="h-8 w-8 text-primary" />
                  </div>
                  <div>
                    <CardTitle className="text-2xl">{patientInfo.name}</CardTitle>
                    <CardDescription>
                      {patientInfo.age} ans • {patientInfo.gender} • Groupe sanguin: {patientInfo.bloodType}
                    </CardDescription>
                  </div>
                </div>
                <Button asChild>
                  <Link href={`/doctor/consultation/${patientInfo.id}`}>
                    <Calendar className="h-4 w-4 mr-2" />
                    Nouvelle consultation
                  </Link>
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 md:grid-cols-2">
                <div>
                  <p className="text-sm font-medium mb-2">Allergies</p>
                  <div className="flex flex-wrap gap-2">
                    {patientInfo.allergies.map((allergy, idx) => (
                      <Badge key={idx} variant="destructive">
                        {allergy}
                      </Badge>
                    ))}
                  </div>
                </div>
                <div>
                  <p className="text-sm font-medium mb-2">Conditions médicales</p>
                  <div className="flex flex-wrap gap-2">
                    {patientInfo.conditions.map((condition, idx) => (
                      <Badge key={idx} variant="secondary">
                        {condition}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Medical Records Tabs */}
          <Tabs defaultValue="history" className="space-y-6">
            <TabsList className="grid w-full max-w-2xl grid-cols-3">
              <TabsTrigger value="history">
                <Calendar className="h-4 w-4 mr-2" />
                Historique
              </TabsTrigger>
              <TabsTrigger value="prescriptions">
                <FileText className="h-4 w-4 mr-2" />
                Ordonnances
              </TabsTrigger>
              <TabsTrigger value="results">
                <FlaskConical className="h-4 w-4 mr-2" />
                Résultats
              </TabsTrigger>
            </TabsList>

            <TabsContent value="history" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle>Consultations récentes</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {mockAppointments.map((apt) => (
                    <div key={apt.id} className="p-4 border rounded-lg space-y-2">
                      <div className="flex items-center justify-between">
                        <p className="font-medium">{apt.doctorName}</p>
                        <Badge>{apt.status === "confirmed" ? "Confirmé" : "En attente"}</Badge>
                      </div>
                      <p className="text-sm text-muted-foreground">
                        {new Date(apt.date).toLocaleDateString("fr-FR")} à {apt.time}
                      </p>
                      <p className="text-sm">{apt.specialty}</p>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="prescriptions" className="space-y-4">
              {mockPrescriptions.map((prescription) => (
                <Card key={prescription.id}>
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div>
                        <CardTitle className="text-lg">{prescription.doctorName}</CardTitle>
                        <CardDescription>{new Date(prescription.date).toLocaleDateString("fr-FR")}</CardDescription>
                      </div>
                      <Badge
                        variant={
                          prescription.status === "active"
                            ? "default"
                            : prescription.status === "sent"
                              ? "secondary"
                              : "outline"
                        }
                      >
                        {prescription.status === "active"
                          ? "Active"
                          : prescription.status === "sent"
                            ? "Envoyée"
                            : "Livrée"}
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <p className="text-sm font-medium mb-2">Médicaments prescrits :</p>
                      <div className="flex flex-wrap gap-2">
                        {prescription.medications.map((med, idx) => (
                          <Badge key={idx} variant="secondary">
                            {med}
                          </Badge>
                        ))}
                      </div>
                    </div>
                    <Button variant="outline" size="sm">
                      <Download className="h-4 w-4 mr-2" />
                      Télécharger
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </TabsContent>

            <TabsContent value="results" className="space-y-4">
              {mockLabResults.map((result) => (
                <Card key={result.id}>
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div>
                        <CardTitle className="text-lg">{result.type}</CardTitle>
                        <CardDescription>{new Date(result.date).toLocaleDateString("fr-FR")}</CardDescription>
                      </div>
                      <Badge variant={result.status === "completed" ? "default" : "secondary"}>
                        {result.status === "completed" ? "Terminé" : "En attente"}
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <Button variant="outline" size="sm" disabled={!result.fileUrl}>
                      <Download className="h-4 w-4 mr-2" />
                      Télécharger les résultats
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </TabsContent>
          </Tabs>
        </main>
      </div>
    </ProtectedRoute>
  )
}
