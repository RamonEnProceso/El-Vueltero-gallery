import { useEffect, useRef, useState } from "react";
import { useGLTF, useAnimations } from "@react-three/drei";
import { useFrame, useThree, type ThreeEvent } from "@react-three/fiber";
import * as THREE from "three";
import { useTecNavigation } from "./hook/useTecNavigation";
import { useTecBehavior } from "./hook/useTecBehaviour";

const ANIMATION_SPEED = 1; // 1 = normal, 0.5 = mitad, 2 = doble
const WALK_AREA_NAME = "walkingMesh"; // mesh que delimita el área caminable (se oculta en runtime)

export function TecModel() {
  const group = useRef<THREE.Group>(null); // root del GLTF (para el mixer)
  const tecRef = useRef<THREE.Object3D | null>(null); // solo el personaje TEC (lo que se mueve)
  const { scene, animations } = useGLTF("GLTFs/TEC.gltf");
  const { actions, mixer } = useAnimations(animations, group);
  const { camera } = useThree();

  // Estado (y no ref) para que useTecNavigation reciba el mesh: el GLTF carga
  // asíncrono, así que hay que re-renderizar cuando aparece el WalkArea; con un
  // ref el hook se quedaba con null y TEC nunca caminaba.
  const [walkArea, setWalkArea] = useState<THREE.Mesh | null>(null);

  useEffect(() => {
    mixer.timeScale = ANIMATION_SPEED;

    const found = scene.getObjectByName(WALK_AREA_NAME) as THREE.Mesh | undefined;
    if (found) {
      found.visible = false; // se oculta pero sigue intersectable por el Raycaster
      setWalkArea(found);
    } else {
      console.warn(`No se encontró "${WALK_AREA_NAME}" en el modelo`);
    }

    // El personaje es el nodo "TEC" (hijo del root). Hay que moverlo a ÉL y no al
    // root: si no, al caminar se mueve todo el cuarto (paredes, mesa, pasillo) y la
    // cámara "rota" para seguirlo.
    const tec = scene.getObjectByName("TEC");
    if (tec) {
      tecRef.current = tec;
    } else {
      console.warn('No se encontró "TEC" en el modelo');
    }

    // La notebook es un prop hermano de TEC en el GLTF: al mover a TEC se quedaba
    // fija en el centro del cuarto. La re-parentamos bajo TEC con attach(), que
    // conserva su posición/rotación mundial, para que siga al personaje al caminar.
    const notebook = scene.getObjectByName("Notebook");
    if (notebook && tec) {
      tec.attach(notebook);
    } else {
      console.warn('No se encontró "Notebook" en el modelo');
    }
  }, [scene, mixer]);

  const { pickRandomWalkTarget, isPointInWalkArea } = useTecNavigation(walkArea);
  const { update, triggerGreeting } = useTecBehavior();

  useFrame((_, delta) => {
    if (!tecRef.current) return;
    update(delta, tecRef.current, camera, actions, pickRandomWalkTarget, isPointInWalkArea);
  });

  function handleClick(e: ThreeEvent<MouseEvent>) {
    e.stopPropagation(); // no dejes que el click se propague a otra cosa detrás
    triggerGreeting();
  }

  return <primitive object={scene} ref={group} onClick={handleClick} />;
}

useGLTF.preload("GLTFs/TEC.gltf");