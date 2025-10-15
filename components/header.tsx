"use client"

import Link from "next/link"
import { useTranslation } from "react-i18next"
import { Button } from "@/components/ui/button"
import { LanguageSwitcher } from "@/components/language-switcher"
import { useAuth } from "@/lib/auth-context"
import { Heart, Menu, LogOut } from "lucide-react"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"

export function Header() {
  const { t } = useTranslation()
  const { user, logout } = useAuth()

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary">
            <Heart className="h-6 w-6 text-primary-foreground" fill="currentColor" />
          </div>
          <span className="text-xl font-bold text-primary">{t("common.appName")}</span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-6">
          <Link href="/" className="text-sm font-medium hover:text-primary transition-colors">
            {t("common.home")}
          </Link>
          <Link href="/about" className="text-sm font-medium hover:text-primary transition-colors">
            {t("common.about")}
          </Link>
          <Link href="/contact" className="text-sm font-medium hover:text-primary transition-colors">
            {t("common.contact")}
          </Link>
          <Link href="/faq" className="text-sm font-medium hover:text-primary transition-colors">
            {t("common.faq")}
          </Link>
        </nav>

        <div className="flex items-center gap-2">
          <LanguageSwitcher />
          {user ? (
            <>
              <Button variant="ghost" asChild className="hidden md:inline-flex">
                <Link href="/dashboard">{t("common.dashboard")}</Link>
              </Button>
              <Button variant="ghost" onClick={logout} className="hidden md:inline-flex">
                <LogOut className="h-4 w-4 mr-2" />
                {t("common.logout")}
              </Button>
            </>
          ) : (
            <>
              <Button variant="ghost" asChild className="hidden md:inline-flex">
                <Link href="/login">{t("common.login")}</Link>
              </Button>
              <Button asChild>
                <Link href="/signup">{t("common.signup")}</Link>
              </Button>
            </>
          )}

          {/* Mobile Menu */}
          <Sheet>
            <SheetTrigger asChild className="md:hidden">
              <Button variant="ghost" size="icon">
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent>
              <nav className="flex flex-col gap-4 mt-8">
                <Link href="/" className="text-lg font-medium hover:text-primary transition-colors">
                  {t("common.home")}
                </Link>
                <Link href="/about" className="text-lg font-medium hover:text-primary transition-colors">
                  {t("common.about")}
                </Link>
                <Link href="/contact" className="text-lg font-medium hover:text-primary transition-colors">
                  {t("common.contact")}
                </Link>
                <Link href="/faq" className="text-lg font-medium hover:text-primary transition-colors">
                  {t("common.faq")}
                </Link>
                {user ? (
                  <>
                    <Link href="/dashboard" className="text-lg font-medium hover:text-primary transition-colors">
                      {t("common.dashboard")}
                    </Link>
                    <button
                      onClick={logout}
                      className="text-lg font-medium hover:text-primary transition-colors text-left"
                    >
                      {t("common.logout")}
                    </button>
                  </>
                ) : (
                  <Link href="/login" className="text-lg font-medium hover:text-primary transition-colors">
                    {t("common.login")}
                  </Link>
                )}
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  )
}
