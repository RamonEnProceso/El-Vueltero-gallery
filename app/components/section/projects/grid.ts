// Layout compartido entre la sección (DOM) y el canvas (3D) de proyectos.
// Mantener los cálculos acá evita que el encuadre de la cámara y la grilla se
// desincronicen.

/** Proyectos por página (3 columnas × 2 filas en escritorio, 2 × 3 en celular). */
export const PAGE_SIZE = 6;
export const DESKTOP_COLUMNS = 3;
export const MOBILE_COLUMNS = 2;
/** Ancho máximo (px) que se considera celular. */
export const MOBILE_BREAKPOINT = 640;

export const X_GAP = 2.5;
export const Y_GAP = 3.2;
/** Ancho aproximado de una caja en unidades de mundo (el modelo mide ~2). */
export const BOX_SIZE = 2;

export const CAMERA_FOV = 75;
export const CAMERA_Z = 10;
/** Los proyectos viven en un plano fijo z = -1. */
export const CONTENT_Z = -1;
export const BASE_ZOOM = 2.2;

/** Alto del mundo visible sobre el plano de contenido para zoom = 1. */
const VISIBLE_UNIT = 2 * (CAMERA_Z - CONTENT_Z) * Math.tan((CAMERA_FOV * Math.PI) / 360);
/** Lo mismo pero sobre la cara frontal de las cajas (z = 0): se ven ~10% más grandes por perspectiva. */
const FRONT_VISIBLE_UNIT = 2 * CAMERA_Z * Math.tan((CAMERA_FOV * Math.PI) / 360);

// Espacio reservado (px) arriba para el título y abajo para los botones de
// paginación: la grilla se encuadra en la franja libre entre ambos.
const TITLE_SPACE = 112;
const NAV_SPACE = 84;
/** Margen lateral en unidades de mundo. */
const PAD_X = 0.5;

export const getPages = (count: number) => Math.max(1, Math.ceil(count / PAGE_SIZE));

export const getColumns = (isMobile: boolean) => (isMobile ? MOBILE_COLUMNS : DESKTOP_COLUMNS);

export const getRows = (count: number, columns: number) =>
  Math.max(1, Math.ceil(count / columns));

export const getGridWidth = (columns: number) => (columns - 1) * X_GAP + BOX_SIZE;

export const getGridHeight = (rows: number) => (rows - 1) * Y_GAP + BOX_SIZE;

/** Posición de la caja en la grilla, centrada en el origen. */
export const getPosition = (
  index: number,
  columns: number,
  rows: number
): [number, number, number] => {
  const row = Math.floor(index / columns);
  const col = index % columns;
  const x = col * X_GAP - ((columns - 1) * X_GAP) / 2;
  const y = ((rows - 1) * Y_GAP) / 2 - row * Y_GAP;
  return [x, y, CONTENT_Z];
};

export type CameraFrame = { zoom: number; y: number };

/**
 * Encuadre fijo de la cámara: conserva el zoom original (2.2) si la grilla
 * entra; si no (pantalla angosta o más filas), se aleja lo justo. La grilla
 * queda centrada en la franja libre entre el título y los botones.
 */
export const getCameraFrame = (
  width: number,
  height: number,
  columns: number,
  rows: number
): CameraFrame => {
  if (width <= 0 || height <= 0) return { zoom: BASE_ZOOM, y: 0 };

  const aspect = width / height;
  const topFraction = TITLE_SPACE / height;
  const bottomFraction = NAV_SPACE / height;
  const band = Math.max(0.3, 1 - topFraction - bottomFraction);

  const gridWidth = getGridWidth(columns) + PAD_X * 2;
  const gridHeight = getGridHeight(rows);

  const zoom = Math.min(
    BASE_ZOOM,
    (FRONT_VISIBLE_UNIT * aspect) / gridWidth,
    (FRONT_VISIBLE_UNIT * band) / gridHeight
  );
  const visibleHeight = VISIBLE_UNIT / zoom;
  // La cámara se corre en vertical para que el centro de la grilla caiga en el
  // centro de la franja libre (equivale a bajarla en pantalla).
  const y = (visibleHeight * (topFraction - bottomFraction)) / 2;

  return { zoom, y };
};
