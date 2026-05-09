import React from 'react';
import { Link } from 'react-router-dom';
import { FileText, Clock, AlertCircle, Plus, BarChart3, Users, TrendingUp, Shield, Download, Filter,Bot } from 'lucide-react';
import {
  BarChart, Bar, LineChart, Line, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer
} from 'recharts';
import StatsCards from '../dashboard/StatsCards';
import RecentActivities from '../dashboard/RecentActivities';
import RemindersList from '../dashboard/RemindersList';
import QuickActions from '../dashboard/QuickActions';

// Mock data for charts
const caseStatusData = [
  { name: 'Under Investigation', value: 12, color: '#3B82F6' },
  { name: 'Evidence Collection', value: 8, color: '#8B5CF6' },
  { name: 'Chargesheet Filed', value: 15, color: '#10B981' },
  { name: 'Trial Ongoing', value: 7, color: '#F59E0B' },
  { name: 'Closed', value: 5, color: '#6B7280' },
];

const evidenceTimelineData = [
  { month: 'Jan', evidence: 45, digital: 12 },
  { month: 'Feb', evidence: 52, digital: 18 },
  { month: 'Mar', evidence: 48, digital: 15 },
  { month: 'Apr', evidence: 67, digital: 22 },
  { month: 'May', evidence: 73, digital: 28 },
  { month: 'Jun', evidence: 58, digital: 19 },
];

const investigationProgressData = [
  { case: 'Case #001', progress: 85, timeline: 30 },
  { case: 'Case #002', progress: 45, timeline: 60 },
  { case: 'Case #003', progress: 70, timeline: 45 },
  { case: 'Case #004', progress: 30, timeline: 75 },
  { case: 'Case #005', progress: 90, timeline: 25 },
  { case: 'Case #006', progress: 60, timeline: 50 },
];

const monthlyPerformanceData = [
  { month: 'Jan', cases: 8, evidence: 45, closures: 3 },
  { month: 'Feb', cases: 12, evidence: 52, closures: 5 },
  { month: 'Mar', cases: 10, evidence: 48, closures: 4 },
  { month: 'Apr', cases: 15, evidence: 67, closures: 6 },
  { month: 'May', cases: 18, evidence: 73, closures: 8 },
  { month: 'Jun', cases: 14, evidence: 58, closures: 7 },
];



// Chart Components
const CaseStatusChart = () => (
  <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-200">
    <div className="flex items-center justify-between mb-6">
      <div>
        <h3 className="text-lg font-bold text-gray-900">Case Status Distribution</h3>
        <p className="text-sm text-gray-500">Current case workload overview</p>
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

const EvidenceTimelineChart = () => (
  <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-200">
    <div className="flex items-center justify-between mb-6">
      <div>
        <h3 className="text-lg font-bold text-gray-900">Evidence Collection Trend</h3>
        <p className="text-sm text-gray-500">Monthly evidence collection progress</p>
      </div>
      <div className="flex items-center space-x-4">
        <div className="flex items-center space-x-2">
          <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
          <span className="text-sm text-gray-600">Physical</span>
        </div>
        <div className="flex items-center space-x-2">
          <div className="w-3 h-3 bg-green-500 rounded-full"></div>
          <span className="text-sm text-gray-600">Digital</span>
        </div>
      </div>
    </div>
    <ResponsiveContainer width="100%" height={300}>
      <LineChart data={evidenceTimelineData}>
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
        <Line 
          type="monotone" 
          dataKey="evidence" 
          stroke="#3B82F6" 
          strokeWidth={3}
          dot={{ fill: '#3B82F6', strokeWidth: 2, r: 4 }}
          name="Physical Evidence"
        />
        <Line 
          type="monotone" 
          dataKey="digital" 
          stroke="#10B981" 
          strokeWidth={3}
          dot={{ fill: '#10B981', strokeWidth: 2, r: 4 }}
          name="Digital Evidence"
        />
      </LineChart>
    </ResponsiveContainer>
  </div>
);

const InvestigationProgressChart = () => (
  <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-200">
    <div className="flex items-center justify-between mb-6">
      <div>
        <h3 className="text-lg font-bold text-gray-900">Case Progress Tracking</h3>
        <p className="text-sm text-gray-500">Active cases completion status</p>
      </div>
      <div className="flex items-center space-x-2">
        <button className="px-3 py-1 text-sm bg-blue-50 text-blue-600 rounded-lg font-medium">
          Active Cases
        </button>
      </div>
    </div>
    <ResponsiveContainer width="100%" height={300}>
      <BarChart data={investigationProgressData}>
        <CartesianGrid strokeDasharray="3 3" stroke="#F3F4F6" />
        <XAxis 
          dataKey="case" 
          stroke="#6B7280"
          fontSize={11}
          angle={-45}
          textAnchor="end"
          height={80}
        />
        <YAxis 
          stroke="#6B7280"
          fontSize={12}
        />
        <Tooltip 
          formatter={(value, name) => {
            if (name === 'progress') return [`${value}%`, 'Completion'];
            if (name === 'timeline') return [`${value} days`, 'Timeline'];
            return [value, name];
          }}
          contentStyle={{ 
            backgroundColor: 'white', 
            border: '1px solid #E5E7EB',
            borderRadius: '8px',
            boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
          }}
        />
        <Legend />
        <Bar 
          dataKey="progress" 
          name="Completion %" 
          fill="#8B5CF6" 
          radius={[4, 4, 0, 0]}
        />
        <Bar 
          dataKey="timeline" 
          name="Days Active" 
          fill="#F59E0B" 
          radius={[4, 4, 0, 0]}
        />
      </BarChart>
    </ResponsiveContainer>
  </div>
);

const MonthlyPerformanceChart = () => (
  <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-200">
    <div className="flex items-center justify-between mb-6">
      <div>
        <h3 className="text-lg font-bold text-gray-900">Monthly Performance</h3>
        <p className="text-sm text-gray-500">Cases handled vs evidence collected</p>
      </div>
      <div className="flex items-center space-x-2 text-sm text-gray-500">
        <TrendingUp className="h-4 w-4 text-green-500" />
        <span>+18% this quarter</span>
      </div>
    </div>
    <ResponsiveContainer width="100%" height={300}>
      <BarChart data={monthlyPerformanceData}>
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
        <Bar 
          dataKey="cases" 
          name="New Cases" 
          fill="#3B82F6" 
          radius={[4, 4, 0, 0]}
        />
        <Bar 
          dataKey="evidence" 
          name="Evidence Items" 
          fill="#10B981" 
          radius={[4, 4, 0, 0]}
        />
        <Bar 
          dataKey="closures" 
          name="Cases Closed" 
          fill="#8B5CF6" 
          radius={[4, 4, 0, 0]}
        />
      </BarChart>
    </ResponsiveContainer>
  </div>
);

const IODashboard = ({ stats, reminders, activities }) => {
  const quickActions = [
    {
      title: "Register New Case",
      description: "Start investigation for a new case",
      icon: Plus,
      link: "/cases/new",
      color: "blue",
      gradient: "from-blue-500 to-blue-600",
    },
    {
      title: "Add Case Entry",
      description: "Update investigation progress",
      icon: FileText,
      link: "/cases",
      color: "green",
      gradient: "from-green-500 to-green-600",
    },
    {
      title: "Manage Evidence",
      description: "Add or update evidence items",
      icon: BarChart3,
      link: "/evidence",
      color: "purple",
      gradient: "from-purple-500 to-purple-600",
    },
    {
      title: "Witness Management",
      description: "Manage witness statements",
      icon: Users,
      link: "/witnesses",
      color: "orange",
      gradient: "from-orange-500 to-orange-600",
    },
    {
      title: "AI Legal Assistant",
      description: "Get IPC section suggestions for cases",
      icon: Bot,
      link: "/chatbot",
      color: "indigo",
      gradient: "from-indigo-500 to-purple-600",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50 p-6 space-y-6">
      {/* Enhanced Header */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-700 rounded-2xl p-8 text-white shadow-lg">
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between">
          <div className="flex-1">
            <div className="flex items-center space-x-4 mb-3">
              <div className="bg-white/20 p-2 rounded-lg backdrop-blur-sm">
                <Shield className="h-8 w-8" />
              </div>
              <div>
                <h1 className="text-3xl font-bold">Investigating Officer Dashboard</h1>
                <p className="text-blue-100 mt-2 text-lg">
                  Comprehensive case management and investigation tracking
                </p>
              </div>
            </div>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20 mt-4 lg:mt-0">
            <p className="font-semibold text-white">Officer ID: IO-7842</p>
            <p className="text-blue-100 text-sm">Active since 2024</p>
            <div className="flex items-center mt-2 space-x-2">
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
              <span className="text-green-300 text-sm">Active</span>
            </div>
          </div>
        </div>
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
                    <p className="text-xs font-medium text-gray-500">Quick Action</p>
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
                <span className="text-sm font-medium text-gray-700">Click to access</span>
                <div className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center group-hover:bg-gray-200 transition-colors">
                  <Plus className="h-4 w-4 text-gray-600" />
                </div>
              </div>
            </div>
          </Link>
        ))}
      </div>

      {/* Stats Overview */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-gray-900">Performance Overview</h2>
          <div className="flex items-center space-x-2 text-sm text-gray-500">
            <Clock className="h-4 w-4" />
            <span>Last 30 days</span>
          </div>
        </div>
        <StatsCards stats={stats} />
      </div>

      {/* Charts and Analytics Section */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        <CaseStatusChart />
        <EvidenceTimelineChart />
      </div>

      <div className="grid grid-cols-1 gap-6">
        <MonthlyPerformanceChart />
      </div>

      <div className="grid grid-cols-1 gap-6">
        <InvestigationProgressChart />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Enhanced Reminders */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="bg-gradient-to-r from-orange-50 to-amber-50 p-6 border-b border-orange-100">
            <div className="flex items-center space-x-3">
              <div className="bg-orange-100 p-2 rounded-lg">
                <Clock className="h-6 w-6 text-orange-600" />
              </div>
              <div>
                <h2 className="text-xl font-bold text-gray-900">Pending Tasks</h2>
                <p className="text-orange-600 text-sm">Urgent actions required</p>
              </div>
            </div>
          </div>
          <div className="p-6">
            <RemindersList 
              reminders={reminders}
              emptyMessage="No pending tasks. Great job!"
            />
          </div>
        </div>

        {/* Enhanced Recent Activities */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="bg-gradient-to-r from-blue-50 to-cyan-50 p-6 border-b border-blue-100">
            <div className="flex items-center space-x-3">
              <div className="bg-blue-100 p-2 rounded-lg">
                <FileText className="h-6 w-6 text-blue-600" />
              </div>
              <div>
                <h2 className="text-xl font-bold text-gray-900">Recent Activities</h2>
                <p className="text-blue-600 text-sm">Your latest case updates</p>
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

      {/* Enhanced Guidelines Section */}
      <div className="bg-gradient-to-r from-yellow-50 to-amber-50 border border-yellow-200 rounded-2xl p-8 shadow-sm">
        <div className="flex items-start space-x-4">
          <div className="bg-yellow-100 p-3 rounded-xl flex-shrink-0">
            <AlertCircle className="h-8 w-8 text-yellow-600" />
          </div>
          <div className="flex-1">
            <h3 className="text-2xl font-bold text-yellow-900 mb-4">Investigation Protocol & Guidelines</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div className="bg-white/50 backdrop-blur-sm p-4 rounded-lg border border-yellow-200">
                  <h4 className="font-semibold text-yellow-800 mb-2">📝 Case Documentation</h4>
                  <ul className="text-yellow-700 text-sm space-y-1">
                    <li>• Update case diary entries daily</li>
                    <li>• Maintain proper chain of custody</li>
                    <li>• Document all investigative steps</li>
                  </ul>
                </div>
                <div className="bg-white/50 backdrop-blur-sm p-4 rounded-lg border border-yellow-200">
                  <h4 className="font-semibold text-yellow-800 mb-2">🔍 Evidence Handling</h4>
                  <ul className="text-yellow-700 text-sm space-y-1">
                    <li>• Collect evidence with proper seals</li>
                    <li>• Photograph evidence in situ</li>
                    <li>• Maintain evidence logbook</li>
                  </ul>
                </div>
              </div>
              <div className="space-y-4">
                <div className="bg-white/50 backdrop-blur-sm p-4 rounded-lg border border-yellow-200">
                  <h4 className="font-semibold text-yellow-800 mb-2">⚖️ Legal Compliance</h4>
                  <ul className="text-yellow-700 text-sm space-y-1">
                    <li>• Submit chargesheets before due dates</li>
                    <li>• Follow proper arrest procedures</li>
                    <li>• Maintain witness confidentiality</li>
                  </ul>
                </div>
                <div className="bg-white/50 backdrop-blur-sm p-4 rounded-lg border border-yellow-200">
                  <h4 className="font-semibold text-yellow-800 mb-2">👥 Coordination</h4>
                  <ul className="text-yellow-700 text-sm space-y-1">
                    <li>• Coordinate with forensic teams</li>
                    <li>• Update stakeholders regularly</li>
                    <li>• Follow inter-department protocols</li>
                  </ul>
                </div>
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
              <span>System: Operational</span>
            </div>
            <div className="flex items-center space-x-2">
              <Clock className="h-4 w-4" />
              <span>Last sync: Today, 14:32</span>
            </div>
          </div>
          <div className="text-right">
            <span className="font-medium">IO Dashboard v2.1</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default IODashboard;