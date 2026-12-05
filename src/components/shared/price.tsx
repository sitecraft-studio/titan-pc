import { cn, formatPrice, getDiscountPercent } from "@/lib/utils";

interface PriceProps {
  price: number;
  oldPrice?: number;
  size?: "sm" | "md" | "lg" | "xl";
  className?: string;
  showDiscount?: boolean;
}

const sizes = {
  sm: "text-sm",
  md: "text-lg",
  lg: "text-2xl",
  xl: "text-4xl md:text-5xl",
};

export function Price({
  price,
  oldPrice,
  size = "md",
  className,
  showDiscount = true,
}: PriceProps) {
  const discount = getDiscountPercent(price, oldPrice);

  return (
    <div className={cn("flex flex-wrap items-baseline gap-x-3 gap-y-1", className)}>
      <span className={cn("font-display font-bold tracking-tight text-white", sizes[size])}>
        {formatPrice(price)}
      </span>
      {oldPrice && (
        <span className="text-sm text-muted line-through">{formatPrice(oldPrice)}</span>
      )}
      {showDiscount && discount > 0 && (
        <span className="rounded-md bg-danger/15 px-1.5 py-0.5 text-2xs font-bold text-danger">
          −{discount}%
        </span>
      )}
    </div>
  );
}
