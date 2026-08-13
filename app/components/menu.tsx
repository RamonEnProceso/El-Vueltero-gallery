import Image from "next/image"
import styles from "./menu.module.css"

const Menu = () =>{
    return <div className={styles.menu}>
        <div className={styles.icon}>
            <a href="/">
                <Image src="./assets/background/stamp.webp"
                alt="Icono de Menu"
                width={70}
                height={74}
                ></Image>
            </a>
        </div>
        <ul className={styles.menuButtonsContainer}>
            <li><a href="/">Galería</a></li>
            <li><a  href="">Proyectos</a></li>
            <li><a  href="#/tec">TEC</a></li>
            <li><a href="">Sobre Mi</a></li>
        </ul>
        <div className={styles.background}></div>
    </div>
}

export default Menu