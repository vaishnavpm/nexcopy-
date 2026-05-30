import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

export function SkeletonCards() {
  return (
    <div className="space-y-4">
      {/* Description */}
      <Card className="border-border/40 bg-card">
        <CardHeader className="pb-3">
          <Skeleton className="h-4 w-40 bg-muted/60" />
        </CardHeader>
        <CardContent className="space-y-2">
          <Skeleton className="h-3 w-full bg-muted/40" />
          <Skeleton className="h-3 w-full bg-muted/40" />
          <Skeleton className="h-3 w-4/5 bg-muted/40" />
        </CardContent>
      </Card>

      {/* Ad Copy */}
      <Card className="border-border/40 bg-card">
        <CardHeader className="pb-3">
          <Skeleton className="h-4 w-24 bg-muted/60" />
          <div className="flex gap-2 pt-3">
            <Skeleton className="h-8 w-24 rounded-md bg-muted/40" />
            <Skeleton className="h-8 w-24 rounded-md bg-muted/40" />
            <Skeleton className="h-8 w-24 rounded-md bg-muted/40" />
          </div>
        </CardHeader>
        <CardContent className="space-y-2">
          <Skeleton className="h-3 w-full bg-muted/40" />
          <Skeleton className="h-3 w-full bg-muted/40" />
          <Skeleton className="h-3 w-3/4 bg-muted/40" />
        </CardContent>
      </Card>

      {/* SEO Keywords */}
      <Card className="border-border/40 bg-card">
        <CardHeader className="pb-3">
          <Skeleton className="h-4 w-32 bg-muted/60" />
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-2">
            {[80, 64, 96, 72, 88].map((w, i) => (
              <Skeleton
                key={i}
                className="h-6 rounded-full bg-muted/40"
                style={{ width: w }}
              />
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
