import styles from "../tec.module.css"
import Image from "next/image";

export const TECStickers = () =>{
    return<>
    <section className={styles.stickerSection}>
        <h2 className={styles.tecTitle} style={{textAlign:"center", width:"100%"}}>Stickers</h2>
        <div className={styles.stickerContainer}>
            <Image
            className={styles.sticker} 
            src="./assets/tec/stickers/TEC-Idle.webp" alt="TEC" width={300} height={300}/>
            <Image
            className={styles.sticker} 
            src="./assets/tec/stickers/TEC-Euforico.webp" alt="TEC" width={300} height={300}/>
            <Image
            className={styles.sticker} 
            src="./assets/tec/stickers/TEC-Cansado.webp" alt="TEC" width={300} height={300}/>
            <Image
            className={styles.sticker} 
            src="./assets/tec/stickers/TEC-Notebook.webp" alt="TEC" width={300} height={300}/>
            <Image
            className={styles.sticker} 
            src="./assets/tec/stickers/TEC-Saludando.webp" alt="TEC" width={300} height={300}/>
            <Image
            className={styles.sticker} 
            src="./assets/tec/stickers/TEC-Triste.webp" alt="TEC" width={300} height={300}/>
        </div>
    </section>
    </>
}