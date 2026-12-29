"use client"
import { createContext, useState, useContext } from "react"
import type { artwork } from "@/app/models/artwork"

type ArtworkContextType = {
    contextArtwork: artwork | null
    setContextArtwork: (artwork: artwork | null) => void
    closeArtwork: () => void
}

const ArtworkContext = createContext<ArtworkContextType | null>(null)

export const useArtwork = () => {
    const ctx = useContext(ArtworkContext)
    if (!ctx) {
        throw new Error("useArtwork must be used within ArtworkProvider")
    }
    return ctx
}

export const ArtworkProvider = ({ children }: { children: React.ReactNode }) => {
    const [contextArtwork, setContextArtwork] = useState<artwork | null>(null)

    const closeArtwork = () => setContextArtwork(null)

    return (
        <ArtworkContext.Provider value={{ contextArtwork, setContextArtwork, closeArtwork }}>
            {children}
        </ArtworkContext.Provider>
    )
}
