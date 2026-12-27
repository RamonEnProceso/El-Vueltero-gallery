import { memo, useMemo, useRef, useState, useEffect } from "react";
import * as THREE from "three";
import { useGLTF, useAnimations, useTexture, useCursor } from "@react-three/drei";
import { clone as cloneSkeleton } from "three/examples/jsm/utils/SkeletonUtils.js";
import { ProjectBoxProps } from "@/app/models/project";
import { useFrame } from "@react-three/fiber";

const ProjectBox = ({ project, position, rotation, onSelect }: ProjectBoxProps) => {
  const { scene, animations } = useGLTF("./GLTFs/box.gltf");

  const coverTexture = useTexture(project.texture);

  const clonedScene = useMemo(() => {
    coverTexture.flipY = false;
    coverTexture.colorSpace = THREE.SRGBColorSpace;
    coverTexture.needsUpdate = true;

    const clone = cloneSkeleton(scene);

    clone.traverse((child) => {
      if (child instanceof THREE.Mesh) {
        const original = child.material as THREE.MeshStandardMaterial;
        const isCover = original.name === "Portada y Disco";

        const map = isCover ? coverTexture : (original.map ?? null);

        child.material = new THREE.MeshBasicMaterial({
          map,
          color: map ? 0xffffff : original.color,
          side: original.side,
          transparent: true,
          opacity: original.opacity,
          alphaTest: original.alphaTest,
        });
      }
    });

    return clone;
  }, [scene, coverTexture]);

  // Los materiales se crean a mano, así que se liberan a mano: R3F no elimina
  // los objetos de un <primitive>. La geometría es compartida con el GLTF
  // cacheado, por eso no se libera.
  useEffect(
    () => () => {
      clonedScene.traverse((child) => {
        if (child instanceof THREE.Mesh && child.material instanceof THREE.Material) {
          child.material.dispose();
        }
      });
    },
    [clonedScene]
  );

  const groupRef = useRef<THREE.Group>(null);
  const { actions } = useAnimations(animations, groupRef);
  const [isOpen, setIsOpen] = useState(false);
  useCursor(isOpen);
  useEffect(() => {
    const action = actions["Abrir"];

    if (!action) return;

    action.setLoop(THREE.LoopOnce, 1);
    action.clampWhenFinished = true;
    action.timeScale = isOpen ? 1 : -1;
    action.paused = false;
    action.play();
  }, [isOpen, actions]);

  useFrame((_, delta) => {
    if (!groupRef.current) return;

    const targetZ = position[2] + (isOpen ? 1 : 0);

    groupRef.current.position.z = THREE.MathUtils.damp(
      groupRef.current.position.z,
      targetZ,
      8,
      delta
    );
  });

  return (
    <group
      ref={groupRef}
      position={position}
      rotation={rotation}
    >
      <primitive object={clonedScene} />

      {/*
        Zona de colisión: con material.visible = false three no la dibuja (ni
        color ni profundidad, así no tapa los proyectos) pero el raycast sigue
        funcionando, porque no depende de visible.
      */}
      <mesh
        onPointerOver={(e) => {
          e.stopPropagation();
          setIsOpen(true);
        }}
        onPointerOut={(e) => {
          e.stopPropagation();
          setIsOpen(false);
        }}
        onClick={(e) => {
          e.stopPropagation();
          if (project.itchio) {
            window.open(project.route, "_blank", "noopener,noreferrer");
          } else {
            onSelect(project.route);
          }
        }}
      >
        <boxGeometry args={[2, 2, 2]} />
        <meshBasicMaterial visible={false} />
      </mesh>
    </group>
  );
};

export default memo(ProjectBox);
