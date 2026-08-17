import { TecRoom } from "../canvas/tecRoom";
import styles from "../tec.module.css"

const TECHero = () =>{
    return (
        <section className={styles.tecSection}>
            <TecRoom></TecRoom>
        </section>
    )
}

export default TECHero;