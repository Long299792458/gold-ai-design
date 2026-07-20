export type ProductType =
  | "ring"
  | "necklace"
  | "bracelet"
  | "earring"
  | "pendant";

export type GoldType =
  | "24k"
  | "18k"
  | "14k"
  | "white-gold"
  | "rose-gold";

export type DesignStyle =
  | "minimal"
  | "vintage"
  | "luxury"
  | "modern"
  | "traditional";

export interface GoldDesignRequirement {
  productType: ProductType;
  goldType: GoldType;
  designStyle: DesignStyle;
  description: string;
}

export const exampleRequirement: GoldDesignRequirement = {
  productType: "ring",
  goldType: "24k",
  designStyle: "minimal",
  description: "一款适合日常佩戴的简约黄金戒指",
};