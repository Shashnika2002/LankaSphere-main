'use client';

import { useEffect, useState, useCallback } from 'react';
import { toast } from 'react-hot-toast';

import { AppUser } from '@/app/types';
import {
  getUsers,
  toggleUserActive,
  updateUserRole,
} from '@/lib/repositories/userRepository';
import Button from '@/app/components/Button';
import Loader from '@/app/components/Loader';

const AdminUsersPage = () => {
  const [users, setUsers] = useState<AppUser[]>([]);
  const [loading, setLoading] = useState(true);
  const [processingId, setProcessingId] = useState('');

  const fetchUsers = useCallback(async () => {
    try {
      const result = await getUsers(undefined, 50);
      setUsers(result.users);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchUsers();
  }, [fetchUsers]);

  const handleToggleActive = useCallback(
    async (userId: string, currentActive: boolean) => {
      setProcessingId(userId);
      try {
        await toggleUserActive(userId, !currentActive);
        toast.success(currentActive ? 'User deactivated' : 'User activated');
        setUsers((prev) =>
          prev.map((u) =>
            u.id === userId ? { ...u, isActive: !currentActive } : u,
          ),
        );
      } catch (error: any) {
        toast.error(error.message || 'Failed');
      } finally {
        setProcessingId('');
      }
    },
    [],
  );

  const handleRoleChange = useCallback(
    async (userId: string, newRole: string) => {
      setProcessingId(userId);
      try {
        await updateUserRole(userId, newRole as any);
        toast.success('Role updated');
        setUsers((prev) =>
          prev.map((u) =>
            u.id === userId ? { ...u, role: newRole as any } : u,
          ),
        );
      } catch (error: any) {
        toast.error(error.message || 'Failed');
      } finally {
        setProcessingId('');
      }
    },
    [],
  );

  if (loading) return <Loader />;

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Users</h1>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b bg-gray-50">
              <th className="text-left p-3">Name</th>
              <th className="text-left p-3">Email</th>
              <th className="text-left p-3">Role</th>
              <th className="text-left p-3">Status</th>
              <th className="text-left p-3">Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.map((u) => (
              <tr key={u.id} className="border-b hover:bg-gray-50">
                <td className="p-3 font-medium">{u.name}</td>
                <td className="p-3 text-gray-500">{u.email}</td>
                <td className="p-3">
                  <select
                    value={u.role}
                    onChange={(e) => handleRoleChange(u.id, e.target.value)}
                    disabled={processingId === u.id}
                    className="border rounded px-2 py-1 text-sm"
                  >
                    <option value="customer">Customer</option>
                    <option value="seller">Seller</option>
                    <option value="admin">Admin</option>
                  </select>
                </td>
                <td className="p-3">
                  <span
                    className={`text-xs px-2 py-1 rounded-full ${u.isActive ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}
                  >
                    {u.isActive ? 'Active' : 'Inactive'}
                  </span>
                </td>
                <td className="p-3">
                  <Button
                    small
                    outline
                    label={u.isActive ? 'Deactivate' : 'Activate'}
                    onClick={() => handleToggleActive(u.id, u.isActive)}
                    disabled={processingId === u.id}
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminUsersPage;
