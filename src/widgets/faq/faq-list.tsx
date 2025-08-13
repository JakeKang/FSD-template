import type { FaqItem } from '@/entities/faq';
import { AccordionItem } from '@/shared/ui/accordion';

type FaqListProps = {
  items: FaqItem[];
};

export function FaqList({ items }: FaqListProps) {
  return (
    <div className="space-y-2">
      {items.map((it) => (
        <AccordionItem
          key={it.id}
          id={it.id}
          question={it.question}
          answer={it.answer}
        />
      ))}
    </div>
  );
}
