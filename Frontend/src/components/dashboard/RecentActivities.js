import React from 'react';
import { formatDateTime } from '../../utils/helpers';

const RecentActivities = ({ activities }) => {
  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200">
      <div className="px-6 py-4 border-b border-gray-200">
        <h3 className="text-lg font-medium text-gray-900">Recent Activities</h3>
      </div>
      <div className="divide-y divide-gray-200">
        {activities?.map((activity) => (
          <div key={activity._id} className="px-6 py-4">
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <p className="text-sm font-medium text-gray-900">
                  {activity.title}
                </p>
                <p className="text-sm text-gray-600 mt-1">
                  {activity.description}
                </p>
                <div className="flex items-center mt-2 text-xs text-gray-500">
                  <span>Case: {activity.caseId?.caseNumber}</span>
                  <span className="mx-2">•</span>
                  <span>By: {activity.ioName}</span>
                </div>
              </div>
              <div className="ml-4 text-xs text-gray-500 text-right">
                {formatDateTime(activity.createdAt)}
              </div>
            </div>
          </div>
        ))}
        
        {(!activities || activities.length === 0) && (
          <div className="px-6 py-8 text-center">
            <p className="text-gray-500">No recent activities</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default RecentActivities;