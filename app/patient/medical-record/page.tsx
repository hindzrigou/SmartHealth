"use client"

import { useTranslation } from "react-i18next"
import { ProtectedRoute } from "@/components/protected-route"
import { Header } from "@/components/header"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Pill, FlaskConical, ArrowLeft, Download } from "lucide-react"
import Link from "next/link"
import { mockPrescriptions, mockLabResults } from "@/lib/mock-data"

export default function MedicalRecordPage() {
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

          <div className="mb-8">
            <h1 className="text-3xl font-bold mb-2 text-balance">{t("patient.medicalRecord")}</h1>
            <p className="text-muted-foreground">Accédez à votre historique médical complet</p>
          </div>

          <Tabs defaultValue="prescriptions" className="space-y-6">
            <TabsList className="grid w-full max-w-md grid-cols-2">
              <TabsTrigger value="prescriptions">
                <Pill className="h-4 w-4 mr-2" />
                Ordonnances
              </TabsTrigger>
              <TabsTrigger value="results">
                <FlaskConical className="h-4 w-4 mr-2" />
                Résultats
              </TabsTrigger>
            </TabsList>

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
                    <div className="flex gap-2">
                      <Button variant="outline" size="sm">
                        <Download className="h-4 w-4 mr-2" />
                        Télécharger
                      </Button>
                      {prescription.status === "active" && <Button size="sm">Envoyer à la pharmacie</Button>}
                    </div>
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
