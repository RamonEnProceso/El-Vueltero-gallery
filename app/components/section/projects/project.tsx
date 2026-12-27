"use client"
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useInView } from "react-intersection-observer";
import ProjectContainer from "./canvas/projectContainer";
import { MOBILE_BREAKPOINT, PAGE_SIZE, getColumns, getPages } from "./grid";
import { Project } from "@/app/models/project";
import projectsData from "../../../data/projects.json";
import styles from "./project.module.css"

const projects = projectsData as Project[];
const TOTAL_PAGES = getPages(projects.length);

const MOBILE_QUERY = "(max-width: " + MOBILE_BREAKPOINT + "px)";

/** true mientras el ancho de pantalla sea de celular (se muestran 2 columnas). */
const useIsMobile = () => {
	const [isMobile, setIsMobile] = useState(
		() => typeof window !== "undefined" && window.matchMedia(MOBILE_QUERY).matches
	);

	useEffect(() => {
		const query = window.matchMedia(MOBILE_QUERY);
		const update = () => setIsMobile(query.matches);
		update();
		query.addEventListener("change", update);
		return () => query.removeEventListener("change", update);
	}, []);

	return isMobile;
};

const Projects = ({ projectsRef }: { projectsRef: React.RefObject<HTMLElement | null> }) => {
	// Página actual (catálogo): solo se montan los 6 proyectos de esta página
	const [page, setPage] = useState(0);
	const isMobile = useIsMobile();
	const columns = getColumns(isMobile);

	// Monta el canvas un poco antes de que la sección entre en pantalla
	const { ref: preloadRef, inView: preloaded } = useInView({
		triggerOnce: true,
		rootMargin: "900px",
	});
	// Pausa el render (frameloop) mientras la sección no está visible
	const { ref: visibleRef, inView: visible } = useInView();

	const sectionRef = useRef<HTMLElement | null>(null);
	const setSectionRef = useCallback(
		(node: HTMLElement | null) => {
			sectionRef.current = node;
			if (projectsRef) projectsRef.current = node;
		},
		[projectsRef]
	);

	const firstIndex = page * PAGE_SIZE;
	const pageItems = useMemo(
		() => projects.slice(firstIndex, firstIndex + PAGE_SIZE),
		[firstIndex]
	);

	const previous = () => setPage((p) => Math.max(0, p - 1));
	const next = () => setPage((p) => Math.min(TOTAL_PAGES - 1, p + 1));

	return (
		<section ref={setSectionRef} className={styles.projects}>
			<h3 ref={preloadRef} className={styles.title}>Projectos</h3>
			<div ref={visibleRef} className={styles.canvasWrap}>
				{preloaded && (
					<ProjectContainer
						projects={pageItems}
						firstIndex={firstIndex}
						columns={columns}
						frameloop={visible ? "always" : "never"}
					/>
				)}
			</div>
			{TOTAL_PAGES > 1 && (
				<nav className={styles.nav} aria-label="Páginas de proyectos">
					<button type="button" onClick={previous} disabled={page === 0}>
						Anterior
					</button>
					<span className={styles.pageInfo}>
						{page + 1} / {TOTAL_PAGES}
					</span>
					<button type="button" onClick={next} disabled={page === TOTAL_PAGES - 1}>
						Siguiente
					</button>
				</nav>
			)}
		</section>
	);
};

export default Projects
