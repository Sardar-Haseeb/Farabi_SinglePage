import { forwardRef } from "react";

const Card = forwardRef(function Card({ className = "", children, ...props }, ref) {
  return (
    <div
      ref={ref}
      className={`rounded-2xl border border-slate-200 bg-white shadow-sm ${className}`}
      {...props}
    >
      {children}
    </div>
  );
});

const CardHeader = forwardRef(function CardHeader(
  { className = "", children, ...props },
  ref
) {
  return (
    <div ref={ref} className={`flex flex-col gap-1.5 p-6 ${className}`} {...props}>
      {children}
    </div>
  );
});

const CardTitle = forwardRef(function CardTitle(
  { className = "", children, ...props },
  ref
) {
  return (
    <h3
      ref={ref}
      className={`text-lg font-bold leading-tight text-slate-900 ${className}`}
      {...props}
    >
      {children}
    </h3>
  );
});

const CardDescription = forwardRef(function CardDescription(
  { className = "", children, ...props },
  ref
) {
  return (
    <p
      ref={ref}
      className={`text-sm text-slate-500 leading-relaxed ${className}`}
      {...props}
    >
      {children}
    </p>
  );
});

const CardContent = forwardRef(function CardContent(
  { className = "", children, ...props },
  ref
) {
  return (
    <div ref={ref} className={`p-6 pt-0 ${className}`} {...props}>
      {children}
    </div>
  );
});

Card.displayName = "Card";
CardHeader.displayName = "CardHeader";
CardTitle.displayName = "CardTitle";
CardDescription.displayName = "CardDescription";
CardContent.displayName = "CardContent";

export { Card, CardHeader, CardTitle, CardDescription, CardContent };
