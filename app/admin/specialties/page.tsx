"use client"

import type React from "react"

import { useState } from "react"
import { ProtectedRoute } from "@/components/protected-route"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Stethoscope, Plus, Pencil, Trash2, Search } from "lucide-react"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"

export default function SpecialtiesPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false)
  const [editingSpecialty, setEditingSpecialty] = useState<any>(null)

  const [specialties, setSpecialties] = useState([
    { id: 1, name: "Cardiology", nameAr: "أمراض القلب", description: "Heart and cardiovascular system", icon: "❤️" },
    { id: 2, name: "Dermatology", nameAr: "الأمراض الجلدية", description: "Skin, hair, and nails", icon: "🩺" },
    { id: 3, name: "Neurology", nameAr: "طب الأعصاب", description: "Brain and nervous system", icon: "🧠" },
    { id: 4, name: "Pediatrics", nameAr: "طب الأطفال", description: "Medical care for children", icon: "👶" },
    { id: 5, name: "Orthopedics", nameAr: "جراحة العظام", description: "Bones, joints, and muscles", icon: "🦴" },
    { id: 6, name: "Psychiatry", nameAr: "الطب النفسي", description: "Mental health", icon: "🧘" },
  ])

  const [formData, setFormData] = useState({
    name: "",
    nameAr: "",
    description: "",
    icon: "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (editingSpecialty) {
      setSpecialties(specialties.map((s) => (s.id === editingSpecialty.id ? { ...s, ...formData } : s)))
      setEditingSpecialty(null)
    } else {
      setSpecialties([...specialties, { id: Date.now(), ...formData }])
    }
    setFormData({ name: "", nameAr: "", description: "", icon: "" })
    setIsAddDialogOpen(false)
  }

  const handleEdit = (specialty: any) => {
    setEditingSpecialty(specialty)
    setFormData({
      name: specialty.name,
      nameAr: specialty.nameAr,
      description: specialty.description,
      icon: specialty.icon,
    })
    setIsAddDialogOpen(true)
  }

  const handleDelete = (id: number) => {
    if (confirm("Are you sure you want to delete this specialty?")) {
      setSpecialties(specialties.filter((s) => s.id !== id))
    }
  }

  const filteredSpecialties = specialties.filter(
    (s) =>
      s.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.nameAr.includes(searchQuery) ||
      s.description.toLowerCase().includes(searchQuery.toLowerCase()),
  )

  return (
    <ProtectedRoute allowedRoles={["admin"]}>
      <div className="border-b bg-white shadow-sm">
        <div className="px-8 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-slate-900 flex items-center gap-3">
                <Stethoscope className="h-8 w-8 text-teal-600" />
                Medical Specialties
              </h1>
              <p className="text-slate-600 mt-1">Manage medical specialties for doctors</p>
            </div>
            <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
              <DialogTrigger asChild>
                <Button className="bg-teal-600 hover:bg-teal-700">
                  <Plus className="h-4 w-4 mr-2" />
                  Add Specialty
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>{editingSpecialty ? "Edit Specialty" : "Add New Specialty"}</DialogTitle>
                  <DialogDescription>
                    {editingSpecialty ? "Update the specialty information" : "Create a new medical specialty"}
                  </DialogDescription>
                </DialogHeader>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <Label htmlFor="name">Name (English)</Label>
                    <Input
                      id="name"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="nameAr">Name (Arabic)</Label>
                    <Input
                      id="nameAr"
                      value={formData.nameAr}
                      onChange={(e) => setFormData({ ...formData, nameAr: e.target.value })}
                      required
                      dir="rtl"
                    />
                  </div>
                  <div>
                    <Label htmlFor="description">Description</Label>
                    <Textarea
                      id="description"
                      value={formData.description}
                      onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="icon">Icon (Emoji)</Label>
                    <Input
                      id="icon"
                      value={formData.icon}
                      onChange={(e) => setFormData({ ...formData, icon: e.target.value })}
                      placeholder="❤️"
                      required
                    />
                  </div>
                  <div className="flex gap-2">
                    <Button type="submit" className="flex-1 bg-teal-600 hover:bg-teal-700">
                      {editingSpecialty ? "Update" : "Create"}
                    </Button>
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => {
                        setIsAddDialogOpen(false)
                        setEditingSpecialty(null)
                        setFormData({ name: "", nameAr: "", description: "", icon: "" })
                      }}
                    >
                      Cancel
                    </Button>
                  </div>
                </form>
              </DialogContent>
            </Dialog>
          </div>
        </div>
      </div>

      <div className="p-8">
        <Card className="border-0 shadow-md mb-6">
          <CardContent className="p-6">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
              <Input
                placeholder="Search specialties..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
          </CardContent>
        </Card>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {filteredSpecialties.map((specialty) => (
            <Card key={specialty.id} className="border-0 shadow-md hover:shadow-lg transition-shadow">
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span className="text-3xl">{specialty.icon}</span>
                    <div>
                      <div className="text-lg">{specialty.name}</div>
                      <div className="text-sm font-normal text-slate-600" dir="rtl">
                        {specialty.nameAr}
                      </div>
                    </div>
                  </div>
                </CardTitle>
                <CardDescription>{specialty.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    className="flex-1 bg-transparent"
                    onClick={() => handleEdit(specialty)}
                  >
                    <Pencil className="h-4 w-4 mr-2" />
                    Edit
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    className="text-red-600 hover:text-red-700 hover:bg-red-50 bg-transparent"
                    onClick={() => handleDelete(specialty.id)}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </ProtectedRoute>
  )
}
