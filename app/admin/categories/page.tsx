"use client"

import type React from "react"

import { useState } from "react"
import { ProtectedRoute } from "@/components/protected-route"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Tags, Plus, Pencil, Trash2, Search } from "lucide-react"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

export default function CategoriesPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false)
  const [editingCategory, setEditingCategory] = useState<any>(null)

  const [categories, setCategories] = useState([
    {
      id: 1,
      name: "Antibiotics",
      nameAr: "المضادات الحيوية",
      type: "medication",
      description: "Bacterial infection treatment",
      color: "bg-blue-100 text-blue-800",
    },
    {
      id: 2,
      name: "Blood Tests",
      nameAr: "فحوصات الدم",
      type: "lab_test",
      description: "Complete blood count and analysis",
      color: "bg-red-100 text-red-800",
    },
    {
      id: 3,
      name: "Pain Relief",
      nameAr: "مسكنات الألم",
      type: "medication",
      description: "Analgesics and pain management",
      color: "bg-green-100 text-green-800",
    },
    {
      id: 4,
      name: "Imaging",
      nameAr: "التصوير الطبي",
      type: "lab_test",
      description: "X-ray, MRI, CT scans",
      color: "bg-purple-100 text-purple-800",
    },
    {
      id: 5,
      name: "Vitamins",
      nameAr: "الفيتامينات",
      type: "medication",
      description: "Dietary supplements",
      color: "bg-yellow-100 text-yellow-800",
    },
  ])

  const [formData, setFormData] = useState({
    name: "",
    nameAr: "",
    type: "medication",
    description: "",
    color: "bg-blue-100 text-blue-800",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (editingCategory) {
      setCategories(categories.map((c) => (c.id === editingCategory.id ? { ...c, ...formData } : c)))
      setEditingCategory(null)
    } else {
      setCategories([...categories, { id: Date.now(), ...formData }])
    }
    setFormData({ name: "", nameAr: "", type: "medication", description: "", color: "bg-blue-100 text-blue-800" })
    setIsAddDialogOpen(false)
  }

  const handleEdit = (category: any) => {
    setEditingCategory(category)
    setFormData({
      name: category.name,
      nameAr: category.nameAr,
      type: category.type,
      description: category.description,
      color: category.color,
    })
    setIsAddDialogOpen(true)
  }

  const handleDelete = (id: number) => {
    if (confirm("Are you sure you want to delete this category?")) {
      setCategories(categories.filter((c) => c.id !== id))
    }
  }

  const filteredCategories = categories.filter(
    (c) =>
      c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.nameAr.includes(searchQuery) ||
      c.description.toLowerCase().includes(searchQuery.toLowerCase()),
  )

  return (
    <ProtectedRoute allowedRoles={["admin"]}>
      <div className="border-b bg-white shadow-sm">
        <div className="px-8 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-slate-900 flex items-center gap-3">
                <Tags className="h-8 w-8 text-purple-600" />
                Categories Management
              </h1>
              <p className="text-slate-600 mt-1">Manage medication and lab test categories</p>
            </div>
            <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
              <DialogTrigger asChild>
                <Button className="bg-purple-600 hover:bg-purple-700">
                  <Plus className="h-4 w-4 mr-2" />
                  Add Category
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>{editingCategory ? "Edit Category" : "Add New Category"}</DialogTitle>
                  <DialogDescription>
                    {editingCategory ? "Update the category information" : "Create a new category"}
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
                    <Label htmlFor="type">Type</Label>
                    <Select value={formData.type} onValueChange={(value) => setFormData({ ...formData, type: value })}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="medication">Medication</SelectItem>
                        <SelectItem value="lab_test">Lab Test</SelectItem>
                      </SelectContent>
                    </Select>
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
                    <Label htmlFor="color">Color Theme</Label>
                    <Select
                      value={formData.color}
                      onValueChange={(value) => setFormData({ ...formData, color: value })}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="bg-blue-100 text-blue-800">Blue</SelectItem>
                        <SelectItem value="bg-red-100 text-red-800">Red</SelectItem>
                        <SelectItem value="bg-green-100 text-green-800">Green</SelectItem>
                        <SelectItem value="bg-purple-100 text-purple-800">Purple</SelectItem>
                        <SelectItem value="bg-yellow-100 text-yellow-800">Yellow</SelectItem>
                        <SelectItem value="bg-pink-100 text-pink-800">Pink</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="flex gap-2">
                    <Button type="submit" className="flex-1 bg-purple-600 hover:bg-purple-700">
                      {editingCategory ? "Update" : "Create"}
                    </Button>
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => {
                        setIsAddDialogOpen(false)
                        setEditingCategory(null)
                        setFormData({
                          name: "",
                          nameAr: "",
                          type: "medication",
                          description: "",
                          color: "bg-blue-100 text-blue-800",
                        })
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
                placeholder="Search categories..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
          </CardContent>
        </Card>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {filteredCategories.map((category) => (
            <Card key={category.id} className="border-0 shadow-md hover:shadow-lg transition-shadow">
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <div>
                    <div className="text-lg">{category.name}</div>
                    <div className="text-sm font-normal text-slate-600" dir="rtl">
                      {category.nameAr}
                    </div>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${category.color}`}>
                    {category.type === "medication" ? "Medication" : "Lab Test"}
                  </span>
                </CardTitle>
                <CardDescription>{category.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    className="flex-1 bg-transparent"
                    onClick={() => handleEdit(category)}
                  >
                    <Pencil className="h-4 w-4 mr-2" />
                    Edit
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    className="text-red-600 hover:text-red-700 hover:bg-red-50 bg-transparent"
                    onClick={() => handleDelete(category.id)}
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
