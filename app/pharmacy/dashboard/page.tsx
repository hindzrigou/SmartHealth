"use client"

import { useTranslation } from "react-i18next"
import { ProtectedRoute } from "@/components/protected-route"
import { Header } from "@/components/header"
import { useAuth } from "@/lib/auth-context"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Pill, Package, TrendingUp, Bell, CheckCircle2, Clock } from "lucide-react"
import Link from "next/link"

const mockOrders = [
  {
    id: "1",
    patientName: "Marie Dubois",
    medications: ["Aspirine 100mg", "Lisinopril 10mg"],
    status: "pending",
    date: "2025-10-15",
    delivery: true,
  },
  {
    id: "2",
    patientName: "Pierre Martin",
    medications: ["Metformine 500mg"],
    status: "ready",
    date: "2025-10-15",
    delivery: false,
  },
  {
    id: "3",
    patientName: "Sophie Laurent",
    medications: ["Paracétamol 1g", "Ibuprofène 400mg"],
    status: "delivered",
    date: "2025-10-14",
    delivery: true,
  },
]

export default function PharmacyDashboardPage() {
  const { t } = useTranslation()
  const { user, logout } = useAuth()

  const pendingOrders = mockOrders.filter((order) => order.status === "pending")
  const readyOrders = mockOrders.filter((order) => order.status === "ready")

  return (
    <ProtectedRoute allowedRoles={["pharmacy"]}>
      <div className="min-h-screen flex flex-col">
        <Header />

        <main className="flex-1 container py-8">
          {/* Welcome Section */}
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-3xl font-bold text-balance">Pharmacie {user?.name}</h1>
              <p className="text-muted-foreground mt-1">Gestion des ordonnances et commandes</p>
            </div>
            <div className="flex items-center gap-4">
              <Button variant="outline" size="icon">
                <Bell className="h-5 w-5" />
              </Button>
              <Button variant="outline" onClick={logout}>
                Déconnexion
              </Button>
            </div>
          </div>

          {/* Stats Cards */}
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4 mb-8">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Ordonnances en attente</CardTitle>
                <Clock className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{pendingOrders.length}</div>
                <p className="text-xs text-muted-foreground">À traiter</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Prêtes à retirer</CardTitle>
                <CheckCircle2 className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{readyOrders.length}</div>
                <p className="text-xs text-muted-foreground">En attente de retrait</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Livraisons du jour</CardTitle>
                <Package className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">5</div>
                <p className="text-xs text-muted-foreground">À effectuer</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Chiffre d'affaires</CardTitle>
                <TrendingUp className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">2,450€</div>
                <p className="text-xs text-muted-foreground">Cette semaine</p>
              </CardContent>
            </Card>
          </div>

          {/* Quick Actions */}
          <div className="grid gap-4 md:grid-cols-3 mb-8">
            <Card className="hover:border-primary/50 transition-colors cursor-pointer" asChild>
              <Link href="/pharmacy/orders">
                <CardHeader>
                  <Pill className="h-8 w-8 text-primary mb-2" />
                  <CardTitle>Ordonnances</CardTitle>
                  <CardDescription>Gérer les prescriptions reçues</CardDescription>
                </CardHeader>
              </Link>
            </Card>

            <Card className="hover:border-primary/50 transition-colors cursor-pointer" asChild>
              <Link href="/pharmacy/inventory">
                <CardHeader>
                  <Package className="h-8 w-8 text-primary mb-2" />
                  <CardTitle>Stock</CardTitle>
                  <CardDescription>Gérer l'inventaire des médicaments</CardDescription>
                </CardHeader>
              </Link>
            </Card>

            <Card className="hover:border-primary/50 transition-colors cursor-pointer" asChild>
              <Link href="/pharmacy/deliveries">
                <CardHeader>
                  <TrendingUp className="h-8 w-8 text-primary mb-2" />
                  <CardTitle>Livraisons</CardTitle>
                  <CardDescription>Suivre les commandes à livrer</CardDescription>
                </CardHeader>
              </Link>
            </Card>
          </div>

          {/* Recent Orders */}
          <Card>
            <CardHeader>
              <CardTitle>Ordonnances récentes</CardTitle>
              <CardDescription>Commandes reçues aujourd'hui</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {mockOrders.map((order) => (
                  <div key={order.id} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="space-y-1 flex-1">
                      <div className="flex items-center gap-2">
                        <p className="font-medium">{order.patientName}</p>
                        {order.delivery && <Badge variant="secondary">Livraison</Badge>}
                      </div>
                      <p className="text-sm text-muted-foreground">{order.medications.join(", ")}</p>
                      <p className="text-xs text-muted-foreground">
                        {new Date(order.date).toLocaleDateString("fr-FR")}
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge
                        variant={
                          order.status === "pending" ? "secondary" : order.status === "ready" ? "default" : "outline"
                        }
                      >
                        {order.status === "pending" ? "En attente" : order.status === "ready" ? "Prête" : "Livrée"}
                      </Badge>
                      <Button size="sm" asChild>
                        <Link href={`/pharmacy/orders/${order.id}`}>Détails</Link>
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </main>
      </div>
    </ProtectedRoute>
  )
}
