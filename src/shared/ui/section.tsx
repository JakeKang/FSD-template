import type { ReactNode } from 'react';

type SectionProps = {
  title?: string;
  description?: string;
  children?: ReactNode;
};

export function Section({ title, description, children }: SectionProps) {
  return (
    <section className='space-y-2'>
      {title && <h2 className='text-xl font-semibold'>{title}</h2>}
      {description && <p className='text-gray-600'>{description}</p>}
      {children}
    </section>
  );
}
