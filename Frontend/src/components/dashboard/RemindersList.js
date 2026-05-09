import React from 'react';
import { AlertCircle, Clock, CheckCircle } from 'lucide-react';
import { formatDate, getPriorityColor } from '../../utils/helpers';

const RemindersList = ({ reminders }) => {
  const getReminderIcon = (type) => {
    const icons = {
      'No Entry': Clock,
      'Chargesheet Due': AlertCircle,
      'Hearing Date': Clock,
      'Evidence Pending': AlertCircle,
      'Review Required': AlertCircle
    };
    return icons[type] || AlertCircle;
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200">
      <div className="px-6 py-4 border-b border-gray-200">
        <h3 className="text-lg font-medium text-gray-900">Pending Reminders</h3>
      </div>
      <div className="divide-y divide-gray-200">
        {reminders?.map((reminder) => {
          const Icon = getReminderIcon(reminder.type);
          return (
            <div key={reminder._id} className="px-6 py-4">
              <div className="flex items-start justify-between">
                <div className="flex items-start space-x-3">
                  <div className="p-2 bg-red-100 rounded-lg">
                    <Icon size={16} className="text-red-600" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-900">
                      {reminder.title}
                    </p>
                    <p className="text-sm text-gray-600 mt-1">
                      {reminder.message}
                    </p>
                    <div className="flex items-center mt-2 space-x-4">
                      <span className="text-xs text-gray-500">
                        Case: {reminder.caseId?.caseNumber}
                      </span>
                      <span className={`px-2 py-1 text-xs font-medium rounded-full ${getPriorityColor(reminder.priority)}`}>
                        {reminder.priority}
                      </span>
                    </div>
                  </div>
                </div>
                <div className="text-xs text-gray-500 text-right">
                  <div>Due: {formatDate(reminder.dueDate)}</div>
                </div>
              </div>
            </div>
          );
        })}
        
        {(!reminders || reminders.length === 0) && (
          <div className="px-6 py-8 text-center">
            <CheckCircle size={32} className="mx-auto text-green-500 mb-2" />
            <p className="text-gray-500">No pending reminders</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default RemindersList;