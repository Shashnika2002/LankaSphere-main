'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/app/providers/AuthProvider';
import Loader from '@/app/components/Loader';

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { user, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && (!user || user.role !== 'admin')) {
      router.push('/');
    }
  }, [user, loading, router]);

  if (loading) return <Loader />;
  if (!user || user.role !== 'admin') return null;

  return (
    <div className="pt-24">
      <div className="flex">
        {/* Sidebar */}
        <aside className="w-64 min-h-screen bg-gray-50 border-r p-6 hidden md:block">
          <h2 className="text-lg font-bold text-primary-600 mb-6">
            Admin Panel
          </h2>
          <nav className="space-y-2">
            <SidebarLink href="/admin" label="Dashboard" />
            <SidebarLink href="/admin/listings" label="Listings" />
            <SidebarLink href="/admin/users" label="Users" />
            <SidebarLink href="/admin/bookings" label="Bookings" />
          </nav>
        </aside>
        {/* Content */}
        <main className="flex-1 p-6">{children}</main>
      </div>
    </div>
  );
}

function SidebarLink({ href, label }: { href: string; label: string }) {
  const router = useRouter();
  return (
    <button
      onClick={() => router.push(href)}
      className="block w-full text-left px-4 py-2 rounded-lg text-sm hover:bg-primary-50 hover:text-primary-600 transition"
    >
      {label}
    </button>
  );
}
