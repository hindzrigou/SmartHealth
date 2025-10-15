"use client"

import { useState } from "react"
import { useTranslation } from "react-i18next"
import { ProtectedRoute } from "@/components/protected-route"
import { Header } from "@/components/header"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ArrowLeft, Package, CheckCircle2, Clock } from "lucide-react"
import Link from "next/link"

const mockOrders = [
  {
    id: "1",
    patientName: "Marie Dubois",
    medications: ["Aspirine 100mg", "Lisinopril 10mg"],
    status: "pending",
    date: "2025-10-15",
    delivery: true,
    address: "12 Rue de la Paix, Lyon",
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
    address: "45 Avenue Victor Hugo, Lyon",
  },
]

export default function PharmacyOrdersPage() {
  const { t } = useTranslation()
  const [selectedTab, setSelectedTab] = useState("pending")

  const filteredOrders = mockOrders.filter((order) => {
    if (selectedTab === "all") return true
    return order.status === selectedTab
  })

  return (
    <ProtectedRoute allowedRoles={["pharmacy"]}>
      <div className="min-h-screen flex flex-col">
        <Header />

        <main className="flex-1 container py-8">
          <div className="mb-6">
            <Button variant="ghost" asChild>
              <Link href="/pharmacy/dashboard">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Retour au tableau de bord
              </Link>
            </Button>
          </div>

          <div className="mb-8">
            <h1 className="text-3xl font-bold mb-2 text-balance">Ordonnances</h1>
            <p className="text-muted-foreground">Gérez les prescriptions reçues</p>
          </div>

          <Tabs value={selectedTab} onValueChange={setSelectedTab} className="space-y-6">
            <TabsList className="grid w-full max-w-2xl grid-cols-4">
              <TabsTrigger value="pending">
                <Clock className="h-4 w-4 mr-2" />
                En attente
              </TabsTrigger>
              <TabsTrigger value="ready">
                <CheckCircle2 className="h-4 w-4 mr-2" />
                Prêtes
              </TabsTrigger>
              <TabsTrigger value="delivered">
                <Package className="h-4 w-4 mr-2" />
                Livrées
              </TabsTrigger>
              <TabsTrigger value="all">Toutes</TabsTrigger>
            </TabsList>

            <TabsContent value={selectedTab} className="space-y-4">
              {filteredOrders.map((order) => (
                <Card key={order.id}>
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div>
                        <CardTitle>{order.patientName}</CardTitle>
                        <CardDescription>
                          Commande #{order.id} • {new Date(order.date).toLocaleDateString("fr-FR")}
                        </CardDescription>
                      </div>
                      <div className="flex gap-2">
                        {order.delivery && <Badge variant="secondary">Livraison</Badge>}
                        <Badge
                          variant={
                            order.status === "pending" ? "secondary" : order.status === "ready" ? "default" : "outline"
                          }
                        >
                          {order.status === "pending" ? "En attente" : order.status === "ready" ? "Prête" : "Livrée"}
                        </Badge>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <p className="text-sm font-medium mb-2">Médicaments :</p>
                      <div className="flex flex-wrap gap-2">
                        {order.medications.map((med, idx) => (
                          <Badge key={idx} variant="outline">
                            {med}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    {order.delivery && order.address && (
                      <div>
                        <p className="text-sm font-medium mb-1">Adresse de livraison :</p>
                        <p className="text-sm text-muted-foreground">{order.address}</p>
                      </div>
                    )}

                    <div className="flex gap-2">
                      {order.status === "pending" && (
                        <>
                          <Button size="sm">Marquer comme prête</Button>
                          <Button size="sm" variant="outline">
                            Proposer alternative
                          </Button>
                        </>
                      )}
                      {order.status === "ready" && order.delivery && <Button size="sm">Confirmer la livraison</Button>}
                      {order.status === "ready" && !order.delivery && <Button size="sm">Marquer comme retirée</Button>}
                      <Button size="sm" variant="outline" asChild>
                        <Link href={`/pharmacy/orders/${order.id}`}>Voir détails</Link>
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}

              {filteredOrders.length === 0 && (
                <Card>
                  <CardContent className="py-12 text-center">
                    <p className="text-muted-foreground">Aucune ordonnance dans cette catégorie</p>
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
