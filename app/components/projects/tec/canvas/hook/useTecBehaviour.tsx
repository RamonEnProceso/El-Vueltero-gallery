import { useRef } from "react";
import * as THREE from "three";
import type { AnimationAction } from "three";

export type TecPhase = "idle" | "walking" | "gesturing" | "notebook" | "greeting";

interface FSMState {
  phase: TecPhase;
  timer: number;
  duration: number;
  target: THREE.Vector3 | null;
  notebookStep: "opening" | "using" | null;
}

const IDLE_CLIPS = ["TECRespirando"];
const GESTURE_CLIPS = [ "TECDance"];
const WALK_CLIP = "TECCaminar";
const GREET_CLIP = "TECSaludando";
const NOTEBOOK_OPEN_CLIP = "TECNotebookAbrir";
const NOTEBOOK_USE_CLIP = "TECNotebookAccion";

const WALK_SPEED = 1.2;
const ROTATION_SPEED = 4;
const ARRIVE_THRESHOLD = 0.1;
const WALK_TIMEOUT = 15;

function randomDuration(min: number, max: number) {
  return min + Math.random() * (max - min);
}

export function useTecBehavior() {
  const fsm = useRef<FSMState>({
    phase: "greeting", // TEC arranca saludando al cargar la escena, luego retoma la FSM
    timer: 0,
    duration: 2.5, // respaldo; se reemplaza por la duración real del clip en el primer frame
    target: null,
    notebookStep: null,
  });

  const currentAction = useRef<AnimationAction | null>(null);

  // Clips que se repiten (idle, caminar, usar notebook). El resto (saludo, gestos,
  // abrir notebook) son de una sola pasada: no deben hacer loop.
  const LOOP_CLIPS = new Set(["TECRespirando", "TECVita", "TECCaminar", "TECNotebookAccion"]);

  // Reproduce un clip y devuelve su duración en segundos, para que la FSM se
  // sincronice con el final real de la animación (y no con duraciones fijas).
  function playClip(
    actions: Record<string, AnimationAction | null>,
    clipName: string,
    fadeDuration = 0.4
  ): number {
    const next = actions[clipName];
    if (!next) {
      console.warn(`Clip "${clipName}" no existe`);
      return 0;
    }
    if (currentAction.current === next) return next.getClip().duration; // guard: no reiniciar

    if (LOOP_CLIPS.has(clipName)) {
      next.loop = THREE.LoopRepeat;
      next.repetitions = Infinity;
      next.clampWhenFinished = false;
    } else {
      next.loop = THREE.LoopOnce;
      next.clampWhenFinished = true;
    }

    next.reset().play();
    if (currentAction.current) {
      currentAction.current.crossFadeTo(next, fadeDuration, false);
    } else {
      next.fadeIn(fadeDuration);
    }
    currentAction.current = next;

    return next.getClip().duration;
  }

  // se llama desde el click handler en TecModel
  function triggerGreeting() {
    const s = fsm.current;
    if (s.phase === "greeting") return; // ya está saludando, ignorá el click repetido
    s.phase = "greeting";
    s.timer = 0;
    s.duration = 2.5; // respaldo; se reemplaza por la duración real del clip en el primer frame
    s.target = null;
  }

  function update(
    delta: number,
    tec: THREE.Object3D,
    camera: THREE.Camera,
    actions: Record<string, AnimationAction | null>,
    pickRandomWalkTarget: (from?: THREE.Vector3) => THREE.Vector3 | null,
    isPointInWalkArea?: (point: THREE.Vector3) => boolean
  ) {
    const dt = Math.min(delta, 0.1);
    const s = fsm.current;
    s.timer += dt;

    if (s.timer >= s.duration) {
      s.timer = 0;

      if (s.phase === "walking" || s.phase === "greeting") {
        s.phase = "idle";
        s.duration = randomDuration(3, 8);
        s.notebookStep = null;
        playClip(actions, IDLE_CLIPS[Math.floor(Math.random() * IDLE_CLIPS.length)]);
      } else if (s.phase === "notebook") {
        if (s.notebookStep === "opening") {
          s.notebookStep = "using";
          s.duration = randomDuration(3, 5);
          playClip(actions, NOTEBOOK_USE_CLIP);
        } else {
          s.phase = "idle";
          s.notebookStep = null;
          s.duration = randomDuration(3, 8);
          playClip(actions, IDLE_CLIPS[0]);
        }
      } else if (s.phase === "gesturing") {
        s.phase = "idle";
        s.duration = randomDuration(3, 8);
        playClip(actions, IDLE_CLIPS[Math.floor(Math.random() * IDLE_CLIPS.length)]);
      } else {
        // estaba en "idle" -> sortea qué hace ahora
        const roll = Math.random();
        if (roll < 0.55) {
          const target = pickRandomWalkTarget(tec.position);
          if (target) {
            s.phase = "walking";
            s.target = target;
            s.duration = Math.min(
              tec.position.distanceTo(target) / WALK_SPEED,
              WALK_TIMEOUT
            );
            playClip(actions, WALK_CLIP);
          } else {
            s.duration = randomDuration(2, 4); // no encontró punto, reintenta en el próximo ciclo
          }
        } else if (roll < 0.8) {
          s.phase = "gesturing";
          const gesture = GESTURE_CLIPS[Math.floor(Math.random() * GESTURE_CLIPS.length)];
          s.duration = playClip(actions, gesture) || 2.5;
        } else {
          s.phase = "notebook";
          s.notebookStep = "opening";
          s.duration = playClip(actions, NOTEBOOK_OPEN_CLIP) || 1.5;
        }
      }
    }

    // movimiento + rotación
    if (s.phase === "walking" && s.target) {
      const dir = new THREE.Vector3().subVectors(s.target, tec.position).setY(0);
      const dist = dir.length();
      const step = WALK_SPEED * dt;

      if (dist < ARRIVE_THRESHOLD || step >= dist) {
        if (!isPointInWalkArea || isPointInWalkArea(s.target)) {
          tec.position.x = s.target.x;
          tec.position.z = s.target.z;
        }
        s.timer = s.duration; // fuerza el cambio de estado en el próximo frame
      } else {
        dir.normalize();
        // El personaje mira hacia -Z (no +Z): negamos x y z para alinear su frente
        // con la dirección de marcha (si no, camina de espaldas).
        const angle = Math.atan2(-dir.x, -dir.z);
        const targetQuat = new THREE.Quaternion().setFromAxisAngle(
          new THREE.Vector3(0, 1, 0),
          angle
        );
        tec.quaternion.slerp(targetQuat, dt * ROTATION_SPEED);

        const nextPos = tec.position.clone().add(dir.multiplyScalar(step));
        if (!isPointInWalkArea || isPointInWalkArea(nextPos)) {
          tec.position.copy(nextPos);
        } else {
          s.timer = s.duration; // chocó con el límite del área caminable, frena
        }
      }
    }

    if (s.phase === "greeting") {
      const toCam = new THREE.Vector3().subVectors(camera.position, tec.position).setY(0);
      if (toCam.lengthSq() > 0.0001) {
        toCam.normalize();
        // Frente = -Z: negamos para que mire hacia la cámara y no le dé la espalda.
        const angle = Math.atan2(-toCam.x, -toCam.z);
        const targetQuat = new THREE.Quaternion().setFromAxisAngle(
          new THREE.Vector3(0, 1, 0),
          angle
        );
        tec.quaternion.slerp(targetQuat, delta * ROTATION_SPEED);
      }
      if (s.timer === delta) {
        // Primer frame del saludo: dispara UNA sola vez y fija la duración al largo
        // real del clip, así no repite ni queda congelado al terminar.
        s.duration = playClip(actions, GREET_CLIP) || 2.5;
      }
    }
  }

  return { update, triggerGreeting, phase: fsm.current.phase };
}