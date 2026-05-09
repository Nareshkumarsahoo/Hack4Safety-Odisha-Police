import React from 'react';
import { Link } from 'react-router-dom';
import { Users, Shield, BarChart3, FileCheck, AlertTriangle, TrendingUp, Download, Filter, Clock, Eye } from 'lucide-react';
import {
  BarChart, Bar, LineChart, Line, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, AreaChart, Area
} from 'recharts';
import StatsCards from '../dashboard/StatsCards';
import RecentActivities from '../dashboard/RecentActivities';
import RemindersList from '../dashboard/RemindersList';
import QuickActions from '../dashboard/QuickActions';

// Mock data for charts
const caseStatusData = [
  { name: 'Under Investigation', value: 24, color: '#3B82F6' },
  { name: 'Evidence Collection', value: 18, color: '#8B5CF6' },
  { name: 'Chargesheet Filed', value: 32, color: '#10B981' },
  { name: 'Trial Ongoing', value: 15, color: '#F59E0B' },
  { name: 'Closed', value: 28, color: '#6B7280' },
];

const stationPerformanceData = [
  { month: 'Jan', cases: 45, solved: 28, pending: 17 },
  { month: 'Feb', cases: 52, solved: 35, pending: 17 },
  { month: 'Mar', cases: 48, solved: 32, pending: 16 },
  { month: 'Apr', cases: 67, solved: 45, pending: 22 },
  { month: 'May', cases: 73, solved: 52, pending: 21 },
  { month: 'Jun', cases: 58, solved: 42, pending: 16 },
];

const officerPerformanceData = [
  { officer: 'IO-7842', cases: 18, solved: 15, rating: 4.8 },
  { officer: 'IO-8913', cases: 22, solved: 18, rating: 4.6 },
  { officer: 'IO-4567', cases: 15, solved: 12, rating: 4.4 },
  { officer: 'IO-2345', cases: 20, solved: 16, rating: 4.7 },
  { officer: 'IO-6789', cases: 16, solved: 13, rating: 4.3 },
];

const evidenceApprovalData = [
  { day: 'Mon', submitted: 12, approved: 8, rejected: 2 },
  { day: 'Tue', submitted: 15, approved: 12, rejected: 1 },
  { day: 'Wed', submitted: 18, approved: 15, rejected: 1 },
  { day: 'Thu', submitted: 14, approved: 11, rejected: 2 },
  { day: 'Fri', submitted: 16, approved: 14, rejected: 1 },
  { day: 'Sat', submitted: 8, approved: 6, rejected: 1 },
];

const crimeTypeData = [
  { type: 'Property', cases: 42, color: '#EF4444' },
  { type: 'Violent', cases: 28, color: '#F59E0B' },
  { type: 'Cyber', cases: 15, color: '#8B5CF6' },
  { type: 'Drug', cases: 23, color: '#10B981' },
  { type: 'Other', cases: 12, color: '#6B7280' },
];

// Chart Components
const StationCaseStatusChart = () => (
  <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-200">
    <div className="flex items-center justify-between mb-6">
      <div>
        <h3 className="text-lg font-bold text-gray-900">Station Case Overview</h3>
        <p className="text-sm text-gray-500">Total cases distribution by status</p>
      </div>
      <div className="flex items-center space-x-2">
        <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
          <Filter className="h-4 w-4 text-gray-600" />
        </button>
        <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
          <Download className="h-4 w-4 text-gray-600" />
        </button>
      </div>
    </div>
    <ResponsiveContainer width="100%" height={300}>
      <PieChart>
        <Pie
          data={caseStatusData}
          cx="50%"
          cy="50%"
          innerRadius={60}
          outerRadius={100}
          paddingAngle={2}
          dataKey="value"
          label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
        >
          {caseStatusData.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={entry.color} />
          ))}
        </Pie>
        <Tooltip 
          formatter={(value) => [`${value} cases`, 'Count']}
          contentStyle={{ 
            backgroundColor: 'white', 
            border: '1px solid #E5E7EB',
            borderRadius: '8px',
            boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
          }}
        />
        <Legend />
      </PieChart>
    </ResponsiveContainer>
  </div>
);

const StationPerformanceChart = () => (
  <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-200">
    <div className="flex items-center justify-between mb-6">
      <div>
        <h3 className="text-lg font-bold text-gray-900">Station Performance Trend</h3>
        <p className="text-sm text-gray-500">Monthly case resolution progress</p>
      </div>
      <div className="flex items-center space-x-4">
        <div className="flex items-center space-x-2">
          <div className="w-3 h-3 bg-green-500 rounded-full"></div>
          <span className="text-sm text-gray-600">Solved</span>
        </div>
        <div className="flex items-center space-x-2">
          <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
          <span className="text-sm text-gray-600">Total Cases</span>
        </div>
        <div className="flex items-center space-x-2">
          <div className="w-3 h-3 bg-orange-500 rounded-full"></div>
          <span className="text-sm text-gray-600">Pending</span>
        </div>
      </div>
    </div>
    <ResponsiveContainer width="100%" height={300}>
      <AreaChart data={stationPerformanceData}>
        <CartesianGrid strokeDasharray="3 3" stroke="#F3F4F6" />
        <XAxis 
          dataKey="month" 
          stroke="#6B7280"
          fontSize={12}
        />
        <YAxis 
          stroke="#6B7280"
          fontSize={12}
        />
        <Tooltip 
          contentStyle={{ 
            backgroundColor: 'white', 
            border: '1px solid #E5E7EB',
            borderRadius: '8px',
            boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
          }}
        />
        <Legend />
        <Area 
          type="monotone" 
          dataKey="cases" 
          stroke="#3B82F6" 
          fill="#3B82F6"
          fillOpacity={0.1}
          strokeWidth={2}
          name="Total Cases"
        />
        <Area 
          type="monotone" 
          dataKey="solved" 
          stroke="#10B981" 
          fill="#10B981"
          fillOpacity={0.1}
          strokeWidth={2}
          name="Solved Cases"
        />
        <Area 
          type="monotone" 
          dataKey="pending" 
          stroke="#F59E0B" 
          fill="#F59E0B"
          fillOpacity={0.1}
          strokeWidth={2}
          name="Pending Cases"
        />
      </AreaChart>
    </ResponsiveContainer>
  </div>
);

const OfficerPerformanceChart = () => (
  <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-200">
    <div className="flex items-center justify-between mb-6">
      <div>
        <h3 className="text-lg font-bold text-gray-900">Officer Performance</h3>
        <p className="text-sm text-gray-500">Case handling efficiency by officer</p>
      </div>
      <div className="flex items-center space-x-2 text-sm text-green-600 font-medium">
        <TrendingUp className="h-4 w-4" />
        <span>+12% avg efficiency</span>
      </div>
    </div>
    <ResponsiveContainer width="100%" height={300}>
      <BarChart data={officerPerformanceData}>
        <CartesianGrid strokeDasharray="3 3" stroke="#F3F4F6" />
        <XAxis 
          dataKey="officer" 
          stroke="#6B7280"
          fontSize={11}
        />
        <YAxis 
          stroke="#6B7280"
          fontSize={12}
        />
        <Tooltip 
          contentStyle={{ 
            backgroundColor: 'white', 
            border: '1px solid #E5E7EB',
            borderRadius: '8px',
            boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
          }}
        />
        <Legend />
        <Bar 
          dataKey="cases" 
          name="Total Cases" 
          fill="#3B82F6" 
          radius={[4, 4, 0, 0]}
        />
        <Bar 
          dataKey="solved" 
          name="Solved Cases" 
          fill="#10B981" 
          radius={[4, 4, 0, 0]}
        />
      </BarChart>
    </ResponsiveContainer>
  </div>
);

const EvidenceApprovalChart = () => (
  <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-200">
    <div className="flex items-center justify-between mb-6">
      <div>
        <h3 className="text-lg font-bold text-gray-900">Evidence Approval Flow</h3>
        <p className="text-sm text-gray-500">Daily evidence submission and approval</p>
      </div>
      <div className="bg-green-50 text-green-700 px-3 py-1 rounded-full text-sm font-medium">
        92% Approval Rate
      </div>
    </div>
    <ResponsiveContainer width="100%" height={300}>
      <LineChart data={evidenceApprovalData}>
        <CartesianGrid strokeDasharray="3 3" stroke="#F3F4F6" />
        <XAxis 
          dataKey="day" 
          stroke="#6B7280"
          fontSize={12}
        />
        <YAxis 
          stroke="#6B7280"
          fontSize={12}
        />
        <Tooltip 
          contentStyle={{ 
            backgroundColor: 'white', 
            border: '1px solid #E5E7EB',
            borderRadius: '8px',
            boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
          }}
        />
        <Legend />
        <Line 
          type="monotone" 
          dataKey="submitted" 
          stroke="#3B82F6" 
          strokeWidth={3}
          dot={{ fill: '#3B82F6', strokeWidth: 2, r: 4 }}
          name="Submitted"
        />
        <Line 
          type="monotone" 
          dataKey="approved" 
          stroke="#10B981" 
          strokeWidth={3}
          dot={{ fill: '#10B981', strokeWidth: 2, r: 4 }}
          name="Approved"
        />
        <Line 
          type="monotone" 
          dataKey="rejected" 
          stroke="#EF4444" 
          strokeWidth={3}
          dot={{ fill: '#EF4444', strokeWidth: 2, r: 4 }}
          name="Rejected"
        />
      </LineChart>
    </ResponsiveContainer>
  </div>
);

const CrimeTypeDistribution = () => (
  <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-200">
    <div className="flex items-center justify-between mb-6">
      <div>
        <h3 className="text-lg font-bold text-gray-900">Crime Type Distribution</h3>
        <p className="text-sm text-gray-500">Cases categorized by crime type</p>
      </div>
      <button className="flex items-center space-x-2 text-blue-600 text-sm font-medium">
        <Eye className="h-4 w-4" />
        <span>View Details</span>
      </button>
    </div>
    <ResponsiveContainer width="100%" height={300}>
      <BarChart data={crimeTypeData} layout="vertical">
        <CartesianGrid strokeDasharray="3 3" stroke="#F3F4F6" horizontal={false} />
        <XAxis 
          type="number"
          stroke="#6B7280"
          fontSize={12}
        />
        <YAxis 
          dataKey="type" 
          type="category"
          stroke="#6B7280"
          fontSize={12}
          width={80}
        />
        <Tooltip 
          formatter={(value) => [`${value} cases`, 'Count']}
          contentStyle={{ 
            backgroundColor: 'white', 
            border: '1px solid #E5E7EB',
            borderRadius: '8px',
            boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
          }}
        />
        <Bar 
          dataKey="cases" 
          name="Cases" 
          radius={[0, 4, 4, 0]}
        >
          {crimeTypeData.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={entry.color} />
          ))}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  </div>
);

const IICDashboard = ({ stats, reminders, activities }) => {
  const quickActions = [
    {
      title: 'Monitor Cases',
      description: 'Review all cases in your station',
      icon: BarChart3,
      link: '/cases',
      color: 'blue',
      gradient: 'from-blue-500 to-blue-600'
    },
    {
      title: 'Approve Evidence',
      description: 'Verify and approve evidence submissions',
      icon: Shield,
      link: '/evidence',
      color: 'green',
      gradient: 'from-green-500 to-green-600'
    },
    {
      title: 'Officer Management',
      description: 'Review IO performance and assignments',
      icon: Users,
      link: '/officers',
      color: 'purple',
      gradient: 'from-purple-500 to-purple-600'
    },
    {
      title: 'Generate Reports',
      description: 'Create station performance reports',
      icon: FileCheck,
      link: '/reports',
      color: 'orange',
      gradient: 'from-orange-500 to-orange-600'
    }
  ];

  const criticalMetrics = [
    { label: 'Station Efficiency', value: '87%', trend: '+5%', positive: true },
    { label: 'Case Clearance', value: '76%', trend: '+3%', positive: true },
    { label: 'Evidence Approval', value: '92%', trend: '+2%', positive: true },
    { label: 'Avg Resolution Time', value: '18 days', trend: '-2 days', positive: true },
  ];

  return (
    <div className="min-h-screen bg-gray-50 p-6 space-y-6">
      {/* Enhanced Header */}
      <div className="bg-gradient-to-r from-green-600 to-emerald-700 rounded-2xl p-8 text-white shadow-lg">
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between">
          <div className="flex-1">
            <div className="flex items-center space-x-4 mb-3">
              <div className="bg-white/20 p-3 rounded-xl backdrop-blur-sm">
                <Shield className="h-8 w-8" />
              </div>
              <div>
                <h1 className="text-3xl font-bold">Station House Officer Dashboard</h1>
                <p className="text-green-100 mt-2 text-lg">
                  Comprehensive station oversight and management system
                </p>
              </div>
            </div>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20 mt-4 lg:mt-0">
            <p className="font-semibold text-white">Station: PS-42 • Delhi North</p>
            <p className="text-green-100 text-sm">Officer in Charge since Jan 2024</p>
            <div className="flex items-center mt-2 space-x-2">
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
              <span className="text-green-300 text-sm">Active Supervision</span>
            </div>
          </div>
        </div>
      </div>

      {/* Critical Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {criticalMetrics.map((metric, index) => (
          <div key={index} className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">{metric.label}</p>
                <p className="text-2xl font-bold text-gray-900 mt-1">{metric.value}</p>
              </div>
              <div className={`flex items-center space-x-1 ${
                metric.positive ? 'text-green-600' : 'text-red-600'
              }`}>
                <TrendingUp className="h-4 w-4" />
                <span className="text-sm font-medium">{metric.trend}</span>
              </div>
            </div>
            <div className="mt-4 w-full bg-gray-200 rounded-full h-2">
              <div 
                className={`h-2 rounded-full ${
                  metric.positive ? 'bg-green-500' : 'bg-red-500'
                }`}
                style={{ width: metric.value }}
              ></div>
            </div>
          </div>
        ))}
      </div>

      {/* Enhanced Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {quickActions.map((action, index) => (
          <Link
            key={index}
            to={action.link}
            className="group bg-white rounded-xl shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 hover:border-gray-200 overflow-hidden"
          >
            <div className={`bg-gradient-to-r ${action.gradient} p-1`}>
              <div className="bg-white/90 backdrop-blur-sm p-5 rounded-t-lg">
                <div className="flex items-center justify-between">
                  <action.icon className={`h-8 w-8 text-${action.color}-600`} />
                  <div className="text-right">
                    <p className="text-xs font-medium text-gray-500">Management</p>
                  </div>
                </div>
                <h3 className="font-bold text-gray-900 mt-3 text-lg group-hover:text-gray-700 transition-colors">
                  {action.title}
                </h3>
                <p className="text-gray-600 text-sm mt-1">{action.description}</p>
              </div>
            </div>
            <div className="p-4 bg-gradient-to-r from-white to-gray-50">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-gray-700">Access Panel</span>
                <div className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center group-hover:bg-gray-200 transition-colors">
                  <Eye className="h-4 w-4 text-gray-600" />
                </div>
              </div>
            </div>
          </Link>
        ))}
      </div>

      {/* Stats Overview */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-gray-900">Station Performance Overview</h2>
          <div className="flex items-center space-x-2 text-sm text-gray-500">
            <Clock className="h-4 w-4" />
            <span>Last 30 days • PS-42</span>
          </div>
        </div>
        <StatsCards stats={stats} />
      </div>

      {/* Charts Section - Row 1 */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        <StationCaseStatusChart />
        <StationPerformanceChart />
      </div>

      {/* Charts Section - Row 2 */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        <OfficerPerformanceChart />
        <EvidenceApprovalChart />
      </div>

      {/* Charts Section - Row 3 */}
      <div className="grid grid-cols-1">
        <CrimeTypeDistribution />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Enhanced Reminders */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="bg-gradient-to-r from-orange-50 to-amber-50 p-6 border-b border-orange-100">
            <div className="flex items-center space-x-3">
              <div className="bg-orange-100 p-2 rounded-lg">
                <AlertTriangle className="h-6 w-6 text-orange-600" />
              </div>
              <div>
                <h2 className="text-xl font-bold text-gray-900">Station Alerts</h2>
                <p className="text-orange-600 text-sm">Requires immediate attention</p>
              </div>
            </div>
          </div>
          <div className="p-6">
            <RemindersList 
              reminders={reminders}
              emptyMessage="No critical alerts for your station"
            />
          </div>
        </div>

        {/* Enhanced Recent Activities */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="bg-gradient-to-r from-blue-50 to-cyan-50 p-6 border-b border-blue-100">
            <div className="flex items-center space-x-3">
              <div className="bg-blue-100 p-2 rounded-lg">
                <FileCheck className="h-6 w-6 text-blue-600" />
              </div>
              <div>
                <h2 className="text-xl font-bold text-gray-900">Station Activities</h2>
                <p className="text-blue-600 text-sm">Recent operations and updates</p>
              </div>
            </div>
          </div>
          <div className="p-6">
            <RecentActivities 
              activities={activities}
            />
          </div>
        </div>
      </div>

      {/* Enhanced Supervision Guidelines */}
      <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200 rounded-2xl p-8 shadow-sm">
        <div className="flex items-start space-x-4">
          <div className="bg-blue-100 p-3 rounded-xl flex-shrink-0">
            <Shield className="h-8 w-8 text-blue-600" />
          </div>
          <div className="flex-1">
            <h3 className="text-2xl font-bold text-blue-900 mb-6">Supervision Protocol & Guidelines</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <div className="bg-white/60 backdrop-blur-sm p-5 rounded-xl border border-blue-200">
                <h4 className="font-semibold text-blue-800 mb-3 flex items-center">
                  <BarChart3 className="h-5 w-5 mr-2" />
                  Case Monitoring
                </h4>
                <ul className="text-blue-700 text-sm space-y-2">
                  <li>• Daily review of case progress</li>
                  <li>• Monitor investigation timelines</li>
                  <li>• Ensure quality of chargesheets</li>
                  <li>• Track court submission deadlines</li>
                </ul>
              </div>
              <div className="bg-white/60 backdrop-blur-sm p-5 rounded-xl border border-blue-200">
                <h4 className="font-semibold text-blue-800 mb-3 flex items-center">
                  <Users className="h-5 w-5 mr-2" />
                  Team Management
                </h4>
                <ul className="text-blue-700 text-sm space-y-2">
                  <li>• Optimize officer workload distribution</li>
                  <li>• Review performance metrics</li>
                  <li>• Conduct regular briefings</li>
                  <li>• Manage training requirements</li>
                </ul>
              </div>
              <div className="bg-white/60 backdrop-blur-sm p-5 rounded-xl border border-blue-200">
                <h4 className="font-semibold text-blue-800 mb-3 flex items-center">
                  <FileCheck className="h-5 w-5 mr-2" />
                  Quality Control
                </h4>
                <ul className="text-blue-700 text-sm space-y-2">
                  <li>• Verify evidence documentation</li>
                  <li>• Ensure procedural compliance</li>
                  <li>• Review investigation reports</li>
                  <li>• Maintain audit trails</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer Status Bar */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4">
        <div className="flex items-center justify-between text-sm text-gray-600">
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              <span>Station: Operational • PS-42</span>
            </div>
            <div className="flex items-center space-x-2">
              <Clock className="h-4 w-4" />
              <span>Last updated: Today, 15:45</span>
            </div>
          </div>
          <div className="text-right">
            <span className="font-medium">SHO Dashboard v2.1</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default IICDashboard;