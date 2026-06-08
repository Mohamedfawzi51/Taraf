import { cn } from "@frontend/lib/utils";

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "outline";
  children: React.ReactNode;
};

export function Button({
  variant = "primary",
  className,
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      className={cn(
        "rounded-lg px-8 py-4 font-bold transition-all",
        variant === "primary" &&
          "gold-gradient text-on-primary hover:scale-105 hover:opacity-90",
        variant === "outline" &&
          "border border-primary text-primary hover:bg-primary/10",
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
}
