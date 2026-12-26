import Image from "next/image";
import { useLanguage } from "@/app/i18n/LanguageContext";
import type { Lan } from "@/app/i18n/texts";
import styles from "../tec.module.css";

const aboutTECLan = {
    ES:["Tec es un mapache estudiante de la utn.","Lo bauticé como Tec mientras era miembro de la agrupación iTEC, pero ya lo venía esbozando desde mi primera aplicación web.", "Es un estudiante de Ingeniería en Sistemas y le gusta ayudar a otros.", "Su diseño está inspirado en mis amigos de la facultad."],
    EN:["Tec is a raccoon who studies at UTN.","I named him Tec while I was a member of the iTEC student organization, but I had already been sketching him since my first web application.", "He is a Systems Engineering student who enjoys helping others.", "His design is inspired by my friends from university."]}

const aboutTECRender = (lan:Lan) =>{
    return <>
    {
        aboutTECLan[lan].map((e, i)=>{
            return<p key={i}>{e}</p>
        })
    }
    </>
}

export const TECAbout = () =>{
    const { language } = useLanguage();
    return(<section className={styles.tecAboutSectionContainer}>
        <div className={styles.tecAboutSection}>
            <div className={styles.tecAboutSection_tecContainer}>
                <div className={styles.tecAboutSection_tec}>
                    <Image
                        className={styles.aboutImage} 
                        src="./assets/tec/stickers/TEC-Idle.webp" alt="TEC" width={688} height={732}/>
                    <Image
                        className={styles.aboutImage} 
                        src="./assets/tec/stickers/TEC-Euforico.webp" alt="TEC" width={688} height={732}/>
                    <Image
                        className={styles.aboutImage} 
                        src="./assets/tec/stickers/TEC-Cansado.webp" alt="TEC" width={688} height={732}/>
                </div>
            </div>
            <div className={styles.aboutTec1}>
                <h2 className={styles.tecTitle}>¿Quién es TEC?</h2>
                {aboutTECRender(language)}
            </div>
        </div>
    </section>)
}
