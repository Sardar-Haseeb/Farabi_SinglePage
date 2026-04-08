import { forwardRef } from "react";

const Textarea = forwardRef(function Textarea(
  { className = "", error = false, ...props },
  ref
) {
  return (
    <textarea
      ref={ref}
      className={`flex min-h-[100px] w-full rounded-lg border px-3 py-2 text-sm placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-colors disabled:cursor-not-allowed disabled:opacity-50 resize-none ${
        error
          ? "border-red-400 bg-red-50"
          : "border-slate-300 bg-white hover:border-slate-400"
      } ${className}`}
      {...props}
    />
  );
});

Textarea.displayName = "Textarea";

export { Textarea };
