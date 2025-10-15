"use client"

import { ProtectedRoute } from "@/components/protected-route"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { FlaskConical, MapPin, Phone, Mail, CheckCircle, Clock, Activity } from "lucide-react"
import Link from "next/link"

export default function AdminLaboratoriesPage() {
  const laboratories = [
    {
      id: 1,
      name: "Laboratoire BioMed",
      address: "56 Rue Pasteur, 75015 Paris",
      phone: "+33 1 45 67 89 01",
      email: "contact@biomed.fr",
      license: "FR-LAB-001",
      status: "verified",
      tests: 1245,
      specialties: ["Blood Tests", "Radiology", "Pathology"],
      rating: 4.8,
    },
    {
      id: 2,
      name: "Centre d'Analyses Médicales",
      address: "89 Avenue de la Liberté, 69003 Lyon",
      phone: "+33 4 72 34 56 78",
      email: "info@cam-lyon.fr",
      license: "FR-LAB-002",
      status: "verified",
      tests: 892,
      specialties: ["Blood Tests", "Microbiology"],
      rating: 4.6,
    },
    {
      id: 3,
      name: "Laboratoire Santé Plus",
      address: "34 Boulevard des Sciences, 13008 Marseille",
      phone: "+33 4 91 23 45 67",
      email: "contact@lab-sante.fr",
      license: "FR-LAB-003",
      status: "pending",
      tests: 0,
      specialties: ["Blood Tests", "Genetics"],
      rating: 0,
    },
  ]

  return (
    <ProtectedRoute allowedRoles={["admin"]}>
      <div className="min-h-screen bg-background">
        <div className="border-b bg-card">
          <div className="container mx-auto px-4 py-6">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-bold text-foreground">Laboratory Management</h1>
                <p className="text-muted-foreground mt-1">Manage laboratory partners</p>
              </div>
              <Button asChild>
                <Link href="/admin/dashboard">Back to Dashboard</Link>
              </Button>
            </div>
          </div>
        </div>

        <div className="container mx-auto px-4 py-8">
          {/* Stats */}
          <div className="grid gap-6 md:grid-cols-3 mb-8">
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Total Laboratories</p>
                    <p className="text-3xl font-bold mt-2">{laboratories.length}</p>
                  </div>
                  <FlaskConical className="h-8 w-8 text-purple-600" />
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Active</p>
                    <p className="text-3xl font-bold mt-2 text-green-600">
                      {laboratories.filter((l) => l.status === "verified").length}
                    </p>
                  </div>
                  <CheckCircle className="h-8 w-8 text-green-600" />
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Total Tests</p>
                    <p className="text-3xl font-bold mt-2">{laboratories.reduce((sum, l) => sum + l.tests, 0)}</p>
                  </div>
                  <Activity className="h-8 w-8 text-blue-600" />
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Laboratories List */}
          <Card>
            <CardHeader>
              <CardTitle>All Laboratories</CardTitle>
              <CardDescription>View and manage laboratory partners</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {laboratories.map((lab) => (
                  <div key={lab.id} className="border rounded-lg p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-start gap-4">
                        <div className="bg-purple-50 p-3 rounded-lg">
                          <FlaskConical className="h-6 w-6 text-purple-600" />
                        </div>
                        <div>
                          <div className="flex items-center gap-3 mb-2">
                            <h3 className="text-lg font-semibold text-foreground">{lab.name}</h3>
                            <Badge
                              className={
                                lab.status === "verified"
                                  ? "bg-green-100 text-green-800"
                                  : "bg-yellow-100 text-yellow-800"
                              }
                            >
                              {lab.status === "verified" ? (
                                <>
                                  <CheckCircle className="h-3 w-3 mr-1" />
                                  Verified
                                </>
                              ) : (
                                <>
                                  <Clock className="h-3 w-3 mr-1" />
                                  Pending
                                </>
                              )}
                            </Badge>
                          </div>
                          <div className="space-y-1 text-sm text-muted-foreground mb-3">
                            <p className="flex items-center gap-2">
                              <MapPin className="h-4 w-4" />
                              {lab.address}
                            </p>
                            <p className="flex items-center gap-2">
                              <Phone className="h-4 w-4" />
                              {lab.phone}
                            </p>
                            <p className="flex items-center gap-2">
                              <Mail className="h-4 w-4" />
                              {lab.email}
                            </p>
                          </div>
                          <div className="flex flex-wrap gap-2">
                            {lab.specialties.map((specialty) => (
                              <Badge key={specialty} variant="outline" className="text-xs">
                                {specialty}
                              </Badge>
                            ))}
                          </div>
                        </div>
                      </div>
                      {lab.status === "verified" && (
                        <div className="text-right">
                          <p className="text-2xl font-bold text-foreground">{lab.rating}</p>
                          <p className="text-xs text-muted-foreground">Rating</p>
                        </div>
                      )}
                    </div>

                    <div className="flex items-center justify-between pt-4 border-t">
                      <div className="flex gap-6">
                        <div>
                          <p className="text-xs text-muted-foreground">License</p>
                          <p className="text-sm font-medium">{lab.license}</p>
                        </div>
                        <div>
                          <p className="text-xs text-muted-foreground">Tests Completed</p>
                          <p className="text-sm font-medium">{lab.tests}</p>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        {lab.status === "pending" && (
                          <Button size="sm" className="bg-green-600 hover:bg-green-700">
                            <CheckCircle className="h-4 w-4 mr-2" />
                            Approve
                          </Button>
                        )}
                        <Button size="sm" variant="outline" asChild>
                          <Link href={`/admin/laboratories/${lab.id}`}>View Details</Link>
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </ProtectedRoute>
  )
}
