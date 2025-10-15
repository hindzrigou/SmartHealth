"use client"

import type React from "react"

import { useState } from "react"
import { useTranslation } from "react-i18next"
import { useRouter } from "next/navigation"
import { ProtectedRoute } from "@/components/protected-route"
import { Header } from "@/components/header"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { ArrowLeft, Plus, X, CheckCircle2 } from "lucide-react"
import Link from "next/link"

interface Medication {
  name: string
  dosage: string
  frequency: string
  duration: string
}

export default function NewPrescriptionPage() {
  const { t } = useTranslation()
  const router = useRouter()
  const [patientId, setPatientId] = useState("")
  const [medications, setMedications] = useState<Medication[]>([{ name: "", dosage: "", frequency: "", duration: "" }])
  const [notes, setNotes] = useState("")
  const [isSubmitted, setIsSubmitted] = useState(false)

  const addMedication = () => {
    setMedications([...medications, { name: "", dosage: "", frequency: "", duration: "" }])
  }

  const removeMedication = (index: number) => {
    setMedications(medications.filter((_, i) => i !== index))
  }

  const updateMedication = (index: number, field: keyof Medication, value: string) => {
    const updated = [...medications]
    updated[index][field] = value
    setMedications(updated)
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitted(true)
    setTimeout(() => {
      router.push("/doctor/dashboard")
    }, 2000)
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

            {isSubmitted ? (
              <Card className="border-accent">
                <CardContent className="py-12 text-center space-y-4">
                  <div className="mx-auto h-16 w-16 rounded-full bg-accent/20 flex items-center justify-center">
                    <CheckCircle2 className="h-8 w-8 text-accent" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold mb-2">Ordonnance créée avec succès !</h2>
                    <p className="text-muted-foreground">L'ordonnance a été enregistrée dans le dossier du patient.</p>
                  </div>
                </CardContent>
              </Card>
            ) : (
              <>
                <div className="mb-8">
                  <h1 className="text-3xl font-bold mb-2 text-balance">{t("doctor.createPrescription")}</h1>
                  <p className="text-muted-foreground">Créer une nouvelle ordonnance médicale</p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Patient Selection */}
                  <Card>
                    <CardHeader>
                      <CardTitle>Informations patient</CardTitle>
                      <CardDescription>Sélectionnez le patient pour cette ordonnance</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="space-y-2">
                        <Label htmlFor="patient">Patient</Label>
                        <Select value={patientId} onValueChange={setPatientId} required>
                          <SelectTrigger>
                            <SelectValue placeholder="Sélectionner un patient" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="1">Marie Dubois</SelectItem>
                            <SelectItem value="2">Pierre Martin</SelectItem>
                            <SelectItem value="3">Sophie Laurent</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Medications */}
                  <Card>
                    <CardHeader>
                      <div className="flex items-center justify-between">
                        <div>
                          <CardTitle>Médicaments</CardTitle>
                          <CardDescription>Ajoutez les médicaments à prescrire</CardDescription>
                        </div>
                        <Button type="button" variant="outline" size="sm" onClick={addMedication}>
                          <Plus className="h-4 w-4 mr-2" />
                          Ajouter
                        </Button>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-6">
                      {medications.map((med, index) => (
                        <div key={index} className="p-4 border rounded-lg space-y-4">
                          <div className="flex items-center justify-between mb-2">
                            <h4 className="font-medium">Médicament {index + 1}</h4>
                            {medications.length > 1 && (
                              <Button type="button" variant="ghost" size="sm" onClick={() => removeMedication(index)}>
                                <X className="h-4 w-4" />
                              </Button>
                            )}
                          </div>

                          <div className="grid gap-4 md:grid-cols-2">
                            <div className="space-y-2">
                              <Label>Nom du médicament</Label>
                              <Input
                                placeholder="Ex: Aspirine"
                                value={med.name}
                                onChange={(e) => updateMedication(index, "name", e.target.value)}
                                required
                              />
                            </div>
                            <div className="space-y-2">
                              <Label>Dosage</Label>
                              <Input
                                placeholder="Ex: 100mg"
                                value={med.dosage}
                                onChange={(e) => updateMedication(index, "dosage", e.target.value)}
                                required
                              />
                            </div>
                            <div className="space-y-2">
                              <Label>Fréquence</Label>
                              <Select
                                value={med.frequency}
                                onValueChange={(value) => updateMedication(index, "frequency", value)}
                                required
                              >
                                <SelectTrigger>
                                  <SelectValue placeholder="Sélectionner" />
                                </SelectTrigger>
                                <SelectContent>
                                  <SelectItem value="1x">1 fois par jour</SelectItem>
                                  <SelectItem value="2x">2 fois par jour</SelectItem>
                                  <SelectItem value="3x">3 fois par jour</SelectItem>
                                  <SelectItem value="4x">4 fois par jour</SelectItem>
                                </SelectContent>
                              </Select>
                            </div>
                            <div className="space-y-2">
                              <Label>Durée</Label>
                              <Input
                                placeholder="Ex: 7 jours"
                                value={med.duration}
                                onChange={(e) => updateMedication(index, "duration", e.target.value)}
                                required
                              />
                            </div>
                          </div>
                        </div>
                      ))}
                    </CardContent>
                  </Card>

                  {/* Notes */}
                  <Card>
                    <CardHeader>
                      <CardTitle>Notes et instructions</CardTitle>
                      <CardDescription>Ajoutez des instructions supplémentaires pour le patient</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <Textarea
                        placeholder="Instructions particulières, précautions, etc."
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        rows={4}
                      />
                    </CardContent>
                  </Card>

                  {/* Submit */}
                  <div className="flex gap-4">
                    <Button type="submit" size="lg" className="flex-1">
                      Créer l'ordonnance
                    </Button>
                    <Button type="button" variant="outline" size="lg" asChild>
                      <Link href="/doctor/dashboard">Annuler</Link>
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
