export type QRItem = {
  file: File;
  src: string;
  label: string;
};

export type SheetConfig = {
  widthMM: number;
  heightMM: number;
  cellSizeMM: number;
  columns: number;
  rows: number;
};
