"use client"

import { ProtectedRoute } from "@/components/protected-route"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Building2, MapPin, Phone, Mail, CheckCircle, Clock } from "lucide-react"
import Link from "next/link"

export default function AdminPharmaciesPage() {
  const pharmacies = [
    {
      id: 1,
      name: "Pharmacie Centrale",
      address: "123 Rue de la République, 75001 Paris",
      phone: "+33 1 42 36 78 90",
      email: "contact@pharmacie-centrale.fr",
      license: "FR-PHARM-001",
      status: "verified",
      orders: 342,
      rating: 4.7,
    },
    {
      id: 2,
      name: "Pharmacie du Marché",
      address: "45 Avenue des Champs, 69002 Lyon",
      phone: "+33 4 78 92 34 56",
      email: "info@pharmacie-marche.fr",
      license: "FR-PHARM-002",
      status: "verified",
      orders: 198,
      rating: 4.5,
    },
    {
      id: 3,
      name: "Pharmacie Santé Plus",
      address: "78 Boulevard Victor Hugo, 13001 Marseille",
      phone: "+33 4 91 55 67 89",
      email: "contact@sante-plus.fr",
      license: "FR-PHARM-003",
      status: "pending",
      orders: 0,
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
                <h1 className="text-3xl font-bold text-foreground">Pharmacy Management</h1>
                <p className="text-muted-foreground mt-1">Manage pharmacy partners</p>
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
                    <p className="text-sm font-medium text-muted-foreground">Total Pharmacies</p>
                    <p className="text-3xl font-bold mt-2">{pharmacies.length}</p>
                  </div>
                  <Building2 className="h-8 w-8 text-green-600" />
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Active</p>
                    <p className="text-3xl font-bold mt-2 text-green-600">
                      {pharmacies.filter((p) => p.status === "verified").length}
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
                    <p className="text-sm font-medium text-muted-foreground">Total Orders</p>
                    <p className="text-3xl font-bold mt-2">{pharmacies.reduce((sum, p) => sum + p.orders, 0)}</p>
                  </div>
                  <Clock className="h-8 w-8 text-blue-600" />
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Pharmacies List */}
          <Card>
            <CardHeader>
              <CardTitle>All Pharmacies</CardTitle>
              <CardDescription>View and manage pharmacy partners</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {pharmacies.map((pharmacy) => (
                  <div key={pharmacy.id} className="border rounded-lg p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-start gap-4">
                        <div className="bg-green-50 p-3 rounded-lg">
                          <Building2 className="h-6 w-6 text-green-600" />
                        </div>
                        <div>
                          <div className="flex items-center gap-3 mb-2">
                            <h3 className="text-lg font-semibold text-foreground">{pharmacy.name}</h3>
                            <Badge
                              className={
                                pharmacy.status === "verified"
                                  ? "bg-green-100 text-green-800"
                                  : "bg-yellow-100 text-yellow-800"
                              }
                            >
                              {pharmacy.status === "verified" ? (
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
                          <div className="space-y-1 text-sm text-muted-foreground">
                            <p className="flex items-center gap-2">
                              <MapPin className="h-4 w-4" />
                              {pharmacy.address}
                            </p>
                            <p className="flex items-center gap-2">
                              <Phone className="h-4 w-4" />
                              {pharmacy.phone}
                            </p>
                            <p className="flex items-center gap-2">
                              <Mail className="h-4 w-4" />
                              {pharmacy.email}
                            </p>
                          </div>
                        </div>
                      </div>
                      {pharmacy.status === "verified" && (
                        <div className="text-right">
                          <p className="text-2xl font-bold text-foreground">{pharmacy.rating}</p>
                          <p className="text-xs text-muted-foreground">Rating</p>
                        </div>
                      )}
                    </div>

                    <div className="flex items-center justify-between pt-4 border-t">
                      <div className="flex gap-6">
                        <div>
                          <p className="text-xs text-muted-foreground">License</p>
                          <p className="text-sm font-medium">{pharmacy.license}</p>
                        </div>
                        <div>
                          <p className="text-xs text-muted-foreground">Total Orders</p>
                          <p className="text-sm font-medium">{pharmacy.orders}</p>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        {pharmacy.status === "pending" && (
                          <Button size="sm" className="bg-green-600 hover:bg-green-700">
                            <CheckCircle className="h-4 w-4 mr-2" />
                            Approve
                          </Button>
                        )}
                        <Button size="sm" variant="outline" asChild>
                          <Link href={`/admin/pharmacies/${pharmacy.id}`}>View Details</Link>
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
