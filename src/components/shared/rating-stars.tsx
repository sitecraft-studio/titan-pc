import { Star } from "lucide-react";
import { cn } from "@/lib/utils";

interface RatingStarsProps {
  rating: number;
  size?: "sm" | "md";
  showValue?: boolean;
  reviewCount?: number;
  className?: string;
}

export function RatingStars({
  rating,
  size = "sm",
  showValue = true,
  reviewCount,
  className,
}: RatingStarsProps) {
  const starSize = size === "sm" ? "size-3" : "size-4";

  return (
    <div className={cn("flex items-center gap-1.5", className)}>
      <div className="flex items-center gap-0.5" aria-hidden>
        {Array.from({ length: 5 }).map((_, index) => {
          const filled = index < Math.round(rating);
          return (
            <Star
              key={index}
              className={cn(
                starSize,
                filled
                  ? "fill-accent text-accent"
                  : "fill-white/[0.06] text-white/15",
              )}
            />
          );
        })}
      </div>
      {showValue && (
        <span className={cn("font-semibold text-white", size === "sm" ? "text-xs" : "text-sm")}>
          {rating.toFixed(1)}
        </span>
      )}
      {reviewCount !== undefined && (
        <span className="text-xs text-muted">({reviewCount})</span>
      )}
      <span className="sr-only">Рейтинг {rating.toFixed(1)} из 5</span>
    </div>
  );
}
