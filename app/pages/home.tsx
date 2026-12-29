"use client"
import Gallery from "../components/section/gallery/gallery";
import Landing from "../components/section/landing/landing";
import Separator from "../components/separator";
import Projects from "../components/section/projects/project";
import { LanguageProvider } from "../i18n/LanguageContext";
import Menu from "../components/menu";
import { ArtworkWindow } from "../components/section/gallery/artWindow";
import { ArtworkProvider } from "../components/section/gallery/artworkContext";
import { useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";

export default function Home() {

  const landingRef = useRef<HTMLElement>(null);
  const galleryRef = useRef<HTMLElement>(null);
  const projectsRef = useRef<HTMLElement>(null);
  const aboutRef = useRef<HTMLElement>(null);
  const location = useLocation();

  const scrollTo = (ref: React.RefObject<HTMLElement| null>) => {
    ref.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    const state = location.state as { scrollTo?: string } | null;
    if (state?.scrollTo === "landing") {
      scrollTo(landingRef);
    }
    if (state?.scrollTo === "gallery") {
      scrollTo(galleryRef);
    }
    if (state?.scrollTo === "projects") {
      scrollTo(projectsRef);
    }
    /*if (state?.scrollTo === "aboutMe") {
      scrollTo(aboutMeRef);
    }*/
  }, [location]);

  return (
    <div >
      <main>
        <LanguageProvider>
          <ArtworkProvider>
            <Menu></Menu>
            <ArtworkWindow />
            <Landing onGallery={()=>scrollTo(galleryRef)} landingRef={landingRef}></Landing>
            <Separator></Separator>
            <Gallery galleryRef={galleryRef}></Gallery>
            <Separator></Separator>
            <Projects projectsRef={projectsRef}></Projects>
          </ArtworkProvider>
        </LanguageProvider>
      </main>
    </div>
  );
}
