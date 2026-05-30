"use client";

import { useState } from "react";
import { Separator } from "@/components/ui/separator";
import { ProductForm } from "@/components/ProductForm";
import { ResultCards } from "@/components/ResultCards";
import { SkeletonCards } from "@/components/SkeletonCards";
import { AlertCircle, Sparkles } from "lucide-react";
import type { FormData, GenerateResult } from "@/types";

type Status = "idle" | "loading" | "success" | "error";

function EmptyState() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[320px] rounded-xl border border-dashed border-border/30 text-center p-8">
      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-violet-500/10 mb-3">
        <Sparkles className="h-5 w-5 text-violet-400/70" />
      </div>
      <p className="text-sm font-medium text-foreground/60">Your copy will appear here</p>
      <p className="mt-1 text-xs text-muted-foreground/60">
        Fill in the form and hit Generate Copy
      </p>
    </div>
  );
}

function ErrorState({ message, onRetry }: { message: string; onRetry: () => void }) {
  return (
    <div className="flex flex-col items-center justify-center min-h-[320px] rounded-xl border border-red-500/20 bg-red-500/5 text-center p-8">
      <AlertCircle className="h-8 w-8 text-red-400 mb-3" />
      <p className="text-sm font-medium text-foreground/80">Something went wrong</p>
      <p className="mt-1 mb-4 max-w-xs text-xs text-muted-foreground">{message}</p>
      <button
        onClick={onRetry}
        className="text-xs text-violet-400 hover:text-violet-300 underline underline-offset-2 transition-colors"
      >
        Try again
      </button>
    </div>
  );
}

export default function Home() {
  const [status, setStatus] = useState<Status>("idle");
  const [result, setResult] = useState<GenerateResult | null>(null);
  const [errorMsg, setErrorMsg] = useState("");
  const [genTime, setGenTime] = useState<string | null>(null);

  async function handleSubmit(data: FormData) {
    setStatus("loading");
    setResult(null);
    setErrorMsg("");
    setGenTime(null);
    const start = Date.now();

    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      const json = await res.json();

      if (!res.ok) {
        throw new Error(json.error ?? "Failed to generate copy.");
      }

      setGenTime(((Date.now() - start) / 1000).toFixed(1));
      setResult(json as GenerateResult);
      setStatus("success");
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : "Unexpected error occurred.");
      setStatus("error");
    }
  }

  function handleGenerateAgain() {
    setStatus("idle");
    setResult(null);
    setGenTime(null);
  }

  return (
    <div className="min-h-screen bg-[#0C0C0C]">
      {/* ── Header ── */}
      <header className="sticky top-0 z-10 border-b border-border/30 bg-[#0C0C0C]/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center gap-3 px-4 py-4 sm:px-6">
          <span className="text-xl font-bold tracking-tight bg-gradient-to-r from-violet-400 to-cyan-400 bg-clip-text text-transparent select-none">
            nexcopy
          </span>
          <Separator orientation="vertical" className="h-4 bg-border/50" />
          <span className="text-sm text-muted-foreground">
            AI copy for e-commerce brands
          </span>
        </div>
      </header>

      {/* ── Main ── */}
      <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-12">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 lg:gap-8 lg:items-start">
          {/* Left — Form (sticky on desktop) */}
          <div className="lg:sticky lg:top-[73px]">
            <ProductForm
              onSubmit={handleSubmit}
              isLoading={status === "loading"}
            />
          </div>

          {/* Right — Results panel */}
          <div>
            {status === "idle" && <EmptyState />}
            {status === "loading" && <SkeletonCards />}
            {status === "success" && result && (
              <ResultCards
                result={result}
                generationTime={genTime}
                onGenerateAgain={handleGenerateAgain}
              />
            )}
            {status === "error" && (
              <ErrorState
                message={errorMsg}
                onRetry={() => setStatus("idle")}
              />
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
