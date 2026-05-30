"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Loader2, Sparkles } from "lucide-react";
import type { Category, FormData, Tone } from "@/types";

const EXAMPLE: FormData = {
  productName: "CloudStep Pro Sneakers",
  category: "Fashion",
  keywords: "comfortable, breathable, everyday wear, athletic",
  tone: "Professional",
};

const CATEGORIES: Category[] = ["Fashion", "Electronics", "Beauty", "Home", "Food"];
const TONES: Tone[] = ["Professional", "Playful", "Luxury", "Urgent"];

const selectClass =
  "w-full rounded-md border bg-[#1a1a1a] border-[#333] px-3 py-2 text-sm text-white " +
  "focus:outline-none focus:ring-2 focus:ring-violet-500/40 focus:border-violet-500/70 transition-colors";

interface Props {
  onSubmit: (data: FormData) => void;
  isLoading: boolean;
}

export function ProductForm({ onSubmit, isLoading }: Props) {
  const [form, setForm] = useState<FormData>(EXAMPLE);

  function set<K extends keyof FormData>(key: K, value: FormData[K]) {
    setForm((f) => ({ ...f, [key]: value }));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    onSubmit(form);
  }

  return (
    <Card className="border-[#222] bg-card">
      <CardHeader className="pb-4">
        <CardTitle className="text-sm font-semibold text-foreground/90">
          Product Details
        </CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="space-y-1.5">
            <Label
              htmlFor="productName"
              className="text-[11px] font-medium uppercase tracking-wider text-muted-foreground"
            >
              Product Name
            </Label>
            <Input
              id="productName"
              value={form.productName}
              onChange={(e) => set("productName", e.target.value)}
              placeholder="e.g. CloudStep Pro Sneakers"
              required
              className="bg-[#1a1a1a] border-[#333] text-white placeholder:text-[#666] focus-visible:ring-violet-500/40 focus-visible:border-violet-500/70 text-sm"
            />
          </div>

          <div className="space-y-1.5">
            <Label
              htmlFor="category"
              className="text-[11px] font-medium uppercase tracking-wider text-muted-foreground"
            >
              Category
            </Label>
            <select
              id="category"
              value={form.category}
              onChange={(e) => set("category", e.target.value as Category)}
              className={selectClass}
            >
              {CATEGORIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-1.5">
            <Label
              htmlFor="keywords"
              className="text-[11px] font-medium uppercase tracking-wider text-muted-foreground"
            >
              Keywords{" "}
              <span className="normal-case tracking-normal opacity-60">(comma separated)</span>
            </Label>
            <Input
              id="keywords"
              value={form.keywords}
              onChange={(e) => set("keywords", e.target.value)}
              placeholder="e.g. comfortable, breathable, athletic"
              required
              className="bg-[#1a1a1a] border-[#333] text-white placeholder:text-[#666] focus-visible:ring-violet-500/40 focus-visible:border-violet-500/70 text-sm"
            />
          </div>

          <div className="space-y-1.5">
            <Label
              htmlFor="tone"
              className="text-[11px] font-medium uppercase tracking-wider text-muted-foreground"
            >
              Tone
            </Label>
            <select
              id="tone"
              value={form.tone}
              onChange={(e) => set("tone", e.target.value as Tone)}
              className={selectClass}
            >
              {TONES.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
          </div>

          <Button
            type="submit"
            disabled={isLoading}
            className="w-full mt-1 bg-gradient-to-r from-violet-600 to-cyan-600 hover:from-violet-500 hover:to-cyan-500 text-white border-0 font-medium shadow-lg shadow-violet-900/20 h-10"
          >
            {isLoading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Generating…
              </>
            ) : (
              <>
                <Sparkles className="mr-2 h-4 w-4" />
                Generate Copy
              </>
            )}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
