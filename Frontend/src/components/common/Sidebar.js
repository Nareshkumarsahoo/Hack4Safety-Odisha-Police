import React from 'react';
import { NavLink } from 'react-router-dom';
import {
  X,
  LayoutDashboard,
  FileText,
  Shield,
  BarChart3,
  User,
  Settings,
  Users,
  Database,
  Server,
  Cpu,
  Siren,
  Video 
} from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { USER_ROLES } from '../../utils/constants';

const Sidebar = ({ open, setOpen }) => {
  const { user, logout } = useAuth();

  // Base navigation for all users
  const baseNavigation = [
    { name: 'Dashboard', href: '/', icon: LayoutDashboard, roles: ['IO', 'IIC', 'SDPO', 'SP', 'ADMIN'] },
    { name: 'Cases', href: '/cases', icon: FileText, roles: ['IO', 'IIC', 'SDPO', 'SP'] },
    { name: 'Evidence', href: '/evidence', icon: Shield, roles: ['IO', 'IIC', 'SDPO'] },
    { name: 'Reports', href: '/reports', icon: BarChart3, roles: ['IIC', 'SDPO', 'SP'] },
    { name: 'Analyzer', href: 'http://127.0.0.1:5000/', icon: Cpu, roles: ['IIC', 'IO', 'SP'] },
    { name: 'Emergency SOS', href: 'http://localhost:3001/admin', icon: Siren, roles: ['IIC', 'IO'] },
    { name: 'Private Meeting', href: 'http://localhost:3003/', icon: Video , roles: ['SP'] },

  ];

  // Admin-only navigation
  const adminNavigation = [
    { name: 'User Management', href: '/admin/users', icon: Users, roles: ['ADMIN'] },
    { name: 'System Settings', href: '/admin/settings', icon: Settings, roles: ['ADMIN'] },
    { name: 'Database', href: '/admin/database', icon: Database, roles: ['ADMIN'] },
    { name: 'System Health', href: '/admin/health', icon: Server, roles: ['ADMIN'] },
  ];

  // Combine navigation based on user role
  const navigation = [...baseNavigation, ...adminNavigation].filter(item =>
    item.roles.includes(user?.role)
  );

  const NavItem = ({ item }) => {
    const Icon = item.icon;
    return (
      <NavLink
        to={item.href}
        className={({ isActive }) =>
          `flex items-center px-4 py-3 text-sm font-medium rounded-lg transition-colors ${isActive
            ? 'bg-blue-100 text-blue-700 border-r-2 border-blue-600'
            : 'text-gray-700 hover:bg-gray-100'
          }`
        }
        onClick={() => setOpen(false)}
      >
        <Icon size={20} className="mr-3" />
        {item.name}
      </NavLink>
    );
  };

  const getRoleBadgeColor = (role) => {
    const colors = {
      'IO': 'bg-blue-100 text-blue-800',
      'IIC': 'bg-green-100 text-green-800',
      'SDPO': 'bg-purple-100 text-purple-800',
      'SP': 'bg-orange-100 text-orange-800',
      'ADMIN': 'bg-gray-100 text-gray-800'
    };
    return colors[role] || 'bg-gray-100 text-gray-800';
  };

  return (
    <>
      {/* Mobile overlay */}
      {open && (
        <div
          className="fixed inset-0 z-40 bg-gray-600 bg-opacity-75 lg:hidden"
          onClick={() => setOpen(false)}
        />
      )}

      <div
        className={`fixed inset-y-0 left-0 z-50 w-64 bg-white shadow-lg transform transition-transform duration-300 ease-in-out lg:translate-x-0 lg:static lg:inset-0 ${open ? 'translate-x-0' : '-translate-x-full'
          }`}
      >
        <div className="flex items-center justify-between p-4 border-b border-gray-200">
          <div>
            <h2 className="text-lg font-semibold text-gray-800">Odisha Police</h2>
            <p className="text-sm text-gray-600">Case Diary System</p>
          </div>
          <button
            onClick={() => setOpen(false)}
            className="p-1 rounded-md text-gray-600 hover:bg-gray-100 lg:hidden"
          >
            <X size={20} />
          </button>
        </div>

        <nav className="flex-1 px-4 py-6 space-y-2">
          {navigation.map((item) => (
            <NavItem key={item.name} item={item} />
          ))}
        </nav>

        <div className="p-4 border-t border-gray-200">
          <div className="flex items-center space-x-3 mb-4">
            <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
              <User size={20} className="text-blue-600" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-gray-800 truncate">
                {user?.name}
              </p>
              <p className={`text-xs px-2 py-1 rounded-full ${getRoleBadgeColor(user?.role)} capitalize mt-1 inline-block`}>
                {user?.role}
              </p>
              <p className="text-xs text-gray-600 truncate mt-1">
                {user?.policeStation} • {user?.badgeNumber}
              </p>
            </div>
          </div>
          <button
            onClick={logout}
            className="w-full px-4 py-2 text-sm font-medium text-red-600 border border-red-200 rounded-lg hover:bg-red-50 transition-colors"
          >
            Logout
          </button>
        </div>
      </div>
    </>
  );
};

export default Sidebar;