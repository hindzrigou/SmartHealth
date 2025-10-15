"use client"

import type React from "react"

import { useState } from "react"
import { useTranslation } from "react-i18next"
import { useRouter } from "next/navigation"
import { ProtectedRoute } from "@/components/protected-route"
import { Header } from "@/components/header"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { ArrowLeft, Upload, CheckCircle2, FileText } from "lucide-react"
import Link from "next/link"

export default function UploadResultsPage() {
  const { t } = useTranslation()
  const router = useRouter()
  const [testId, setTestId] = useState("")
  const [notes, setNotes] = useState("")
  const [file, setFile] = useState<File | null>(null)
  const [isUploaded, setIsUploaded] = useState(false)

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0])
    }
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setIsUploaded(true)
    setTimeout(() => {
      router.push("/laboratory/dashboard")
    }, 2000)
  }

  return (
    <ProtectedRoute allowedRoles={["laboratory"]}>
      <div className="min-h-screen flex flex-col">
        <Header />

        <main className="flex-1 container py-8">
          <div className="max-w-4xl mx-auto">
            <div className="mb-6">
              <Button variant="ghost" asChild>
                <Link href="/laboratory/dashboard">
                  <ArrowLeft className="h-4 w-4 mr-2" />
                  Retour au tableau de bord
                </Link>
              </Button>
            </div>

            {isUploaded ? (
              <Card className="border-accent">
                <CardContent className="py-12 text-center space-y-4">
                  <div className="mx-auto h-16 w-16 rounded-full bg-accent/20 flex items-center justify-center">
                    <CheckCircle2 className="h-8 w-8 text-accent" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold mb-2">Résultats envoyés avec succès !</h2>
                    <p className="text-muted-foreground">Le patient et le médecin ont été notifiés automatiquement.</p>
                  </div>
                </CardContent>
              </Card>
            ) : (
              <>
                <div className="mb-8">
                  <h1 className="text-3xl font-bold mb-2 text-balance">Upload des résultats</h1>
                  <p className="text-muted-foreground">Téléverser les résultats d'analyse</p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Test Selection */}
                  <Card>
                    <CardHeader>
                      <CardTitle>Sélection du test</CardTitle>
                      <CardDescription>Choisissez le test pour lequel vous uploadez les résultats</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="space-y-2">
                        <Label htmlFor="test">Test</Label>
                        <Select value={testId} onValueChange={setTestId} required>
                          <SelectTrigger>
                            <SelectValue placeholder="Sélectionner un test" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="1">Marie Dubois - Prise de sang complète</SelectItem>
                            <SelectItem value="2">Pierre Martin - Analyse d'urine</SelectItem>
                            <SelectItem value="3">Sophie Laurent - Radiographie thoracique</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </CardContent>
                  </Card>

                  {/* File Upload */}
                  <Card>
                    <CardHeader>
                      <CardTitle>Fichier des résultats</CardTitle>
                      <CardDescription>Formats acceptés: PDF, JPEG, PNG (max 10MB)</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="space-y-2">
                        <Label htmlFor="file">Fichier</Label>
                        <div className="flex items-center gap-4">
                          <input
                            id="file"
                            type="file"
                            accept=".pdf,.jpg,.jpeg,.png"
                            onChange={handleFileChange}
                            className="flex-1 text-sm text-muted-foreground file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:font-medium file:bg-primary file:text-primary-foreground hover:file:bg-primary/90"
                            required
                          />
                          {file && (
                            <div className="flex items-center gap-2 text-sm text-muted-foreground">
                              <FileText className="h-4 w-4" />
                              {file.name}
                            </div>
                          )}
                        </div>
                      </div>

                      <Alert>
                        <AlertDescription>
                          Les fichiers seront automatiquement associés au dossier du patient et le médecin sera notifié.
                        </AlertDescription>
                      </Alert>
                    </CardContent>
                  </Card>

                  {/* Notes */}
                  <Card>
                    <CardHeader>
                      <CardTitle>Notes et observations</CardTitle>
                      <CardDescription>Ajoutez des commentaires sur les résultats (optionnel)</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <Textarea
                        placeholder="Observations particulières, valeurs anormales, recommandations..."
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        rows={4}
                      />
                    </CardContent>
                  </Card>

                  {/* Submit */}
                  <div className="flex gap-4">
                    <Button type="submit" size="lg" className="flex-1">
                      <Upload className="h-4 w-4 mr-2" />
                      Envoyer les résultats
                    </Button>
                    <Button type="button" variant="outline" size="lg" asChild>
                      <Link href="/laboratory/dashboard">Annuler</Link>
                    </Button>
                  </div>
                </form>
              </>
            )}
          </div>
        </main>
      </div>
    </ProtectedRoute>
  )
}
