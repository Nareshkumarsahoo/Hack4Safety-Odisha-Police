import React from 'react';
import { useQuery } from 'react-query';
import { useAuth } from '../contexts/AuthContext';
import { dashboardAPI, casesAPI } from '../services/api';
import { USER_ROLES } from '../utils/constants';
import LoadingSpinner from '../components/common/LoadingSpinner';

// Import different dashboard components
import IODashboard from '../components/dashboard/IODashboard';
import IICDashboard from '../components/dashboard/IICDashboard';
import SDPODashboard from '../components/dashboard/SDPODashboard';
import SPDashboard from '../components/dashboard/SPDashboard';
import AdminDashboard from '../components/dashboard/AdminDashboard';

const Dashboard = () => {
  const { user } = useAuth();
  
  const { data: stats, isLoading: statsLoading } = useQuery(
    'dashboard-stats',
    () => dashboardAPI.getStats().then(res => res.data),
    { refetchInterval: 300000 }
  );

  const { data: reminders, isLoading: remindersLoading } = useQuery(
    'dashboard-reminders',
    () => dashboardAPI.getReminders().then(res => res.data)
  );

  const { data: activities, isLoading: activitiesLoading } = useQuery(
    'dashboard-activities',
    () => dashboardAPI.getActivities().then(res => res.data)
  );

  if (statsLoading) {
    return <LoadingSpinner />;
  }

  // Render different dashboard based on user role
  const renderDashboard = () => {
    switch (user?.role) {
      case USER_ROLES.IO:
        return (
          <IODashboard 
            stats={stats}
            reminders={reminders}
            activities={activities}
          />
        );
      
      case USER_ROLES.IIC:
        return (
          <IICDashboard 
            stats={stats}
            reminders={reminders}
            activities={activities}
          />
        );
      
      case USER_ROLES.SDPO:
        return (
          <SDPODashboard 
            stats={stats}
            reminders={reminders}
            activities={activities}
          />
        );
      
      case USER_ROLES.SP:
        return (
          <SPDashboard 
            stats={stats}
            reminders={reminders}
            activities={activities}
          />
        );
      
      case USER_ROLES.ADMIN:
        return (
          <AdminDashboard 
            stats={stats}
            reminders={reminders}
            activities={activities}
          />
        );
      
      default:
        return <IODashboard stats={stats} reminders={reminders} activities={activities} />;
    }
  };

  return (
    <div className="space-y-6">
      {renderDashboard()}
    </div>
  );
};

export default Dashboard;