'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { 
  Search, 
  Filter, 
  Plus, 
  Edit, 
  Trash2, 
  Shield, 
  UserPlus,
  MoreVertical,
  CheckCircle,
  XCircle,
  Lock
} from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { getAllUsers, createUser, updateUser, deleteUser, suspendUser, activateUser, resetUserPassword } from '@/lib/api';

export default function AdminUsersPage() {
  const { user } = useAuth();
  const router = useRouter();
  
  const [searchQuery, setSearchQuery] = useState('');
  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [selectedUser, setSelectedUser] = useState<any>(null);
  const [users, setUsers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadUsers();
  }, []);

  const loadUsers = async () => {
    setLoading(true);
    try {
      const data = await getAllUsers();
      setUsers(data);
    } catch (error) {
      console.error('Failed to load users:', error);
      // Fallback data
      setUsers([
        { id: 1, name: 'John Doe', email: 'john@example.com', role: 'User', status: 'Active', joined: '2024-01-15', lastActive: '2 min ago' },
        { id: 2, name: 'Sarah Smith', email: 'sarah@example.com', role: 'Admin', status: 'Active', joined: '2024-01-10', lastActive: '15 min ago' },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const filteredUsers = users.filter(u =>
    u.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    u.email.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleEditUser = (user: any) => {
    setSelectedUser(user);
    setShowEditModal(true);
  };

  const handleDeleteUser = async (id: number) => {
    if (confirm('Are you sure you want to delete this user?')) {
      try {
        await deleteUser(id);
        loadUsers();
      } catch (error) {
        console.error('Failed to delete user:', error);
      }
    }
  };

  const handleSuspendUser = async (id: number) => {
    try {
      await suspendUser(id);
      loadUsers();
    } catch (error) {
      console.error('Failed to suspend user:', error);
    }
  };

  const handleActivateUser = async (id: number) => {
    try {
      await activateUser(id);
      loadUsers();
    } catch (error) {
      console.error('Failed to activate user:', error);
    }
  };

  const handleResetPassword = async (id: number) => {
    if (confirm('Send password reset email to this user?')) {
      try {
        await resetUserPassword(id);
        alert('Password reset email sent');
      } catch (error) {
        console.error('Failed to reset password:', error);
      }
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-[#2563EB]/30 border-t-[#2563EB] rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-slate-500 text-sm">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F8FAFC]">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 px-6 py-4">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold text-[#0F172A]" style={{ fontFamily: 'Poppins, sans-serif' }}>
            User Management
          </h1>
          <button
            onClick={() => setShowAddModal(true)}
            className="flex items-center space-x-2 px-4 py-2 premium-button"
          >
            <UserPlus className="w-4 h-4" />
            <span>Add User</span>
          </button>
        </div>
      </header>

      <main className="p-6">
        {/* Filters */}
        <div className="premium-card p-4 mb-6">
          <div className="flex items-center space-x-4">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search users..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-4 py-2 bg-gray-100 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
              />
            </div>
            <button className="flex items-center space-x-2 px-4 py-2 border border-gray-200 rounded-lg hover:bg-gray-50 transition">
              <Filter className="w-4 h-4 text-slate-600" />
              <span className="text-sm font-medium text-slate-600">Filters</span>
            </button>
          </div>
        </div>

        {/* Users Table */}
        <div className="premium-card">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left py-4 px-4 text-sm font-medium text-slate-500">User</th>
                  <th className="text-left py-4 px-4 text-sm font-medium text-slate-500">Role</th>
                  <th className="text-left py-4 px-4 text-sm font-medium text-slate-500">Status</th>
                  <th className="text-left py-4 px-4 text-sm font-medium text-slate-500">Joined</th>
                  <th className="text-left py-4 px-4 text-sm font-medium text-slate-500">Last Active</th>
                  <th className="text-left py-4 px-4 text-sm font-medium text-slate-500">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredUsers.map((userData) => (
                  <tr key={userData.id} className="border-b border-gray-100 hover:bg-gray-50">
                    <td className="py-4 px-4">
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 rounded-full bg-[#2563EB] flex items-center justify-center text-white text-sm font-medium">
                          {userData.name[0]}
                        </div>
                        <div>
                          <p className="text-sm font-medium text-[#0F172A]">{userData.name}</p>
                          <p className="text-xs text-slate-500">{userData.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="py-4 px-4">
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                        userData.role === 'Admin' ? 'bg-purple-100 text-purple-700' : 'bg-blue-100 text-blue-700'
                      }`}>
                        {userData.role}
                      </span>
                    </td>
                    <td className="py-4 px-4">
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                        userData.status === 'Active' ? 'bg-green-100 text-green-700' :
                        userData.status === 'Suspended' ? 'bg-red-100 text-red-700' :
                        'bg-gray-100 text-gray-700'
                      }`}>
                        {userData.status}
                      </span>
                    </td>
                    <td className="py-4 px-4 text-sm text-slate-600">{userData.joined}</td>
                    <td className="py-4 px-4 text-sm text-slate-500">{userData.lastActive}</td>
                    <td className="py-4 px-4">
                      <div className="flex items-center space-x-2">
                        <button
                          onClick={() => handleEditUser(userData)}
                          className="p-2 rounded-lg hover:bg-gray-100 transition"
                          title="Edit"
                        >
                          <Edit className="w-4 h-4 text-slate-600" />
                        </button>
                        <button
                          onClick={() => handleResetPassword(userData.id)}
                          className="p-2 rounded-lg hover:bg-gray-100 transition"
                          title="Reset Password"
                        >
                          <Lock className="w-4 h-4 text-slate-600" />
                        </button>
                        {userData.status === 'Active' ? (
                          <button
                            onClick={() => handleSuspendUser(userData.id)}
                            className="p-2 rounded-lg hover:bg-red-50 transition"
                            title="Suspend"
                          >
                            <XCircle className="w-4 h-4 text-red-500" />
                          </button>
                        ) : (
                          <button
                            onClick={() => handleActivateUser(userData.id)}
                            className="p-2 rounded-lg hover:bg-green-50 transition"
                            title="Activate"
                          >
                            <CheckCircle className="w-4 h-4 text-green-500" />
                          </button>
                        )}
                        <button
                          onClick={() => handleDeleteUser(userData.id)}
                          className="p-2 rounded-lg hover:bg-red-50 transition"
                          title="Delete"
                        >
                          <Trash2 className="w-4 h-4 text-red-500" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </main>

      {/* Add User Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl p-6 max-w-md w-full mx-4">
            <h2 className="text-xl font-bold text-[#0F172A] mb-6" style={{ fontFamily: 'Poppins, sans-serif' }}>
              Add New User
            </h2>
            <form className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-[#0F172A] mb-2">Full Name</label>
                <input type="text" className="w-full premium-input" />
              </div>
              <div>
                <label className="block text-sm font-medium text-[#0F172A] mb-2">Email</label>
                <input type="email" className="w-full premium-input" />
              </div>
              <div>
                <label className="block text-sm font-medium text-[#0F172A] mb-2">Role</label>
                <select className="w-full premium-input">
                  <option value="user">User</option>
                  <option value="admin">Admin</option>
                </select>
              </div>
              <div className="flex space-x-3 pt-4">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="flex-1 px-4 py-2 border border-gray-200 rounded-xl hover:bg-gray-50 transition"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 premium-button"
                >
                  Add User
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Edit User Modal */}
      {showEditModal && selectedUser && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl p-6 max-w-md w-full mx-4">
            <h2 className="text-xl font-bold text-[#0F172A] mb-6" style={{ fontFamily: 'Poppins, sans-serif' }}>
              Edit User
            </h2>
            <form className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-[#0F172A] mb-2">Full Name</label>
                <input type="text" defaultValue={selectedUser.name} className="w-full premium-input" />
              </div>
              <div>
                <label className="block text-sm font-medium text-[#0F172A] mb-2">Email</label>
                <input type="email" defaultValue={selectedUser.email} className="w-full premium-input" />
              </div>
              <div>
                <label className="block text-sm font-medium text-[#0F172A] mb-2">Role</label>
                <select className="w-full premium-input" defaultValue={selectedUser.role}>
                  <option value="user">User</option>
                  <option value="admin">Admin</option>
                </select>
              </div>
              <div className="flex space-x-3 pt-4">
                <button
                  type="button"
                  onClick={() => setShowEditModal(false)}
                  className="flex-1 px-4 py-2 border border-gray-200 rounded-xl hover:bg-gray-50 transition"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 premium-button"
                >
                  Save Changes
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
