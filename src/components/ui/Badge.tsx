import type { ReactNode } from 'react';

interface BadgeProps {
  children: ReactNode;
  color?: 'green' | 'yellow' | 'red' | 'gray';
}

const colorClass: Record<string, string> = {
  green: 'bg-green-100 text-green-700',
  yellow: 'bg-yellow-100 text-yellow-700',
  red: 'bg-red-100 text-red-700',
  gray: 'bg-gray-100 text-gray-700',
};

export default function Badge({ children, color = 'gray' }: BadgeProps) {
  return <span className={`inline-block text-xs font-semibold px-3 py-1 rounded-full whitespace-nowrap ${colorClass[color]}`}>{children}</span>;
}
