import React from 'react';
import { FileText, Clock, CheckCircle, AlertCircle } from 'lucide-react';

const StatsCards = ({ stats }) => {
  const cards = [
    {
      title: 'Total Cases',
      value: stats?.totalCases || 0,
      icon: FileText,
      color: 'blue'
    },
    {
      title: 'Under Investigation',
      value: stats?.underInvestigation || 0,
      icon: Clock,
      color: 'yellow'
    },
    {
      title: 'Chargesheet Filed',
      value: stats?.chargesheetFiled || 0,
      icon: CheckCircle,
      color: 'green'
    },
    {
      title: 'Pending Reviews',
      value: stats?.pendingReviews || 0,
      icon: AlertCircle,
      color: 'red'
    }
  ];

  const getColorClasses = (color) => {
    const colors = {
      blue: 'bg-blue-100 text-blue-600',
      yellow: 'bg-yellow-100 text-yellow-600',
      green: 'bg-green-100 text-green-600',
      red: 'bg-red-100 text-red-600'
    };
    return colors[color];
  };

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {cards.map((card) => {
        const Icon = card.icon;
        return (
          <div key={card.title} className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex items-center">
              <div className={`p-3 rounded-lg ${getColorClasses(card.color)}`}>
                <Icon size={24} />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">{card.title}</p>
                <p className="text-2xl font-semibold text-gray-900">{card.value}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default StatsCards;