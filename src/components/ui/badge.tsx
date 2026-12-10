import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors",
  {
    variants: {
      variant: {
        default: "border-transparent bg-[#172554] text-white",
        red: "border-transparent bg-[#FEE2E2] text-[#DC3545]",
        blue: "border-blue-200 bg-[#EFF6FF] text-[#172554]",
        green: "border-emerald-200 bg-[#DCFCE7] text-emerald-800",
        yellow: "border-amber-200 bg-[#FEF3C7] text-amber-900",
        outline: "border-slate-200 bg-white text-[#64748B]",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <div className={cn(badgeVariants({ variant }), className)} {...props} />
  );
}

export { Badge, badgeVariants };
