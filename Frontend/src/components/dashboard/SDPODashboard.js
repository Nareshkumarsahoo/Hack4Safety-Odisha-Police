import React from 'react';
import { Map, TrendingUp, Users, BarChart3 } from 'lucide-react';
import StatsCards from '../dashboard/StatsCards';
import RecentActivities from '../dashboard/RecentActivities';
import RemindersList from '../dashboard/RemindersList';
import QuickActions from '../dashboard/QuickActions';

const SDPODashboard = ({ stats, reminders, activities }) => {
  const quickActions = [
    {
      title: 'Circle Analytics',
      description: 'View crime trends across stations',
      icon: BarChart3,
      link: '/reports',
      color: 'blue'
    },
    {
      title: 'Station Comparison',
      description: 'Compare performance across stations',
      icon: TrendingUp,
      link: '/reports',
      color: 'green'
    },
    {
      title: 'Officer Oversight',
      description: 'Monitor IIC and IO performance',
      icon: Users,
      link: '/reports',
      color: 'purple'
    },
    {
      title: 'Area Crime Map',
      description: 'View crime distribution in your circle',
      icon: Map,
      link: '/reports',
      color: 'orange'
    }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-purple-50 border border-purple-200 rounded-lg p-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-purple-900">Circle Office Dashboard</h1>
            <p className="text-purple-700 mt-1">
              Oversee multiple police stations in your circle
            </p>
          </div>
          <div className="bg-purple-100 p-3 rounded-lg">
            <p className="text-sm font-medium text-purple-800">Your Role: DSP Circle Office</p>
            <p className="text-xs text-purple-600">Focus: Multi-station oversight and coordination</p>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <QuickActions 
        title="Circle Management"
        actions={quickActions}
      />

      {/* Enhanced Stats for Circle View */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center">
            <div className="p-3 rounded-lg bg-blue-100 text-blue-600">
              <BarChart3 size={24} />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Stations in Circle</p>
              <p className="text-2xl font-semibold text-gray-900">8</p>
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center">
            <div className="p-3 rounded-lg bg-green-100 text-green-600">
              <TrendingUp size={24} />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Clearance Rate</p>
              <p className="text-2xl font-semibold text-gray-900">72%</p>
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center">
            <div className="p-3 rounded-lg bg-orange-100 text-orange-600">
              <Users size={24} />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Active Officers</p>
              <p className="text-2xl font-semibold text-gray-900">45</p>
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center">
            <div className="p-3 rounded-lg bg-red-100 text-red-600">
              <Map size={24} />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Hotspot Areas</p>
              <p className="text-2xl font-semibold text-gray-900">3</p>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Reminders */}
        <RemindersList 
          reminders={reminders}
          title="Circle-wide Alerts"
          emptyMessage="No critical alerts in your circle"
        />

        {/* Recent Activities */}
        <RecentActivities 
          activities={activities}
          title="Circle Activities"
        />
      </div>
    </div>
  );
};

export default SDPODashboard;