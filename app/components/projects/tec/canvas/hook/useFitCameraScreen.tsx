import { useRef } from "react";
import * as THREE from "three";
import { useFrame } from "@react-three/fiber";

/**
 * Encuadra una OrthographicCamera para que toda la escena entre en pantalla.
 *
 * IMPORTANTE: debe llamarse DENTRO del <Canvas> (usa el contexto de R3F). Se
 * ejecuta en useFrame (y no en useEffect) porque el GLTF carga de forma asíncrona:
 * hay que esperar a que la bounding box de la escena deje de estar vacía.
 *
 * Se re-encuadra en cada frame. Es idempotente y barato (un Box3 sobre una escena
 * chica), y así no quedan estados viejos tras un hot-reload o un resize.
 */
export function useFitCameraToScene(
  scene: THREE.Object3D,
  camera: THREE.OrthographicCamera,
  aspect: number
) {
  const logged = useRef(false);

  useFrame(() => {
    const box = new THREE.Box3().setFromObject(scene);
    // Mientras el modelo no haya cargado, la caja está vacía: esperar.
    if (box.isEmpty()) return;

    const size = new THREE.Vector3();
    box.getSize(size);
    const center = new THREE.Vector3();
    box.getCenter(center);

    // El frustum vertical es un poco más grande que la altura real, con margen.
    const margin = 1;
    const frustumHeight = size.y * margin;
    const frustumWidth = frustumHeight * aspect;

    camera.left = -frustumWidth / 2;
    camera.right = frustumWidth / 2;
    camera.top = frustumHeight / 2;
    camera.bottom = -frustumHeight / 2;
    camera.near = 0.1;
    camera.far = size.length() * 3; // suficiente para no clippear nada

    // Cámara frontal: el personaje mira hacia -Z, así que la colocamos del lado
    // -Z (delante de su cara). La subimos un poco y la inclinamos hacia abajo con
    // lookAt() para ver más suelo y menos techo/pared.
    const distance = size.length();
    const lift = size.y * 0.2;     // cuánto sube la cámara respecto del centro
    const lookDown = size.y * 0.1 - 0.7; // cuánto baja la mira respecto del centro
    camera.position.set(center.x, center.y + lift, center.z - distance);
    camera.lookAt(center.x, center.y - lookDown, center.z);
    camera.updateMatrixWorld();

    camera.updateProjectionMatrix();

    if (!logged.current) {
      console.log(
        "Cámara fit -> pos:",
        camera.position.toArray().map((n) => n.toFixed(2)),
        "| rotY:",
        (camera.rotation.y / Math.PI).toFixed(2) + "π"
      );
      logged.current = true;
    }
  });
}
