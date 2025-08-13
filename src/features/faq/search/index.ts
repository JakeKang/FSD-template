import { useMemo, useState } from 'react';

import type { FaqItem } from '@/entities/faq';

export function useFaqSearch(items: FaqItem[]) {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<'all' | FaqItem['category']>('all');

  const filtered = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return items.filter((it) => {
      const matchQuery =
        !normalized ||
        `${it.question} ${it.answer}`.toLowerCase().includes(normalized);
      const matchCategory = category === 'all' || it.category === category;
      return matchQuery && matchCategory;
    });
  }, [items, query, category]);

  return { query, setQuery, category, setCategory, filtered };
}
