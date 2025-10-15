"use client"

import { useState } from "react"
import { useTranslation } from "react-i18next"
import { ProtectedRoute } from "@/components/protected-route"
import { Header } from "@/components/header"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { ArrowLeft, Search, AlertTriangle, Package } from "lucide-react"
import Link from "next/link"

const mockInventory = [
  { id: "1", name: "Aspirine 100mg", stock: 250, minStock: 50, category: "Antalgique" },
  { id: "2", name: "Paracétamol 1g", stock: 180, minStock: 100, category: "Antalgique" },
  { id: "3", name: "Ibuprofène 400mg", stock: 35, minStock: 50, category: "Anti-inflammatoire" },
  { id: "4", name: "Amoxicilline 500mg", stock: 15, minStock: 30, category: "Antibiotique" },
  { id: "5", name: "Lisinopril 10mg", stock: 120, minStock: 40, category: "Antihypertenseur" },
]

export default function PharmacyInventoryPage() {
  const { t } = useTranslation()
  const [searchTerm, setSearchTerm] = useState("")

  const filteredInventory = mockInventory.filter((item) => item.name.toLowerCase().includes(searchTerm.toLowerCase()))

  const lowStockItems = mockInventory.filter((item) => item.stock < item.minStock)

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

          <div className="mb-8 flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold mb-2 text-balance">Gestion du stock</h1>
              <p className="text-muted-foreground">Inventaire des médicaments</p>
            </div>
            <Button>
              <Package className="h-4 w-4 mr-2" />
              Nouvelle commande
            </Button>
          </div>

          {/* Low Stock Alert */}
          {lowStockItems.length > 0 && (
            <Card className="mb-6 border-amber-500/50 bg-amber-500/10">
              <CardHeader>
                <div className="flex items-center gap-2">
                  <AlertTriangle className="h-5 w-5 text-amber-600" />
                  <CardTitle className="text-amber-900 dark:text-amber-100">Stock faible</CardTitle>
                </div>
                <CardDescription className="text-amber-800 dark:text-amber-200">
                  {lowStockItems.length} produit(s) nécessitent un réapprovisionnement
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {lowStockItems.map((item) => (
                    <Badge key={item.id} variant="outline" className="border-amber-500">
                      {item.name} ({item.stock} restants)
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}

          {/* Search */}
          <Card className="mb-6">
            <CardContent className="pt-6">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Rechercher un médicament..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </CardContent>
          </Card>

          {/* Inventory Table */}
          <Card>
            <CardHeader>
              <CardTitle>Inventaire</CardTitle>
              <CardDescription>{filteredInventory.length} produits</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {filteredInventory.map((item) => (
                  <div key={item.id} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <p className="font-medium">{item.name}</p>
                        {item.stock < item.minStock && (
                          <Badge variant="destructive" className="text-xs">
                            Stock faible
                          </Badge>
                        )}
                      </div>
                      <p className="text-sm text-muted-foreground">{item.category}</p>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="text-right">
                        <p className="text-2xl font-bold">{item.stock}</p>
                        <p className="text-xs text-muted-foreground">Min: {item.minStock}</p>
                      </div>
                      <Button size="sm" variant="outline">
                        Modifier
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
