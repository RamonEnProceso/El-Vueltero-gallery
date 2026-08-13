"use client"
import Gallery from "../components/section/gallery/gallery";
import Landing from "../components/section/landing/landing";
import Separator from "../components/separator";
import { LanguageProvider } from "../i18n/LanguageContext";
import Menu from "../components/menu";
import { useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";

export default function Home() {

  const aboutRef = useRef<HTMLElement>(null);
  const galleryRef = useRef<HTMLElement>(null);
  const location = useLocation();

  const scrollTo = (ref: React.RefObject<HTMLElement| null>) => {
    ref.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    const state = location.state as { scrollTo?: string } | null;
    if (state?.scrollTo === "gallery") {
      scrollTo(galleryRef);
    }
  }, [location]);

  return (
    <div >
      <main>
        <LanguageProvider>
          <Menu></Menu>
          <Landing onGallery={()=>scrollTo(galleryRef)}></Landing>
          <Separator></Separator>
          <Gallery galleryRef={galleryRef}></Gallery>
          <Separator></Separator>
        </LanguageProvider>
      </main>
    </div>
  );
}
