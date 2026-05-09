import React from 'react';
import { Award, Globe, Target, BarChart3 } from 'lucide-react';
import StatsCards from '../dashboard/StatsCards';
import RecentActivities from '../dashboard/RecentActivities';
import RemindersList from '../dashboard/RemindersList';
import QuickActions from '../dashboard/QuickActions';

const SPDashboard = ({ stats, reminders, activities }) => {
  const quickActions = [
    {
      title: 'District Overview',
      description: 'Complete district crime analytics',
      icon: Globe,
      link: '/reports',
      color: 'blue'
    },
    {
      title: 'Performance Metrics',
      description: 'Officer and station performance',
      icon: Award,
      link: '/reports',
      color: 'green'
    },
    {
      title: 'Strategic Planning',
      description: 'Crime prevention strategies',
      icon: Target,
      link: '/reports',
      color: 'purple'
    },
    {
      title: 'Policy Compliance',
      description: 'Ensure procedural adherence',
      icon: BarChart3,
      link: '/reports',
      color: 'orange'
    }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-orange-50 border border-orange-200 rounded-lg p-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-orange-900">SP Office Dashboard</h1>
            <p className="text-orange-700 mt-1">
              District-wide oversight and strategic management
            </p>
          </div>
          <div className="bg-orange-100 p-3 rounded-lg">
            <p className="text-sm font-medium text-orange-800">Your Role: Superintendent of Police</p>
            <p className="text-xs text-orange-600">Focus: District leadership and strategy</p>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <QuickActions 
        title="District Leadership"
        actions={quickActions}
      />

      {/* District-level Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center">
            <div className="p-3 rounded-lg bg-blue-100 text-blue-600">
              <Globe size={24} />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Police Stations</p>
              <p className="text-2xl font-semibold text-gray-900">24</p>
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center">
            <div className="p-3 rounded-lg bg-green-100 text-green-600">
              <Award size={24} />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">District Clearance</p>
              <p className="text-2xl font-semibold text-gray-900">68%</p>
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center">
            <div className="p-3 rounded-lg bg-purple-100 text-purple-600">
              <Target size={24} />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Strategic Goals</p>
              <p className="text-2xl font-semibold text-gray-900">12</p>
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center">
            <div className="p-3 rounded-lg bg-red-100 text-red-600">
              <BarChart3 size={24} />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Priority Areas</p>
              <p className="text-2xl font-semibold text-gray-900">8</p>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Reminders */}
        <RemindersList 
          reminders={reminders}
          title="District Priority Alerts"
          emptyMessage="No district-level alerts"
        />

        {/* Recent Activities */}
        <RecentActivities 
          activities={activities}
          title="District Activities"
        />
      </div>
    </div>
  );
};

export default SPDashboard;