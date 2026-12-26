import { useRef, useCallback } from "react";
import * as THREE from "three";

// Cuántos puntos intermedios se muestrean entre el punto actual y el destino para
// confirmar que la línea recta no se sale del WalkArea. El área es un rectángulo
// con una muesca (la mesa), así que un trayecto recto puede cortar ese hueco.
const PATH_SAMPLES = 16;

export function useTecNavigation(walkAreaMesh: THREE.Mesh | null) {
  const raycaster = useRef(new THREE.Raycaster());

  // true si el segmento recto from→to (plano XZ) se mantiene dentro del WalkArea.
  // Los extremos ya se validaron aparte; solo se chequea el interior del trayecto.
  const isPathClear = useCallback(
    (from: THREE.Vector3, to: THREE.Vector3, rayTop: number): boolean => {
      if (!walkAreaMesh) return false;

      const downDir = new THREE.Vector3(0, -1, 0);
      for (let i = 1; i < PATH_SAMPLES; i++) {
        const t = i / PATH_SAMPLES;
        const x = THREE.MathUtils.lerp(from.x, to.x, t);
        const z = THREE.MathUtils.lerp(from.z, to.z, t);

        raycaster.current.set(new THREE.Vector3(x, rayTop, z), downDir);
        if (raycaster.current.intersectObject(walkAreaMesh).length === 0) {
          return false; // cayó fuera del área (hueco de la mesa o esquina cóncava)
        }
      }
      return true;
    },
    [walkAreaMesh]
  );

  const pickRandomWalkTarget = useCallback(
    (from?: THREE.Vector3): THREE.Vector3 | null => {
      if (!walkAreaMesh) return null;

      const box = new THREE.Box3().setFromObject(walkAreaMesh);
      const rayTop = box.max.y + 1;
      const downDir = new THREE.Vector3(0, -1, 0);

      for (let attempts = 0; attempts < 30; attempts++) {
        const x = THREE.MathUtils.lerp(box.min.x, box.max.x, Math.random());
        const z = THREE.MathUtils.lerp(box.min.z, box.max.z, Math.random());

        raycaster.current.set(new THREE.Vector3(x, rayTop, z), downDir);
        const hits = raycaster.current.intersectObject(walkAreaMesh);

        if (hits.length === 0) continue; // el punto quedó en el hueco

        const target = hits[0].point;

        // El punto de llegada es válido, pero la línea recta hasta él no debe
        // atravesar el hueco de la mesa ni salirse del área. Si lo hace, se
        // descarta este destino y se prueba otro.
        if (from && !isPathClear(from, target, rayTop)) continue;

        return target;
      }
      return null;
    },
    [walkAreaMesh, isPathClear]
  );

  const isPointInWalkArea = useCallback(
    (point: THREE.Vector3): boolean => {
      if (!walkAreaMesh) return false;
      const box = new THREE.Box3().setFromObject(walkAreaMesh);
      const rayTop = box.max.y + 1;
      raycaster.current.set(new THREE.Vector3(point.x, rayTop, point.z), new THREE.Vector3(0, -1, 0));
      return raycaster.current.intersectObject(walkAreaMesh).length > 0;
    },
    [walkAreaMesh]
  );

  return { pickRandomWalkTarget, isPointInWalkArea };
}
