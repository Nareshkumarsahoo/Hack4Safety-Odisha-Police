import React, { useState } from 'react';
import { useQuery } from 'react-query';
import { Download, Filter, BarChart3, PieChart, TrendingUp, Calendar } from 'lucide-react';
import { dashboardAPI, casesAPI } from '../services/api';
import { formatDate } from '../utils/helpers';
import LoadingSpinner from '../components/common/LoadingSpinner';

const Reports = () => {
  const [filters, setFilters] = useState({
    startDate: '',
    endDate: '',
    policeStation: '',
    crimeType: ''
  });

  const { data: stats, isLoading } = useQuery(
    ['reports-stats', filters],
    () => dashboardAPI.getStats().then(res => res.data)
  );

  const { data: cases } = useQuery(
    ['reports-cases', filters],
    () => casesAPI.getAll({ 
      limit: 1000,
      ...filters 
    }).then(res => res.data.cases)
  );

  const generateReport = (type) => {
    // In a real app, this would generate and download a PDF/Excel report
    alert(`${type} report generation would be implemented here`);
  };

  if (isLoading) return <LoadingSpinner />;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Reports & Analytics</h1>
          <p className="text-gray-600">Generate reports and view analytical insights</p>
        </div>
        <div className="flex space-x-2 mt-4 sm:mt-0">
          <button
            onClick={() => generateReport('monthly')}
            className="inline-flex items-center px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50"
          >
            <Download size={16} className="mr-2" />
            Export
          </button>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
        <div className="flex items-center mb-4">
          <Filter size={20} className="text-gray-400 mr-2" />
          <h3 className="text-lg font-medium text-gray-900">Report Filters</h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Start Date
            </label>
            <input
              type="date"
              value={filters.startDate}
              onChange={(e) => setFilters(prev => ({ ...prev, startDate: e.target.value }))}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              End Date
            </label>
            <input
              type="date"
              value={filters.endDate}
              onChange={(e) => setFilters(prev => ({ ...prev, endDate: e.target.value }))}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Crime Type
            </label>
            <select
              value={filters.crimeType}
              onChange={(e) => setFilters(prev => ({ ...prev, crimeType: e.target.value }))}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="">All Types</option>
              <option value="Theft">Theft</option>
              <option value="Murder">Murder</option>
              <option value="Fraud">Fraud</option>
              <option value="Assault">Assault</option>
            </select>
          </div>
          <div className="flex items-end">
            <button
              onClick={() => setFilters({ startDate: '', endDate: '', policeStation: '', crimeType: '' })}
              className="w-full px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50"
            >
              Clear Filters
            </button>
          </div>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Total Cases"
          value={stats?.totalCases || 0}
          icon={BarChart3}
          color="blue"
          change="+12%"
        />
        <StatCard
          title="Under Investigation"
          value={stats?.underInvestigation || 0}
          icon={TrendingUp}
          color="yellow"
          change="+5%"
        />
        <StatCard
          title="Chargesheet Filed"
          value={stats?.chargesheetFiled || 0}
          icon={PieChart}
          color="green"
          change="+8%"
        />
        <StatCard
          title="Closed Cases"
          value={stats?.closedCases || 0}
          icon={Calendar}
          color="purple"
          change="+3%"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Crime Type Distribution */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-medium text-gray-900 mb-4">Crime Type Distribution</h3>
          <div className="space-y-3">
            {stats?.casesByType?.map((type, index) => (
              <div key={type._id} className="flex items-center justify-between">
                <span className="text-sm text-gray-600">{type._id}</span>
                <div className="flex items-center space-x-3">
                  <div className="w-32 bg-gray-200 rounded-full h-2">
                    <div
                      className="h-2 rounded-full bg-blue-600"
                      style={{ 
                        width: `${(type.count / Math.max(...stats.casesByType.map(t => t.count))) * 100}%` 
                      }}
                    ></div>
                  </div>
                  <span className="text-sm font-medium text-gray-900 w-8 text-right">
                    {type.count}
                  </span>
                </div>
              </div>
            ))}
            {(!stats?.casesByType || stats.casesByType.length === 0) && (
              <p className="text-gray-500 text-center py-4">No data available</p>
            )}
          </div>
        </div>

        {/* Recent Cases */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200">
          <div className="px-6 py-4 border-b border-gray-200">
            <h3 className="text-lg font-medium text-gray-900">Recent Cases</h3>
          </div>
          <div className="divide-y divide-gray-200">
            {cases?.slice(0, 5).map((caseItem) => (
              <div key={caseItem._id} className="px-6 py-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-900">
                      {caseItem.caseNumber}
                    </p>
                    <p className="text-sm text-gray-600">{caseItem.crimeType}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-gray-900">{caseItem.ioOfficer?.name}</p>
                    <p className="text-xs text-gray-500">
                      {formatDate(caseItem.dateOfFiling)}
                    </p>
                  </div>
                </div>
              </div>
            ))}
            {(!cases || cases.length === 0) && (
              <div className="px-6 py-8 text-center">
                <p className="text-gray-500">No cases found</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Report Types */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200">
        <div className="px-6 py-4 border-b border-gray-200">
          <h3 className="text-lg font-medium text-gray-900">Generate Reports</h3>
        </div>
        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <ReportTypeCard
              title="Monthly Pendency Report"
              description="Case pendency analysis by police station"
              onGenerate={() => generateReport('monthly-pendency')}
            />
            <ReportTypeCard
              title="Case Type Analysis"
              description="Crime type and IPC section wise analysis"
              onGenerate={() => generateReport('case-type-analysis')}
            />
            <ReportTypeCard
              title="IO Performance Report"
              description="Investigating officer performance metrics"
              onGenerate={() => generateReport('io-performance')}
            />
            <ReportTypeCard
              title="Evidence Status Report"
              description="Evidence tracking and management report"
              onGenerate={() => generateReport('evidence-status')}
            />
            <ReportTypeCard
              title="Court Status Report"
              description="Case status for court submissions"
              onGenerate={() => generateReport('court-status')}
            />
            <ReportTypeCard
              title="Custom Report"
              description="Generate custom report with selected parameters"
              onGenerate={() => generateReport('custom')}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

// Stat Card Component
const StatCard = ({ title, value, icon: Icon, color, change }) => {
  const colorClasses = {
    blue: 'bg-blue-100 text-blue-600',
    yellow: 'bg-yellow-100 text-yellow-600',
    green: 'bg-green-100 text-green-600',
    purple: 'bg-purple-100 text-purple-600'
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
      <div className="flex items-center">
        <div className={`p-3 rounded-lg ${colorClasses[color]}`}>
          <Icon size={24} />
        </div>
        <div className="ml-4">
          <p className="text-sm font-medium text-gray-600">{title}</p>
          <p className="text-2xl font-semibold text-gray-900">{value}</p>
          <p className="text-sm text-green-600">{change} from last month</p>
        </div>
      </div>
    </div>
  );
};

// Report Type Card Component
const ReportTypeCard = ({ title, description, onGenerate }) => {
  return (
    <div className="border border-gray-200 rounded-lg p-4 hover:border-blue-300 transition-colors">
      <h4 className="text-lg font-medium text-gray-900 mb-2">{title}</h4>
      <p className="text-sm text-gray-600 mb-4">{description}</p>
      <button
        onClick={onGenerate}
        className="w-full inline-flex items-center justify-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700"
      >
        <Download size={16} className="mr-2" />
        Generate
      </button>
    </div>
  );
};

export default Reports;