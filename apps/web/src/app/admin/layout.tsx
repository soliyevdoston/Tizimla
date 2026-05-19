import { Logo } from '@/components/shared/Logo';
import { AdminNav } from './_components/AdminNav';
import LeadWatcher from './_components/LeadWatcher';

export const metadata = {
  title: 'Admin · Tizimla',
  robots: { index: false, follow: false },
};

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col bg-bg">
      <header className="sticky top-0 z-50 flex h-[64px] items-center justify-between border-b border-line-subtle bg-bg-raised/80 px-6 backdrop-blur-xl md:px-10">
        <Logo size="md" />
        <div className="flex items-center gap-4">
          <AdminNav />
          <LeadWatcher />
        </div>
      </header>
      <main className="flex-1 px-6 py-10 md:px-10 md:py-14">{children}</main>
    </div>
  );
}
