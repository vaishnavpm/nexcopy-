export type Category = "Fashion" | "Electronics" | "Beauty" | "Home" | "Food";
export type Tone = "Professional" | "Playful" | "Luxury" | "Urgent";

export interface FormData {
  productName: string;
  category: Category;
  keywords: string;
  tone: Tone;
}

export interface AdCopy {
  facebook: string;
  instagram: string;
  google: string;
}

export interface GenerateResult {
  description: string;
  adCopy: AdCopy;
  seoKeywords: string[];
}

export interface GenerateError {
  error: string;
}
