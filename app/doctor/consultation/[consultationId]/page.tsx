"use client"

import { useState } from "react"
import { useParams, useRouter } from "next/navigation"
import { useTranslation } from "react-i18next"
import { ProtectedRoute } from "@/components/protected-route"
import { Header } from "@/components/header"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { ArrowLeft, Sparkles, Save } from "lucide-react"
import Link from "next/link"

export default function ConsultationPage() {
  const { t } = useTranslation()
  const params = useParams()
  const router = useRouter()
  const [notes, setNotes] = useState("")
  const [aiSuggestion, setAiSuggestion] = useState("")
  const [isGenerating, setIsGenerating] = useState(false)

  const handleAIAssist = () => {
    setIsGenerating(true)
    // Mock AI generation
    setTimeout(() => {
      setAiSuggestion(
        "Basé sur les symptômes décrits (fatigue, maux de tête), je suggère:\n\n" +
          "1. Vérifier la tension artérielle\n" +
          "2. Prescrire des analyses sanguines (NFS, glycémie)\n" +
          "3. Recommander du repos et une hydratation adéquate\n" +
          "4. Suivi dans 1 semaine si les symptômes persistent",
      )
      setIsGenerating(false)
    }, 2000)
  }

  const handleSave = () => {
    // Save consultation notes
    router.push("/doctor/dashboard")
  }

  return (
    <ProtectedRoute allowedRoles={["doctor"]}>
      <div className="min-h-screen flex flex-col">
        <Header />

        <main className="flex-1 container py-8">
          <div className="max-w-4xl mx-auto">
            <div className="mb-6">
              <Button variant="ghost" asChild>
                <Link href="/doctor/dashboard">
                  <ArrowLeft className="h-4 w-4 mr-2" />
                  Retour au tableau de bord
                </Link>
              </Button>
            </div>

            <div className="mb-8">
              <h1 className="text-3xl font-bold mb-2 text-balance">Consultation</h1>
              <p className="text-muted-foreground">Patient #{params.consultationId}</p>
            </div>

            <div className="space-y-6">
              {/* Patient Quick Info */}
              <Card>
                <CardHeader>
                  <CardTitle>Informations patient</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid gap-4 md:grid-cols-3">
                    <div>
                      <p className="text-sm text-muted-foreground">Nom</p>
                      <p className="font-medium">Marie Dubois</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Âge</p>
                      <p className="font-medium">45 ans</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Allergies</p>
                      <p className="font-medium text-destructive">Pénicilline</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Consultation Notes */}
              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle>Notes de consultation</CardTitle>
                      <CardDescription>Enregistrez vos observations et recommandations</CardDescription>
                    </div>
                    <Button variant="outline" onClick={handleAIAssist} disabled={isGenerating}>
                      <Sparkles className="h-4 w-4 mr-2" />
                      {isGenerating ? "Génération..." : "Assistant IA"}
                    </Button>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="notes">Notes</Label>
                    <Textarea
                      id="notes"
                      placeholder="Symptômes, diagnostic, traitement recommandé..."
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      rows={8}
                    />
                  </div>

                  {aiSuggestion && (
                    <Alert className="border-primary/50 bg-primary/5">
                      <Sparkles className="h-4 w-4 text-primary" />
                      <AlertDescription>
                        <p className="font-medium mb-2">Suggestions de l'assistant IA :</p>
                        <pre className="text-sm whitespace-pre-wrap">{aiSuggestion}</pre>
                      </AlertDescription>
                    </Alert>
                  )}
                </CardContent>
              </Card>

              {/* Quick Actions */}
              <div className="grid gap-4 md:grid-cols-2">
                <Card className="hover:border-primary/50 transition-colors cursor-pointer" asChild>
                  <Link href="/doctor/prescriptions/new">
                    <CardHeader>
                      <CardTitle className="text-lg">Créer une ordonnance</CardTitle>
                      <CardDescription>Prescrire des médicaments pour ce patient</CardDescription>
                    </CardHeader>
                  </Link>
                </Card>

                <Card className="hover:border-primary/50 transition-colors cursor-pointer" asChild>
                  <Link href={`/doctor/patients/${params.consultationId}`}>
                    <CardHeader>
                      <CardTitle className="text-lg">Voir le dossier complet</CardTitle>
                      <CardDescription>Accéder à l'historique médical</CardDescription>
                    </CardHeader>
                  </Link>
                </Card>
              </div>

              {/* Save Button */}
              <div className="flex gap-4">
                <Button size="lg" className="flex-1" onClick={handleSave}>
                  <Save className="h-4 w-4 mr-2" />
                  Enregistrer la consultation
                </Button>
                <Button variant="outline" size="lg" asChild>
                  <Link href="/doctor/dashboard">Annuler</Link>
                </Button>
              </div>
            </div>
          </div>
        </main>
      </div>
    </ProtectedRoute>
  )
}
