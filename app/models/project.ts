export type Project = {
  title: string;
  key: string;
  route: string;
  texture: string;
  /** Si es true, route es una URL externa (itch.io) y se abre en una nueva pestaña. */
  itchio?: boolean;
};

export type ProjectBoxProps = {
  project: Project;
  position: [number, number, number];
  rotation: [number, number, number];
  onSelect: (route: string) => void;
};
