"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Check, Clock, Copy, RefreshCw } from "lucide-react";
import type { GenerateResult } from "@/types";

interface Props {
  result: GenerateResult;
  generationTime: string | null;
  onGenerateAgain: () => void;
}

function CopyButton({
  text,
  id,
  copiedId,
  onCopy,
}: {
  text: string;
  id: string;
  copiedId: string | null;
  onCopy: (text: string, id: string) => void;
}) {
  const isCopied = copiedId === id;
  return (
    <button
      onClick={() => onCopy(text, id)}
      className="flex shrink-0 items-center gap-1 text-xs text-muted-foreground hover:text-foreground transition-colors"
      title="Copy to clipboard"
    >
      {isCopied ? (
        <>
          <Check className="h-3.5 w-3.5 text-emerald-400" />
          <span className="text-emerald-400">Copied</span>
        </>
      ) : (
        <>
          <Copy className="h-3.5 w-3.5" />
          <span>Copy</span>
        </>
      )}
    </button>
  );
}

/* Thin 1px gradient border wrapper that fades in with the card */
function GradientCard({ children }: { children: React.ReactNode }) {
  return (
    <div className="card-border-gradient overflow-hidden rounded-xl p-px">
      <div className="rounded-xl bg-card">{children}</div>
    </div>
  );
}

export function ResultCards({ result, generationTime, onGenerateAgain }: Props) {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  function handleCopy(text: string, id: string) {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  }

  const copyProps = { copiedId, onCopy: handleCopy };

  return (
    <div className="space-y-4">
      {/* Card 1 — Product Description */}
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, ease: "easeOut" }}
      >
        <GradientCard>
          <Card className="border-0 bg-transparent shadow-none">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between gap-3">
                <CardTitle className="text-sm font-semibold text-foreground/90">
                  Product Description
                </CardTitle>
                <CopyButton text={result.description} id="description" {...copyProps} />
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {result.description}
              </p>
            </CardContent>
          </Card>
        </GradientCard>
      </motion.div>

      {/* Card 2 — Ad Copy with tabs */}
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1, duration: 0.35, ease: "easeOut" }}
      >
        <GradientCard>
          <Card className="border-0 bg-transparent shadow-none">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-semibold text-foreground/90">
                Ad Copy
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Tabs defaultValue="facebook">
                <TabsList className="mb-4 h-8 bg-background/60 border border-border/50 p-0.5">
                  {(["facebook", "instagram", "google"] as const).map((p) => (
                    <TabsTrigger
                      key={p}
                      value={p}
                      className="h-7 px-3 text-xs capitalize data-[state=active]:bg-violet-600/20 data-[state=active]:text-violet-300 data-[state=active]:shadow-none"
                    >
                      {p.charAt(0).toUpperCase() + p.slice(1)}
                    </TabsTrigger>
                  ))}
                </TabsList>

                {(["facebook", "instagram", "google"] as const).map((platform) => (
                  <TabsContent key={platform} value={platform} className="mt-0">
                    <div className="flex items-start gap-3">
                      <p className="flex-1 text-sm text-muted-foreground leading-relaxed">
                        {result.adCopy[platform]}
                      </p>
                      <CopyButton
                        text={result.adCopy[platform]}
                        id={`ad-${platform}`}
                        {...copyProps}
                      />
                    </div>
                  </TabsContent>
                ))}
              </Tabs>
            </CardContent>
          </Card>
        </GradientCard>
      </motion.div>

      {/* Card 3 — SEO Keywords */}
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.35, ease: "easeOut" }}
      >
        <GradientCard>
          <Card className="border-0 bg-transparent shadow-none">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between gap-3">
                <CardTitle className="text-sm font-semibold text-foreground/90">
                  SEO Keywords
                </CardTitle>
                <CopyButton
                  text={result.seoKeywords.join(", ")}
                  id="seo"
                  {...copyProps}
                />
              </div>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                {result.seoKeywords.map((kw, i) => (
                  <Badge
                    key={i}
                    variant="secondary"
                    className="rounded-full px-3 py-0.5 text-xs bg-violet-500/10 text-violet-300 border border-violet-500/20 hover:bg-violet-500/20 cursor-default"
                  >
                    {kw}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>
        </GradientCard>
      </motion.div>

      {/* Generation time + Generate Again */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.35, duration: 0.3 }}
        className="space-y-3"
      >
        {generationTime && (
          <p className="flex items-center justify-center gap-1.5 text-xs text-muted-foreground/50">
            <Clock className="h-3 w-3" />
            Generated in {generationTime}s
          </p>
        )}
        <Button
          onClick={onGenerateAgain}
          variant="outline"
          className="w-full border-border/50 text-muted-foreground hover:text-foreground hover:bg-accent/20 hover:border-border"
        >
          <RefreshCw className="mr-2 h-4 w-4" />
          Generate Again
        </Button>
      </motion.div>
    </div>
  );
}
