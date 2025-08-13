import { useState } from 'react';

type AccordionItemProps = {
  id: string;
  question: string;
  answer: string;
};

export function AccordionItem({ id, question, answer }: AccordionItemProps) {
  const [open, setOpen] = useState(false);
  return (
    <div className="rounded-[--radius-md] border">
      <button
        aria-controls={`a-${id}`}
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        className="flex w-full items-center justify-between px-4 py-3 text-left"
      >
        <span className="font-medium">{question}</span>
        <span className="text-gray-500">{open ? '-' : '+'}</span>
      </button>
      {open && (
        <div id={`a-${id}`} className="border-t px-4 py-3 text-gray-700">
          {answer}
        </div>
      )}
    </div>
  );
}
