"use client"
import Image from "next/image"
import { useEffect } from "react"
import styles from "./artWindow.module.css"
import { useArtwork } from "./artworkContext"

export const ArtworkWindow = () => {
  const { contextArtwork, closeArtwork } = useArtwork()

  useEffect(() => {
    if (!contextArtwork) return

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeArtwork()
    }

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = "hidden"
    window.addEventListener("keydown", handleKeyDown)

    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener("keydown", handleKeyDown)
    }
  }, [contextArtwork, closeArtwork])

  if (!contextArtwork) return null

  return (
    <div
      className={styles.overlay}
      onClick={closeArtwork}
      role="dialog"
      aria-modal="true"
      aria-label={contextArtwork.title}
    >
      <div className={styles.window} onClick={(e) => e.stopPropagation()}>
        <button
          className={styles.close}
          onClick={closeArtwork}
          aria-label="Cerrar"
        >
          ×
        </button>
        <div className={styles.frame}>
          <Image
            src={contextArtwork.url}
            alt={contextArtwork.title}
            width={0}
            height={0}
            sizes="(max-width: 760px) 100vw, 75vw"
            className={styles.image}
          />
          <aside className={styles.details}>
            <div className={styles.detailsBorder}>
            <div className={styles.detailsTitleDate}>
              <h2 className={styles.title}>{contextArtwork.title}</h2>
              <p className={styles.date}>{contextArtwork.date.split("-")[0]}</p>
            </div>
            <p className={styles.description}>{contextArtwork.description}</p>
            </div>
          </aside>
        </div>
      </div>
    </div>
  )
}
