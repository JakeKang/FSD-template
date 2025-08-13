import type { ReactNode } from 'react';

type CardProps = {
  title?: string;
  children?: ReactNode;
  className?: string;
};

export function Card({ title, children, className }: CardProps) {
  return (
    <div
      className={[
        'h-full rounded-[--radius-md] border bg-[--color-surface] p-6 shadow-sm',
        'flex flex-col',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      {title && <h3 className="mb-2 text-lg font-semibold">{title}</h3>}
      {children}
    </div>
  );
}
