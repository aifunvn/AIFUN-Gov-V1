import type { ReactNode } from 'react';
import BottomNav from './BottomNav';
import Header from './Header';

interface LayoutProps {
  title: string;
  showBack?: boolean;
  children: ReactNode;
}

export default function Layout({ title, showBack, children }: LayoutProps) {
  return (
    <div className="min-h-screen bg-gray-50 pb-24">
      <Header title={title} showBack={showBack} />
      <main className="p-4 max-w-lg mx-auto">{children}</main>
      <BottomNav />
    </div>
  );
}
