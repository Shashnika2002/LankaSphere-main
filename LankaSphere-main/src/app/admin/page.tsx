'use client';

import { useEffect, useState } from 'react';
import { useAuth } from '@/app/providers/AuthProvider';
import { getAdminStats } from '@/lib/services/adminService';
import Loader from '@/app/components/Loader';

interface AdminStats {
  totalUsers: number;
  totalVehicles: number;
  totalExperiences: number;
  totalBookings: number;
  pendingListings: number;
  totalRevenueLKR: number;
}

const AdminDashboard = () => {
  const { user } = useAuth();
  const [stats, setStats] = useState<AdminStats | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const data = await getAdminStats();
        setStats(data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  if (loading) return <Loader />;

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Dashboard</h1>
      <p className="text-gray-500 mb-8">Welcome back, {user?.name}</p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        <StatCard
          label="Total Users"
          value={stats?.totalUsers || 0}
          color="bg-blue-500"
        />
        <StatCard
          label="Vehicle Listings"
          value={stats?.totalVehicles || 0}
          color="bg-primary-500"
        />
        <StatCard
          label="Experience Listings"
          value={stats?.totalExperiences || 0}
          color="bg-accent-500"
        />
        <StatCard
          label="Total Bookings"
          value={stats?.totalBookings || 0}
          color="bg-purple-500"
        />
        <StatCard
          label="Pending Approval"
          value={stats?.pendingListings || 0}
          color="bg-red-500"
        />
        <StatCard
          label="Revenue (LKR)"
          value={stats?.totalRevenueLKR || 0}
          color="bg-emerald-500"
          prefix="Rs. "
        />
      </div>
    </div>
  );
};

function StatCard({
  label,
  value,
  color,
  prefix = '',
}: {
  label: string;
  value: number;
  color: string;
  prefix?: string;
}) {
  return (
    <div className="bg-white rounded-xl border shadow-sm p-6">
      <div
        className={`w-10 h-10 ${color} rounded-lg mb-3 flex items-center justify-center`}
      >
        <span className="text-white text-lg font-bold">#</span>
      </div>
      <p className="text-sm text-gray-500">{label}</p>
      <p className="text-2xl font-bold mt-1">
        {prefix}
        {value.toLocaleString()}
      </p>
    </div>
  );
}

export default AdminDashboard;
