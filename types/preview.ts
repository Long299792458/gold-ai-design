export type PreviewView =
  | "front"
  | "side"
  | "detail";

export interface DesignPreview {
  id: string;
  view: PreviewView;
  title: string;
  description: string;
  imageUrl: string;
}