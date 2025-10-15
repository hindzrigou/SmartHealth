"use client"

import { useTranslation } from "react-i18next"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Brain, Calendar, FileText, Pill, Shield, Clock, Users, Award } from "lucide-react"
import Link from "next/link"
import Image from "next/image"

export default function HomePage() {
  const { t } = useTranslation()

  const features = [
    {
      icon: Brain,
      title: t("features.aiDiagnosis.title"),
      description: t("features.aiDiagnosis.description"),
    },
    {
      icon: Calendar,
      title: t("features.appointments.title"),
      description: t("features.appointments.description"),
    },
    {
      icon: FileText,
      title: t("features.ehr.title"),
      description: t("features.ehr.description"),
    },
    {
      icon: Pill,
      title: t("features.prescriptions.title"),
      description: t("features.prescriptions.description"),
    },
  ]

  const stats = [
    { icon: Users, value: "10,000+", label: "Patients actifs" },
    { icon: Award, value: "500+", label: "Médecins certifiés" },
    { icon: Clock, value: "24/7", label: "Disponibilité" },
    { icon: Shield, value: "100%", label: "Sécurisé RGPD" },
  ]

  return (
    <div className="flex min-h-screen flex-col">
      <Header />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative overflow-hidden bg-gradient-to-b from-primary/5 via-background to-background py-20 md:py-32">
          <div className="container">
            <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 items-center">
              <div className="space-y-8">
                <div className="space-y-4">
                  <h1 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl lg:text-7xl text-balance">
                    {t("hero.title")}
                  </h1>
                  <p className="text-lg text-muted-foreground md:text-xl text-pretty">{t("hero.subtitle")}</p>
                </div>
                <div className="flex flex-col sm:flex-row gap-4">
                  <Button size="lg" asChild className="text-lg">
                    <Link href="/signup">{t("hero.cta")}</Link>
                  </Button>
                  <Button size="lg" variant="outline" asChild className="text-lg bg-transparent">
                    <Link href="/about">En savoir plus</Link>
                  </Button>
                </div>
              </div>

              <div className="relative">
                <div className="relative aspect-square overflow-hidden rounded-2xl bg-gradient-to-br from-primary/20 to-accent/20">
                  <Image
                    src="/modern-medical-doctor-with-tablet-in-bright-hospit.jpg"
                    alt="Medical professional"
                    fill
                    className="object-cover"
                    priority
                  />
                </div>
                <div className="absolute -bottom-6 -left-6 bg-card p-6 rounded-xl shadow-lg border">
                  <div className="flex items-center gap-4">
                    <div className="h-12 w-12 rounded-full bg-accent flex items-center justify-center">
                      <Brain className="h-6 w-6 text-accent-foreground" />
                    </div>
                    <div>
                      <p className="font-semibold">Assistant IA</p>
                      <p className="text-sm text-muted-foreground">Disponible 24/7</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-16 bg-muted/50">
          <div className="container">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {stats.map((stat, index) => (
                <div key={index} className="text-center space-y-2">
                  <div className="flex justify-center">
                    <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center">
                      <stat.icon className="h-6 w-6 text-primary" />
                    </div>
                  </div>
                  <p className="text-3xl font-bold text-primary">{stat.value}</p>
                  <p className="text-sm text-muted-foreground">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-20">
          <div className="container">
            <div className="text-center space-y-4 mb-12">
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl text-balance">
                {t("hero.features")}
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
                Une plateforme complète pour gérer votre santé en toute simplicité
              </p>
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
              {features.map((feature, index) => (
                <Card key={index} className="border-2 hover:border-primary/50 transition-colors">
                  <CardHeader>
                    <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                      <feature.icon className="h-6 w-6 text-primary" />
                    </div>
                    <CardTitle className="text-xl">{feature.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-base">{feature.description}</CardDescription>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* How It Works */}
        <section className="py-20 bg-muted/50">
          <div className="container">
            <div className="text-center space-y-4 mb-12">
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl text-balance">Comment ça marche ?</h2>
            </div>

            <div className="grid gap-8 md:grid-cols-3">
              <div className="text-center space-y-4">
                <div className="mx-auto h-16 w-16 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-2xl font-bold">
                  1
                </div>
                <h3 className="text-xl font-semibold">Créez votre compte</h3>
                <p className="text-muted-foreground">
                  Inscrivez-vous en quelques minutes et complétez votre profil médical
                </p>
              </div>
              <div className="text-center space-y-4">
                <div className="mx-auto h-16 w-16 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-2xl font-bold">
                  2
                </div>
                <h3 className="text-xl font-semibold">Consultez l'assistant IA</h3>
                <p className="text-muted-foreground">
                  Décrivez vos symptômes et recevez des recommandations personnalisées
                </p>
              </div>
              <div className="text-center space-y-4">
                <div className="mx-auto h-16 w-16 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-2xl font-bold">
                  3
                </div>
                <h3 className="text-xl font-semibold">Prenez rendez-vous</h3>
                <p className="text-muted-foreground">Réservez avec un médecin spécialisé à l'heure qui vous convient</p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20">
          <div className="container">
            <Card className="bg-gradient-to-r from-primary to-accent text-primary-foreground border-0">
              <CardContent className="p-12 text-center space-y-6">
                <h2 className="text-3xl font-bold tracking-tight sm:text-4xl text-balance">
                  Prêt à prendre soin de votre santé ?
                </h2>
                <p className="text-lg max-w-2xl mx-auto text-primary-foreground/90 text-pretty">
                  Rejoignez des milliers de patients qui font confiance à SmartHealth pour leur santé
                </p>
                <Button size="lg" variant="secondary" asChild className="text-lg">
                  <Link href="/signup">{t("common.signup")}</Link>
                </Button>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Testimonials */}
        <section className="py-20 bg-muted/50">
          <div className="container">
            <div className="text-center space-y-4 mb-12">
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl text-balance">Ce que disent nos patients</h2>
            </div>

            <div className="grid gap-6 md:grid-cols-3">
              {[
                {
                  name: "Marie Dubois",
                  role: "Patiente",
                  content:
                    "SmartHealth a révolutionné ma façon de gérer ma santé. L'assistant IA est incroyablement utile !",
                  rating: 5,
                },
                {
                  name: "Dr. Jean Martin",
                  role: "Cardiologue",
                  content: "Une plateforme intuitive qui facilite la communication avec mes patients. Très satisfait !",
                  rating: 5,
                },
                {
                  name: "Sophie Laurent",
                  role: "Patiente",
                  content: "Prendre rendez-vous n'a jamais été aussi simple. Je recommande vivement !",
                  rating: 5,
                },
              ].map((testimonial, index) => (
                <Card key={index}>
                  <CardContent className="p-6 space-y-4">
                    <div className="flex gap-1">
                      {Array.from({ length: testimonial.rating }).map((_, i) => (
                        <svg key={i} className="h-5 w-5 fill-primary" viewBox="0 0 20 20">
                          <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                        </svg>
                      ))}
                    </div>
                    <p className="text-muted-foreground italic">"{testimonial.content}"</p>
                    <div>
                      <p className="font-semibold">{testimonial.name}</p>
                      <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
