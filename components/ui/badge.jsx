import { forwardRef } from "react";

const variantClasses = {
  default: "bg-slate-900 text-white",
  emerald: "bg-emerald-100 text-emerald-800",
  blue: "bg-blue-100 text-blue-800",
  amber: "bg-amber-100 text-amber-800",
  red: "bg-red-100 text-red-800",
  outline: "border border-slate-300 text-slate-700",
};

const Badge = forwardRef(function Badge(
  { className = "", variant = "default", children, ...props },
  ref
) {
  return (
    <span
      ref={ref}
      className={`inline-flex items-center gap-1 rounded-full px-3 py-0.5 text-xs font-semibold ${variantClasses[variant] ?? variantClasses.default} ${className}`}
      {...props}
    >
      {children}
    </span>
  );
});

Badge.displayName = "Badge";

export { Badge };
