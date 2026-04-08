import { forwardRef } from "react";
import { ChevronDown } from "lucide-react";

const Select = forwardRef(function Select(
  { className = "", error = false, children, ...props },
  ref
) {
  return (
    <div className="relative">
      <select
        ref={ref}
        className={`flex h-10 w-full appearance-none rounded-lg border px-3 py-2 pr-8 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-colors disabled:cursor-not-allowed disabled:opacity-50 cursor-pointer ${
          error
            ? "border-red-400 bg-red-50 text-slate-700"
            : "border-slate-300 bg-white text-slate-700 hover:border-slate-400"
        } ${className}`}
        {...props}
      >
        {children}
      </select>
      <ChevronDown className="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
    </div>
  );
});

Select.displayName = "Select";

export { Select };
