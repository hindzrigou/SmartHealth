"use client"

import { useTranslation } from "react-i18next"
import { ProtectedRoute } from "@/components/protected-route"
import { Header } from "@/components/header"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ArrowLeft, Download, Send } from "lucide-react"
import Link from "next/link"
import { mockPrescriptions } from "@/lib/mock-data"

export default function PrescriptionsPage() {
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
            <h1 className="text-3xl font-bold mb-2 text-balance">{t("patient.prescriptions")}</h1>
            <p className="text-muted-foreground">Gérez vos ordonnances médicales</p>
          </div>

          <div className="space-y-4">
            {mockPrescriptions.map((prescription) => (
              <Card key={prescription.id}>
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div>
                      <CardTitle>{prescription.doctorName}</CardTitle>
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
                    <p className="text-sm font-medium mb-2">Médicaments :</p>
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
                    {prescription.status === "active" && (
                      <Button size="sm">
                        <Send className="h-4 w-4 mr-2" />
                        Envoyer à la pharmacie
                      </Button>
                    )}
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
