import { forwardRef } from "react";

const variantClasses = {
  default:
    "bg-emerald-600 text-white shadow hover:bg-emerald-700 focus-visible:ring-emerald-500",
  outline:
    "border border-emerald-600 text-emerald-600 bg-transparent hover:bg-emerald-50 focus-visible:ring-emerald-500",
  ghost:
    "text-slate-700 bg-transparent hover:bg-slate-100 focus-visible:ring-slate-400",
  blue:
    "bg-blue-600 text-white shadow hover:bg-blue-700 focus-visible:ring-blue-500",
  destructive:
    "bg-red-600 text-white shadow hover:bg-red-700 focus-visible:ring-red-500",
};

const sizeClasses = {
  sm: "h-8 rounded-md px-4 text-sm",
  default: "h-10 rounded-lg px-5 py-2 text-sm",
  lg: "h-12 rounded-xl px-8 text-base",
  icon: "h-10 w-10 rounded-full",
};

const Button = forwardRef(function Button(
  {
    children,
    className = "",
    variant = "default",
    size = "default",
    disabled = false,
    type = "button",
    ...props
  },
  ref
) {
  const base =
    "inline-flex items-center justify-center gap-2 font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 select-none cursor-pointer";

  return (
    <button
      ref={ref}
      type={type}
      disabled={disabled}
      className={`${base} ${variantClasses[variant] ?? variantClasses.default} ${sizeClasses[size] ?? sizeClasses.default} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
});

Button.displayName = "Button";

export { Button };
