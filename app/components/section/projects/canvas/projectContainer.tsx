"use client"
import { Canvas, useThree } from "@react-three/fiber";
import { Suspense, memo, useCallback, useLayoutEffect, useMemo } from "react";
import * as THREE from "three";
import ProjectBox from "./projectBox";
import { Project } from "@/app/models/project";
import { useNavigate } from "react-router-dom";
import { BASE_ZOOM, CAMERA_FOV, CAMERA_Z, getCameraFrame, getPosition, getRows } from "../grid";

const ROTATION: [number, number, number] = [0, -Math.PI / 2, 0];

// Objetos constantes: si cambian de identidad, R3F reconfigura el renderer en cada render.
const CAMERA_PROPS = {
  fov: CAMERA_FOV,
  zoom: BASE_ZOOM,
  near: 0.1,
  far: 100,
  position: [0, 0, CAMERA_Z] as [number, number, number],
};
const GL_PROPS = { antialias: false, powerPreference: "low-power" as const };
const DPR_RANGE: [number, number] = [1, 1.5];

type ProjectContainerProps = {
  /** Proyectos de la página actual (solo estos se montan). */
  projects: Project[];
  /** Índice global del primer proyecto de la página. */
  firstIndex: number;
  /** Columnas de la grilla (3 en escritorio, 2 en celular). */
  columns: number;
  frameloop: "always" | "never";
};

/**
 * Cámara fija: conserva el encuadre original (0, 0, 10 · zoom 2.2) y solo se
 * aleja lo justo si la grilla no entra. No sigue al scroll: los proyectos
 * cambian por páginas.
 */
const CameraRig = ({ columns, rows }: { columns: number; rows: number }) => {
  const camera = useThree((state) => state.camera) as THREE.PerspectiveCamera;
  const width = useThree((state) => state.size.width);
  const height = useThree((state) => state.size.height);

  const { zoom, y } = getCameraFrame(width, height, columns, rows);

  useLayoutEffect(() => {
    camera.position.set(0, y, CAMERA_Z);
    camera.zoom = zoom;
    camera.updateProjectionMatrix();
  }, [camera, y, zoom]);

  return null;
};

const ProjectContainer = ({ projects, firstIndex, columns, frameloop }: ProjectContainerProps) => {
  const navigate = useNavigate();
  const onSelect = useCallback((route: string) => navigate(route), [navigate]);

  const rows = getRows(projects.length, columns);

  // Posiciones de la página: se recalculan solo cuando cambia la página o la
  // cantidad de columnas, así las props de cada caja quedan estables (memo).
  // La clave incluye el índice para tolerar claves repetidas en el JSON.
  const items = useMemo(
    () =>
      projects.map((project, index) => ({
        key: project.key + "-" + (firstIndex + index),
        project,
        position: getPosition(index, columns, rows),
      })),
    [projects, firstIndex, columns, rows]
  );

  return (
    <Canvas
      camera={CAMERA_PROPS}
      dpr={DPR_RANGE}
      gl={GL_PROPS}
      shadows={false}
      flat
      frameloop={frameloop}
    >
      <CameraRig columns={columns} rows={rows} />
      {/* Suspense por caja: cada proyecto aparece apenas su textura carga */}
      {items.map(({ key, project, position }) => (
        <Suspense key={key} fallback={null}>
          <ProjectBox
            project={project}
            rotation={ROTATION}
            position={position}
            onSelect={onSelect}
          />
        </Suspense>
      ))}
    </Canvas>
  );
}

export default memo(ProjectContainer);
