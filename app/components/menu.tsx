"use client"
import Image from "next/image"
import styles from "./menu.module.css"
import { Link } from "react-router-dom"

const Menu = () =>{
    return <div className={styles.menu}>
        <div className={styles.icon}>
            <Link to="/" state={{ scrollTo: "landing" }}>
                <Image src="./assets/background/stamp.webp"
                alt="Icono de Menu"
                width={70}
                height={74}
                ></Image>
            </Link>
        </div>
        <ul className={styles.menuButtonsContainer}>
            <li><Link to="/" state={{ scrollTo: "gallery" }}>Galería</Link></li>
            <li><Link to="/" state={{ scrollTo: "projects" }}>Proyectos</Link></li>
            <li><Link to="/" state={{ scrollTo: "aboutMe" }}>Sobre Mi</Link></li>
        </ul>
        <div className={styles.background}></div>
    </div>
}

export default Menu