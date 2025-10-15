"use client"

import i18n from "i18next"
import { initReactI18next } from "react-i18next"

// Import translation files
import translationFR from "@/locales/fr/translation.json"
import translationEN from "@/locales/en/translation.json"
import translationAR from "@/locales/ar/translation.json"

const resources = {
  fr: { translation: translationFR },
  en: { translation: translationEN },
  ar: { translation: translationAR },
}

i18n.use(initReactI18next).init({
  resources,
  lng: typeof window !== "undefined" ? localStorage.getItem("i18nextLng") || "fr" : "fr",
  fallbackLng: "fr",
  supportedLngs: ["fr", "en", "ar"],
  interpolation: {
    escapeValue: false,
  },
})

export default i18n
