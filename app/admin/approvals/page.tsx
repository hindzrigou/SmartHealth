"use client"

import { ProtectedRoute } from "@/components/protected-route"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { CheckCircle, XCircle, Clock, UserCheck, Building2, FlaskConical } from "lucide-react"
import Link from "next/link"

export default function AdminApprovalsPage() {
  const pendingDoctors = [
    {
      id: 1,
      name: "Dr. Ahmed Hassan",
      specialty: "Dermatology",
      license: "FR-MED-54321",
      date: "2024-01-14",
      documents: 5,
    },
    {
      id: 2,
      name: "Dr. Marie Dubois",
      specialty: "General Medicine",
      license: "FR-MED-98765",
      date: "2024-01-10",
      documents: 4,
    },
  ]

  const pendingPharmacies = [
    {
      id: 1,
      name: "Pharmacie du Centre",
      location: "Paris",
      license: "FR-PHARM-004",
      date: "2024-01-14",
      documents: 3,
    },
    {
      id: 2,
      name: "Pharmacie Santé Plus",
      location: "Marseille",
      license: "FR-PHARM-003",
      date: "2024-01-13",
      documents: 3,
    },
  ]

  const pendingLabs = [
    {
      id: 1,
      name: "Laboratoire Santé Plus",
      location: "Marseille",
      license: "FR-LAB-003",
      date: "2024-01-13",
      documents: 4,
    },
  ]

  return (
    <ProtectedRoute allowedRoles={["admin"]}>
      <div className="min-h-screen bg-background">
        <div className="border-b bg-card">
          <div className="container mx-auto px-4 py-6">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-bold text-foreground">Pending Approvals</h1>
                <p className="text-muted-foreground mt-1">Review and approve applications</p>
              </div>
              <Button asChild>
                <Link href="/admin/dashboard">Back to Dashboard</Link>
              </Button>
            </div>
          </div>
        </div>

        <div className="container mx-auto px-4 py-8">
          <Tabs defaultValue="doctors" className="space-y-6">
            <TabsList>
              <TabsTrigger value="doctors" className="flex items-center gap-2">
                <UserCheck className="h-4 w-4" />
                Doctors ({pendingDoctors.length})
              </TabsTrigger>
              <TabsTrigger value="pharmacies" className="flex items-center gap-2">
                <Building2 className="h-4 w-4" />
                Pharmacies ({pendingPharmacies.length})
              </TabsTrigger>
              <TabsTrigger value="laboratories" className="flex items-center gap-2">
                <FlaskConical className="h-4 w-4" />
                Laboratories ({pendingLabs.length})
              </TabsTrigger>
            </TabsList>

            <TabsContent value="doctors">
              <Card>
                <CardHeader>
                  <CardTitle>Pending Doctor Verifications</CardTitle>
                  <CardDescription>Review doctor applications and credentials</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {pendingDoctors.map((doctor) => (
                      <div key={doctor.id} className="border rounded-lg p-6">
                        <div className="flex items-start justify-between mb-4">
                          <div>
                            <div className="flex items-center gap-3 mb-2">
                              <h3 className="text-lg font-semibold text-foreground">{doctor.name}</h3>
                              <Badge className="bg-yellow-100 text-yellow-800">
                                <Clock className="h-3 w-3 mr-1" />
                                Pending Review
                              </Badge>
                            </div>
                            <p className="text-sm text-muted-foreground mb-1">{doctor.specialty}</p>
                            <p className="text-sm text-muted-foreground">License: {doctor.license}</p>
                          </div>
                        </div>
                        <div className="grid grid-cols-2 gap-4 mb-4 p-4 bg-muted/50 rounded-lg">
                          <div>
                            <p className="text-xs text-muted-foreground">Submitted</p>
                            <p className="text-sm font-medium">{doctor.date}</p>
                          </div>
                          <div>
                            <p className="text-xs text-muted-foreground">Documents</p>
                            <p className="text-sm font-medium">{doctor.documents} files uploaded</p>
                          </div>
                        </div>
                        <div className="flex gap-2">
                          <Button size="sm" className="bg-green-600 hover:bg-green-700">
                            <CheckCircle className="h-4 w-4 mr-2" />
                            Approve
                          </Button>
                          <Button size="sm" variant="destructive">
                            <XCircle className="h-4 w-4 mr-2" />
                            Reject
                          </Button>
                          <Button size="sm" variant="outline">
                            View Documents
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="pharmacies">
              <Card>
                <CardHeader>
                  <CardTitle>Pending Pharmacy Applications</CardTitle>
                  <CardDescription>Review pharmacy registrations</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {pendingPharmacies.map((pharmacy) => (
                      <div key={pharmacy.id} className="border rounded-lg p-6">
                        <div className="flex items-start justify-between mb-4">
                          <div>
                            <div className="flex items-center gap-3 mb-2">
                              <h3 className="text-lg font-semibold text-foreground">{pharmacy.name}</h3>
                              <Badge className="bg-yellow-100 text-yellow-800">
                                <Clock className="h-3 w-3 mr-1" />
                                Pending Review
                              </Badge>
                            </div>
                            <p className="text-sm text-muted-foreground mb-1">{pharmacy.location}</p>
                            <p className="text-sm text-muted-foreground">License: {pharmacy.license}</p>
                          </div>
                        </div>
                        <div className="grid grid-cols-2 gap-4 mb-4 p-4 bg-muted/50 rounded-lg">
                          <div>
                            <p className="text-xs text-muted-foreground">Submitted</p>
                            <p className="text-sm font-medium">{pharmacy.date}</p>
                          </div>
                          <div>
                            <p className="text-xs text-muted-foreground">Documents</p>
                            <p className="text-sm font-medium">{pharmacy.documents} files uploaded</p>
                          </div>
                        </div>
                        <div className="flex gap-2">
                          <Button size="sm" className="bg-green-600 hover:bg-green-700">
                            <CheckCircle className="h-4 w-4 mr-2" />
                            Approve
                          </Button>
                          <Button size="sm" variant="destructive">
                            <XCircle className="h-4 w-4 mr-2" />
                            Reject
                          </Button>
                          <Button size="sm" variant="outline">
                            View Documents
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="laboratories">
              <Card>
                <CardHeader>
                  <CardTitle>Pending Laboratory Applications</CardTitle>
                  <CardDescription>Review laboratory registrations</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {pendingLabs.map((lab) => (
                      <div key={lab.id} className="border rounded-lg p-6">
                        <div className="flex items-start justify-between mb-4">
                          <div>
                            <div className="flex items-center gap-3 mb-2">
                              <h3 className="text-lg font-semibold text-foreground">{lab.name}</h3>
                              <Badge className="bg-yellow-100 text-yellow-800">
                                <Clock className="h-3 w-3 mr-1" />
                                Pending Review
                              </Badge>
                            </div>
                            <p className="text-sm text-muted-foreground mb-1">{lab.location}</p>
                            <p className="text-sm text-muted-foreground">License: {lab.license}</p>
                          </div>
                        </div>
                        <div className="grid grid-cols-2 gap-4 mb-4 p-4 bg-muted/50 rounded-lg">
                          <div>
                            <p className="text-xs text-muted-foreground">Submitted</p>
                            <p className="text-sm font-medium">{lab.date}</p>
                          </div>
                          <div>
                            <p className="text-xs text-muted-foreground">Documents</p>
                            <p className="text-sm font-medium">{lab.documents} files uploaded</p>
                          </div>
                        </div>
                        <div className="flex gap-2">
                          <Button size="sm" className="bg-green-600 hover:bg-green-700">
                            <CheckCircle className="h-4 w-4 mr-2" />
                            Approve
                          </Button>
                          <Button size="sm" variant="destructive">
                            <XCircle className="h-4 w-4 mr-2" />
                            Reject
                          </Button>
                          <Button size="sm" variant="outline">
                            View Documents
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </ProtectedRoute>
  )
}
