"use client"

import { useAuth } from "@/lib/auth-context"
import { useRouter } from "next/navigation"
import { useEffect } from "react"

export default function DashboardPage() {
  const { user } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (!user) {
      router.push("/login")
      return
    }

    // Redirect to role-specific dashboard
    switch (user.role) {
      case "patient":
        router.push("/patient/dashboard")
        break
      case "doctor":
        router.push("/doctor/dashboard")
        break
      case "pharmacy":
        router.push("/pharmacy/dashboard")
        break
      case "laboratory":
        router.push("/laboratory/dashboard")
        break
      case "admin":
        router.push("/admin/dashboard")
        break
      default:
        router.push("/")
    }
  }, [user, router])

  return (
    <div className="flex min-h-screen items-center justify-center">
      <div className="text-center space-y-4">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent mx-auto" />
        <p className="text-muted-foreground">Redirection...</p>
      </div>
    </div>
  )
}
