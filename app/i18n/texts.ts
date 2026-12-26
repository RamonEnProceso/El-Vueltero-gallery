export type Lan = "ES" | "EN"

export const texts = {
    ES: {
        buttongallery: "Explorar galería",
        aboutMe: "Sobre mí",
        projects: "Proyectos"
    },
    EN: {
        buttongallery: "View Portfolio",
        aboutMe: "About me",
        projects: "Projects"
    }
}

export type Language = keyof typeof texts
