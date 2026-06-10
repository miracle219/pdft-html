import * as React from "react";
import { cn } from "@/lib/utils";

const Alert = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement> & {
    variant?: "default" | "destructive" | "success";
  }
>(({ className, variant = "default", ...props }, ref) => (
  <div
    ref={ref}
    role="alert"
    className={cn(
      "relative w-full rounded-lg border px-4 py-3 text-sm",
      variant === "default" && "border-slate-200 bg-slate-50 text-slate-900",
      variant === "destructive" &&
        "border-red-200 bg-red-50 text-red-900",
      variant === "success" &&
        "border-green-200 bg-green-50 text-green-900",
      className
    )}
    {...props}
  />
));
Alert.displayName = "Alert";

export { Alert };
