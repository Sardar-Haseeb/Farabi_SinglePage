import { forwardRef } from "react";

const Label = forwardRef(function Label(
  { className = "", htmlFor, children, ...props },
  ref
) {
  return (
    <label
      ref={ref}
      htmlFor={htmlFor}
      className={`block text-sm font-medium text-slate-700 mb-1 ${className}`}
      {...props}
    >
      {children}
    </label>
  );
});

Label.displayName = "Label";

export { Label };
