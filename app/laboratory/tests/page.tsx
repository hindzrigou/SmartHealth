"use client"

import { useState } from "react"
import { useTranslation } from "react-i18next"
import { ProtectedRoute } from "@/components/protected-route"
import { Header } from "@/components/header"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ArrowLeft, FlaskConical, Clock, CheckCircle2 } from "lucide-react"
import Link from "next/link"

const mockTests = [
  {
    id: "1",
    patientName: "Marie Dubois",
    patientId: "P001",
    type: "Prise de sang complète",
    status: "pending",
    date: "2025-10-15",
    priority: "normal",
    requestedBy: "Dr. Jean Martin",
  },
  {
    id: "2",
    patientName: "Pierre Martin",
    patientId: "P002",
    type: "Analyse d'urine",
    status: "in-progress",
    date: "2025-10-15",
    priority: "urgent",
    requestedBy: "Dr. Sophie Dubois",
  },
  {
    id: "3",
    patientName: "Sophie Laurent",
    patientId: "P003",
    type: "Radiographie thoracique",
    status: "completed",
    date: "2025-10-14",
    priority: "normal",
    requestedBy: "Dr. Jean Martin",
  },
]

export default function LaboratoryTestsPage() {
  const { t } = useTranslation()
  const [selectedTab, setSelectedTab] = useState("pending")

  const filteredTests = mockTests.filter((test) => {
    if (selectedTab === "all") return true
    return test.status === selectedTab
  })

  return (
    <ProtectedRoute allowedRoles={["laboratory"]}>
      <div className="min-h-screen flex flex-col">
        <Header />

        <main className="flex-1 container py-8">
          <div className="mb-6">
            <Button variant="ghost" asChild>
              <Link href="/laboratory/dashboard">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Retour au tableau de bord
              </Link>
            </Button>
          </div>

          <div className="mb-8">
            <h1 className="text-3xl font-bold mb-2 text-balance">Tests et analyses</h1>
            <p className="text-muted-foreground">Gérez les demandes d'analyses</p>
          </div>

          <Tabs value={selectedTab} onValueChange={setSelectedTab} className="space-y-6">
            <TabsList className="grid w-full max-w-2xl grid-cols-4">
              <TabsTrigger value="pending">
                <Clock className="h-4 w-4 mr-2" />
                En attente
              </TabsTrigger>
              <TabsTrigger value="in-progress">
                <FlaskConical className="h-4 w-4 mr-2" />
                En cours
              </TabsTrigger>
              <TabsTrigger value="completed">
                <CheckCircle2 className="h-4 w-4 mr-2" />
                Terminés
              </TabsTrigger>
              <TabsTrigger value="all">Tous</TabsTrigger>
            </TabsList>

            <TabsContent value={selectedTab} className="space-y-4">
              {filteredTests.map((test) => (
                <Card key={test.id}>
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div>
                        <CardTitle>{test.patientName}</CardTitle>
                        <CardDescription>
                          ID: {test.patientId} • Demandé par {test.requestedBy}
                        </CardDescription>
                      </div>
                      <div className="flex gap-2">
                        {test.priority === "urgent" && <Badge variant="destructive">Urgent</Badge>}
                        <Badge
                          variant={
                            test.status === "pending"
                              ? "secondary"
                              : test.status === "in-progress"
                                ? "default"
                                : "outline"
                          }
                        >
                          {test.status === "pending"
                            ? "En attente"
                            : test.status === "in-progress"
                              ? "En cours"
                              : "Terminé"}
                        </Badge>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <p className="text-sm font-medium mb-1">Type d'analyse :</p>
                      <p className="text-sm text-muted-foreground">{test.type}</p>
                    </div>

                    <div>
                      <p className="text-sm font-medium mb-1">Date de demande :</p>
                      <p className="text-sm text-muted-foreground">{new Date(test.date).toLocaleDateString("fr-FR")}</p>
                    </div>

                    <div className="flex gap-2">
                      {test.status === "pending" && <Button size="sm">Commencer l'analyse</Button>}
                      {test.status === "in-progress" && (
                        <Button size="sm" asChild>
                          <Link href={`/laboratory/upload?testId=${test.id}`}>Uploader les résultats</Link>
                        </Button>
                      )}
                      <Button size="sm" variant="outline" asChild>
                        <Link href={`/laboratory/tests/${test.id}`}>Voir détails</Link>
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}

              {filteredTests.length === 0 && (
                <Card>
                  <CardContent className="py-12 text-center">
                    <p className="text-muted-foreground">Aucun test dans cette catégorie</p>
                  </CardContent>
                </Card>
              )}
            </TabsContent>
          </Tabs>
        </main>
      </div>
    </ProtectedRoute>
  )
}
