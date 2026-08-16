export type Project = {
  title: string;
  key: string;
  route: string;
  texture: string;
};

export type ProjectBoxProps = {
  project: Project;
  position: [number, number, number];
  rotation: [number, number, number];
  onSelect: () => void;
};