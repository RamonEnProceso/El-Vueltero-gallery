"use client"
import Image from "next/image"
import styles from "./menu.module.css"
import { Link } from "react-router-dom"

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
            <li><Link to="/" state={{ scrollTo: "gallery" }}>Galería</Link></li>
            <li><a  href="">Proyectos</a></li>
            <li><Link to="/tec">TEC</Link></li>
            <li><a href="">Sobre Mi</a></li>
        </ul>
        <div className={styles.background}></div>
    </div>
}

export default Menu