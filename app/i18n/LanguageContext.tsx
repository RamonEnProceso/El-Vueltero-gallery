"use client"
import { createContext, useState, useContext } from "react"
import type { Language } from "./texts"

type LanguageContextType = {
    language: Language
    setLanguage: (lang: Language) => void
    toggleLanguage: () => void
}

const LanguageContext = createContext<LanguageContextType | null>(null)

export const useLanguage = () => {
    const ctx = useContext(LanguageContext)
    if (!ctx) {
        throw new Error("useLanguage must be used within LanguageProvider")
    }
    return ctx
}

export const LanguageProvider = ({ children }: { children: React.ReactNode }) => {
    const [language, setLanguage] = useState<Language>("ES")

    const toggleLanguage = () => {
        setLanguage(language === "ES" ? "EN" : "ES")
    }

    return (
        <LanguageContext.Provider value={{ language, setLanguage, toggleLanguage }}>
            {children}
        </LanguageContext.Provider>
    )
}
