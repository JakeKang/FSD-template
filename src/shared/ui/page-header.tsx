import type { ReactNode } from 'react';

import { Container } from '@/shared/ui/container';

type PageHeaderProps = {
  title: string;
  description?: ReactNode;
  actions?: ReactNode;
};

export function PageHeader({ title, description, actions }: PageHeaderProps) {
  return (
    <header className="border-b bg-gradient-to-b from-white to-slate-50">
      <Container className="flex flex-col items-start gap-4 py-10 md:flex-row md:items-center md:justify-between md:py-12">
        <div className="space-y-2">
          <h1 className="text-3xl font-bold tracking-tight">{title}</h1>
          {description && (
            <p className="max-w-2xl text-gray-600">{description}</p>
          )}
        </div>
        {actions && <div className="flex items-center gap-2">{actions}</div>}
      </Container>
    </header>
  );
}
