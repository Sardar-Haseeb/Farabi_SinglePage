import { forwardRef } from "react";

const Input = forwardRef(function Input(
  { className = "", type = "text", error = false, ...props },
  ref
) {
  return (
    <input
      ref={ref}
      type={type}
      className={`flex h-10 w-full rounded-lg border px-3 py-2 text-sm placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-colors disabled:cursor-not-allowed disabled:opacity-50 ${
        error
          ? "border-red-400 bg-red-50"
          : "border-slate-300 bg-white hover:border-slate-400"
      } ${className}`}
      {...props}
    />
  );
});

Input.displayName = "Input";

export { Input };
