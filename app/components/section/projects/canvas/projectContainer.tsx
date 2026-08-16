"use client"
import { Canvas } from "@react-three/fiber";
import { Suspense } from "react";
import ProjectBox from "./projectBox";
import { Project } from "@/app/models/project";
import projectsData from "../../../../data/projects.json"
import { useNavigate } from "react-router-dom";

const BOXES_PER_ROW = 3;
const X_GAP = 2.5;
const Y_GAP = 2.5;

const ProjectContainer = () => {
  const projects = projectsData as Project[];
  const navigate = useNavigate();

  return (
    <div style={{width:"100%", height: "600px"}}>
      <Canvas
        camera={{ zoom: 2.2, position: [0, 0, 10] }}
        dpr={[1, 1.5]}
        gl={{ antialias: false, powerPreference: "low-power" }}
        shadows={false}
        flat
      >
        <Suspense fallback={null}>
          {projects.map((project, index) => {
            const row = Math.floor(index / BOXES_PER_ROW);
            const col = index % BOXES_PER_ROW;
            const rowWidth = (BOXES_PER_ROW - 1) * X_GAP;
            const x = col * X_GAP - rowWidth / 2;
            const y = -row * Y_GAP;

            return (
              <ProjectBox
                key={project.key}
                project={project}
                rotation={[0, Math.PI / -2, 0]}
                position={[x, y, -1]}
                onSelect={() => navigate(project.route)}
              />
            )
          })}
        </Suspense>
      </Canvas>
    </div>
  );
}

export default ProjectContainer;