import { Toaster } from '@/components/ui/toaster';

import './admin.css';

export default function AdminRootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="admin-shell">
      {children}
      <Toaster />
    </div>
  );
}
