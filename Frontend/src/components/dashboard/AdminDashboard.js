import React from 'react';
import { Settings, Database, Users, Server } from 'lucide-react';
import StatsCards from '../dashboard/StatsCards';
import RecentActivities from '../dashboard/RecentActivities';
import RemindersList from '../dashboard/RemindersList';
import QuickActions from '../dashboard/QuickActions';

const AdminDashboard = ({ stats, reminders, activities }) => {
  const quickActions = [
    {
      title: 'System Settings',
      description: 'Configure application settings',
      icon: Settings,
      link: '/admin/settings',
      color: 'blue'
    },
    {
      title: 'User Management',
      description: 'Manage officer accounts',
      icon: Users,
      link: '/admin/users',
      color: 'green'
    },
    {
      title: 'Database Management',
      description: 'Backup and maintenance',
      icon: Database,
      link: '/admin/database',
      color: 'purple'
    },
    {
      title: 'System Health',
      description: 'Monitor system performance',
      icon: Server,
      link: '/admin/health',
      color: 'orange'
    }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gray-50 border border-gray-200 rounded-lg p-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">System Administrator Dashboard</h1>
            <p className="text-gray-700 mt-1">
              System management and technical oversight
            </p>
          </div>
          <div className="bg-gray-100 p-3 rounded-lg">
            <p className="text-sm font-medium text-gray-800">Your Role: System Administrator</p>
            <p className="text-xs text-gray-600">Focus: Technical management and support</p>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <QuickActions 
        title="System Administration"
        actions={quickActions}
      />

      {/* System Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center">
            <div className="p-3 rounded-lg bg-blue-100 text-blue-600">
              <Users size={24} />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Active Users</p>
              <p className="text-2xl font-semibold text-gray-900">156</p>
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center">
            <div className="p-3 rounded-lg bg-green-100 text-green-600">
              <Database size={24} />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Database Size</p>
              <p className="text-2xl font-semibold text-gray-900">2.3GB</p>
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center">
            <div className="p-3 rounded-lg bg-purple-100 text-purple-600">
              <Server size={24} />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Uptime</p>
              <p className="text-2xl font-semibold text-gray-900">99.8%</p>
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center">
            <div className="p-3 rounded-lg bg-orange-100 text-orange-600">
              <Settings size={24} />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Pending Tasks</p>
              <p className="text-2xl font-semibold text-gray-900">3</p>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Reminders */}
        <RemindersList 
          reminders={reminders}
          title="System Alerts"
          emptyMessage="No system alerts"
        />

        {/* Recent Activities */}
        <RecentActivities 
          activities={activities}
          title="System Activities"
        />
      </div>
    </div>
  );
};

export default AdminDashboard;