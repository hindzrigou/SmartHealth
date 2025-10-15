"use client"
import { ProtectedRoute } from "@/components/protected-route"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { CheckCircle, XCircle, Clock, FileText, Award } from "lucide-react"
import Link from "next/link"

export default function AdminDoctorsPage() {
  const doctors = [
    {
      id: 1,
      name: "Dr. Jean Martin",
      specialty: "Cardiology",
      email: "j.martin@hospital.com",
      phone: "+33 1 23 45 67 89",
      license: "FR-MED-12345",
      status: "verified",
      patients: 156,
      rating: 4.8,
      joinDate: "2023-12-15",
    },
    {
      id: 2,
      name: "Dr. Sophie Bernard",
      specialty: "Pediatrics",
      email: "s.bernard@clinic.com",
      phone: "+33 1 98 76 54 32",
      license: "FR-MED-67890",
      status: "verified",
      patients: 203,
      rating: 4.9,
      joinDate: "2023-11-20",
    },
    {
      id: 3,
      name: "Dr. Ahmed Hassan",
      specialty: "Dermatology",
      email: "a.hassan@clinic.com",
      phone: "+33 1 55 44 33 22",
      license: "FR-MED-54321",
      status: "pending",
      patients: 0,
      rating: 0,
      joinDate: "2024-01-14",
    },
    {
      id: 4,
      name: "Dr. Marie Dubois",
      specialty: "General Medicine",
      email: "m.dubois@hospital.com",
      phone: "+33 1 11 22 33 44",
      license: "FR-MED-98765",
      status: "rejected",
      patients: 0,
      rating: 0,
      joinDate: "2024-01-10",
    },
  ]

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "verified":
        return (
          <Badge className="bg-green-100 text-green-800">
            <CheckCircle className="h-3 w-3 mr-1" />
            Verified
          </Badge>
        )
      case "pending":
        return (
          <Badge className="bg-yellow-100 text-yellow-800">
            <Clock className="h-3 w-3 mr-1" />
            Pending
          </Badge>
        )
      case "rejected":
        return (
          <Badge className="bg-red-100 text-red-800">
            <XCircle className="h-3 w-3 mr-1" />
            Rejected
          </Badge>
        )
      default:
        return null
    }
  }

  return (
    <ProtectedRoute allowedRoles={["admin"]}>
      <div className="min-h-screen bg-background">
        <div className="border-b bg-card">
          <div className="container mx-auto px-4 py-6">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-bold text-foreground">Doctor Management</h1>
                <p className="text-muted-foreground mt-1">Verify and manage healthcare professionals</p>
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
                    <p className="text-sm font-medium text-muted-foreground">Total Doctors</p>
                    <p className="text-3xl font-bold mt-2">{doctors.length}</p>
                  </div>
                  <Award className="h-8 w-8 text-teal-600" />
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Verified</p>
                    <p className="text-3xl font-bold mt-2 text-green-600">
                      {doctors.filter((d) => d.status === "verified").length}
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
                    <p className="text-sm font-medium text-muted-foreground">Pending Review</p>
                    <p className="text-3xl font-bold mt-2 text-yellow-600">
                      {doctors.filter((d) => d.status === "pending").length}
                    </p>
                  </div>
                  <Clock className="h-8 w-8 text-yellow-600" />
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Doctors List */}
          <Card>
            <CardHeader>
              <CardTitle>All Doctors</CardTitle>
              <CardDescription>Review and manage doctor accounts</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {doctors.map((doctor) => (
                  <div key={doctor.id} className="border rounded-lg p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <h3 className="text-lg font-semibold text-foreground">{doctor.name}</h3>
                          {getStatusBadge(doctor.status)}
                        </div>
                        <p className="text-sm text-muted-foreground mb-1">{doctor.specialty}</p>
                        <p className="text-sm text-muted-foreground">License: {doctor.license}</p>
                      </div>
                      {doctor.status === "verified" && (
                        <div className="text-right">
                          <p className="text-2xl font-bold text-foreground">{doctor.rating}</p>
                          <p className="text-xs text-muted-foreground">Rating</p>
                        </div>
                      )}
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                      <div>
                        <p className="text-xs text-muted-foreground">Email</p>
                        <p className="text-sm font-medium">{doctor.email}</p>
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground">Phone</p>
                        <p className="text-sm font-medium">{doctor.phone}</p>
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground">Patients</p>
                        <p className="text-sm font-medium">{doctor.patients}</p>
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground">Join Date</p>
                        <p className="text-sm font-medium">{doctor.joinDate}</p>
                      </div>
                    </div>

                    <div className="flex gap-2">
                      {doctor.status === "pending" && (
                        <>
                          <Button size="sm" className="bg-green-600 hover:bg-green-700">
                            <CheckCircle className="h-4 w-4 mr-2" />
                            Approve
                          </Button>
                          <Button size="sm" variant="destructive">
                            <XCircle className="h-4 w-4 mr-2" />
                            Reject
                          </Button>
                        </>
                      )}
                      <Button size="sm" variant="outline">
                        <FileText className="h-4 w-4 mr-2" />
                        View Documents
                      </Button>
                      <Button size="sm" variant="outline" asChild>
                        <Link href={`/admin/doctors/${doctor.id}`}>View Profile</Link>
                      </Button>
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
