import { Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

type SpinnerProps = React.ComponentProps<typeof Loader2> & {
  size?: number;
};

function Spinner({
  className,
  size = 32,
  ...props
}: SpinnerProps) {
  return (
    <div
      role="status"
      aria-label="Loading"
      className="flex items-center justify-center"
    >
      <Loader2
        size={size}
        className={cn(
          "animate-spin text-white opacity-90",
          className
        )}
        {...props}
      />
    </div>
  );
}

export { Spinner };
