"use client"

import { useState } from "react"
import { useTranslation } from "react-i18next"
import { ProtectedRoute } from "@/components/protected-route"
import { Header } from "@/components/header"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { ArrowLeft, Search, FileText, Calendar } from "lucide-react"
import Link from "next/link"

const mockPatients = [
  {
    id: "1",
    name: "Marie Dubois",
    age: 45,
    lastVisit: "2025-10-10",
    condition: "Hypertension",
    status: "active",
  },
  {
    id: "2",
    name: "Pierre Martin",
    age: 62,
    lastVisit: "2025-09-28",
    condition: "Diabète type 2",
    status: "active",
  },
  {
    id: "3",
    name: "Sophie Laurent",
    age: 34,
    lastVisit: "2025-10-05",
    condition: "Suivi grossesse",
    status: "active",
  },
]

export default function DoctorPatientsPage() {
  const { t } = useTranslation()
  const [searchTerm, setSearchTerm] = useState("")

  const filteredPatients = mockPatients.filter((patient) =>
    patient.name.toLowerCase().includes(searchTerm.toLowerCase()),
  )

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

          <div className="mb-8">
            <h1 className="text-3xl font-bold mb-2 text-balance">{t("doctor.patients")}</h1>
            <p className="text-muted-foreground">Accédez aux dossiers médicaux de vos patients</p>
          </div>

          {/* Search */}
          <Card className="mb-6">
            <CardContent className="pt-6">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Rechercher un patient..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </CardContent>
          </Card>

          {/* Patients List */}
          <div className="space-y-4">
            {filteredPatients.map((patient) => (
              <Card key={patient.id}>
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div>
                      <CardTitle>{patient.name}</CardTitle>
                      <CardDescription>
                        {patient.age} ans • Dernière visite : {new Date(patient.lastVisit).toLocaleDateString("fr-FR")}
                      </CardDescription>
                    </div>
                    <Badge variant={patient.status === "active" ? "default" : "secondary"}>
                      {patient.status === "active" ? "Actif" : "Inactif"}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">Condition principale</p>
                      <p className="font-medium">{patient.condition}</p>
                    </div>
                    <div className="flex gap-2">
                      <Button variant="outline" size="sm" asChild>
                        <Link href={`/doctor/patients/${patient.id}`}>
                          <FileText className="h-4 w-4 mr-2" />
                          Dossier médical
                        </Link>
                      </Button>
                      <Button size="sm" asChild>
                        <Link href={`/doctor/consultation/${patient.id}`}>
                          <Calendar className="h-4 w-4 mr-2" />
                          Nouvelle consultation
                        </Link>
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {filteredPatients.length === 0 && (
            <Card>
              <CardContent className="py-12 text-center">
                <p className="text-muted-foreground">Aucun patient trouvé</p>
              </CardContent>
            </Card>
          )}
        </main>
      </div>
    </ProtectedRoute>
  )
}
