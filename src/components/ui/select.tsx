import * as React from "react";
import { cn } from "@/lib/utils";

type SelectProps = React.SelectHTMLAttributes<HTMLSelectElement> & {
  label: string;
};

export const Select = React.forwardRef<HTMLSelectElement, SelectProps>(
  ({ className, label, children, ...props }, ref) => (
    <label className="grid gap-1.5 text-xs font-medium uppercase tracking-normal text-slate-500">
      {label}
      <select
        ref={ref}
        className={cn(
          "h-10 min-w-[142px] rounded-md border border-slate-300 bg-white px-3 text-sm font-medium normal-case text-slate-900 outline-none transition-colors hover:bg-slate-50 focus:border-blue-500 focus:ring-2 focus:ring-blue-100",
          className,
        )}
        {...props}
      >
        {children}
      </select>
    </label>
  ),
);

Select.displayName = "Select";
