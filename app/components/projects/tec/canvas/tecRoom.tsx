import { Suspense, useRef } from "react";
import { Canvas, useThree } from "@react-three/fiber";
import { OrthographicCamera } from "@react-three/drei";
import * as THREE from "three";
import { TecModel } from "./tecModel";
import { useContainerResize } from "./hook/useContainerResize";
import { useFitCameraToScene } from "./hook/useFitCameraScreen";
import styles from "../tec.module.css"

/**
 * Vive DENTRO del <Canvas> para acceder al contexto de R3F (useThree/useFrame).
 * Toma la escena y la cámara ya creadas y les aplica el encuadre del cuarto.
 */
function CameraFitter({ aspect }: { aspect: number }) {
  const scene = useThree((state) => state.scene);
  const camera = useThree((state) => state.camera) as THREE.OrthographicCamera;

  useFitCameraToScene(scene, camera, aspect);

  return null;
}

export function TecRoom() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { width, height } = useContainerResize(containerRef);

  const aspect = height > 0 ? width / height : 1;

  return (
    <div ref={containerRef} className={styles.canvas}>
      {width > 0 && height > 0 && (
        <Canvas>
          <OrthographicCamera makeDefault near={0.1} far={1000} position={[0, 2, 5]} />
          <CameraFitter aspect={aspect} />
          <Suspense fallback={null}>
            <TecModel />
          </Suspense>
        </Canvas>
      )}
    </div>
  );
}
