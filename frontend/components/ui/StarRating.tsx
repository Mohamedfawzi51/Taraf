import { MaterialIcon } from "@frontend/components/ui/MaterialIcon";
import { cn } from "@frontend/lib/utils";

type StarRatingProps = {
  rating: number;
  max?: number;
  size?: "sm" | "md";
  className?: string;
};

export function StarRating({
  rating,
  max = 5,
  size = "md",
  className,
}: StarRatingProps) {
  return (
    <div className={cn("flex text-primary", className)}>
      {Array.from({ length: max }, (_, i) => (
        <MaterialIcon
          key={i}
          name="star"
          filled={i < Math.floor(rating)}
          className={size === "sm" ? "text-sm" : undefined}
        />
      ))}
    </div>
  );
}
