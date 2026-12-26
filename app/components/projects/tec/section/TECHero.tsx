import Image from "next/image";
import { useLanguage } from "@/app/i18n/LanguageContext";
import type { Lan } from "@/app/i18n/texts";
import { TecRoom } from "../canvas/tecRoom";
import styles from "../tec.module.css"

const TECHeroTitle = ({ lan }: { lan: Lan }) =>{

    const imgLan: Record<Lan, string> = {"EN":"./assets/tec/TecHeroImgEN.webp", "ES":"./assets/tec/TecHeroImgES.webp"}

    return <div className={styles.heroTitleGrid}>
        <div className={styles.heroTitle}>
            <Image className={styles.heroTitleImage} src={imgLan[lan]} alt="TEC" width={341} height={148}/>
        </div>
    </div>
}

const TECHero = () =>{
    const { language } = useLanguage()

    return (
        <section className={styles.tecSection}>
            <div className={styles.canvasContainer}>
                <TECHeroTitle lan={language}/>
                <img className={styles.cornerDS} src="assets/tec/CornerDer.svg"/>
                <img className={styles.cornerII} src="assets/tec/CornerDer.svg"/>
                <img className={styles.cornerIS} src="assets/tec/CornerIzq.svg"/>
                <img className={styles.cornerDI} src="assets/tec/CornerIzq.svg"/>
                <TecRoom></TecRoom>
            </div>
        </section>
    )
}

export default TECHero;
