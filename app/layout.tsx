import type React from "react"
import type { Metadata } from "next"
import { I18nProvider } from "@/components/i18n-provider"
import { AuthProvider } from "@/lib/auth-context"
import { Suspense } from "react"
import "./globals.css"

export const metadata: Metadata = {
  title: "SmartHealth - Télésanté accessible 24/7",
  description:
    "Plateforme de télésanté multilingue avec IA, prise de rendez-vous, dossiers médicaux électroniques et ordonnances numériques",
  generator: "v0.app",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="fr">
      <body className="font-sans antialiased">
        <Suspense fallback={<div>Loading...</div>}>
          <I18nProvider>
            <AuthProvider>{children}</AuthProvider>
          </I18nProvider>
        </Suspense>
      </body>
    </html>
  )
}
