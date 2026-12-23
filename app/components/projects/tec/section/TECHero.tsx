import { TecRoom } from "../canvas/tecRoom";
import styles from "../tec.module.css"

const TECHero = () =>{
    return (
        <section className={styles.tecSection}>
            <div className={styles.canvasContainer}>
                <TecRoom></TecRoom>
            </div>
            
        </section>
    )
}

export default TECHero;