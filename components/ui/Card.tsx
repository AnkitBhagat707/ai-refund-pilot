import { ReactNode } from "react";

type CardProps = {
  title: string;
  description?: string;
  children?: ReactNode;
};

export default function Card({
  title,
  description,
  children,
}: CardProps) {
  return (
    <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
      <h2 className="mb-2 text-xl font-semibold text-slate-900">
        {title}
      </h2>

      {description && (
        <p className="mb-4 text-sm text-slate-500">
          {description}
        </p>
      )}

      {children}
    </section>
  );
}