import type { ButtonHTMLAttributes } from 'react';

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: 'primary' | 'ghost';
};

export function Button({
  variant = 'primary',
  className,
  ...props
}: ButtonProps) {
  const base =
    'inline-flex items-center justify-center rounded-md px-3 py-2 text-sm font-medium transition-colors';
  const styles =
    variant === 'primary'
      ? 'bg-black text-white hover:bg-black/90'
      : 'bg-transparent text-black hover:bg-black/10';
  return (
    <button
      className={[base, styles, className].filter(Boolean).join(' ')}
      {...props}
    />
  );
}
