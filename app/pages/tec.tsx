"use client"
import Menu from "../components/menu";
import TECHero from "../components/projects/tec/section/TECHero";
import { TECAbout } from "../components/projects/tec/section/TECAbout";
import { TECStickers } from "../components/projects/tec/section/TECStickers";
import Separator from "../components/separator";
import { LanguageProvider } from "../i18n/LanguageContext";

export default function Tec() {
  return (<div>
    <LanguageProvider>
      <Menu/>
      <Separator/>
      <TECHero/>
      <Separator/>
      <TECAbout/>
      <Separator/>
      <TECStickers/>
      <Separator/>
    </LanguageProvider>
  </div>
  );
}