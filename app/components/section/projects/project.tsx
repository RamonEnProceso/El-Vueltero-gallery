"use client"
import { useInView } from "react-intersection-observer"
import ProjectContainer from "./canvas/projectContainer";

const Projects = ({projectsRef}:{projectsRef:React.RefObject<HTMLElement| null>}) =>{

        const { ref, inView } = useInView({
                triggerOnce: true,
                rootMargin: "900px",
        });

        return <section ref={projectsRef}>
                <h3 style={{position:"absolute", width:"100%",display:"flex",justifyContent: "center", margin:"50px 0 0 0", fontSize:"50px"}}>Projectos</h3>
                <div ref={ref} style={{ minHeight: "600px" }}>
                        {inView && <ProjectContainer></ProjectContainer>}
                </div>
        </section>
}

export default Projects