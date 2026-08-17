import { useRef, useCallback } from "react";
import * as THREE from "three";

export function useTecNavigation(walkAreaMesh: THREE.Mesh | null) {
  const raycaster = useRef(new THREE.Raycaster());

  const pickRandomWalkTarget = useCallback((): THREE.Vector3 | null => {
    if (!walkAreaMesh) return null;

    const box = new THREE.Box3().setFromObject(walkAreaMesh);
    const rayOrigin = new THREE.Vector3();
    const downDir = new THREE.Vector3(0, -1, 0);

    for (let attempts = 0; attempts < 30; attempts++) {
      const x = THREE.MathUtils.lerp(box.min.x, box.max.x, Math.random());
      const z = THREE.MathUtils.lerp(box.min.z, box.max.z, Math.random());
      rayOrigin.set(x, box.max.y + 1, z);

      raycaster.current.set(rayOrigin, downDir);
      const hits = raycaster.current.intersectObject(walkAreaMesh);

      if (hits.length > 0) return hits[0].point;
    }
    return null;
  }, [walkAreaMesh]);

  return { pickRandomWalkTarget };
}