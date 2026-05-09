import React from 'react';
import { Menu, Bell, User, Shield } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';

const Header = ({ onMenuClick }) => {
  const { user, logout } = useAuth();

  const getRoleIcon = (role) => {
    const icons = {
      'IO': <User size={16} className="text-blue-600" />,
      'IIC': <Shield size={16} className="text-green-600" />,
      'SDPO': <Shield size={16} className="text-purple-600" />,
      'SP': <Shield size={16} className="text-orange-600" />,
      'ADMIN': <User size={16} className="text-gray-600" />
    };
    return icons[role] || <User size={16} />;
  };

  const getRoleColor = (role) => {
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
    <header className="bg-white shadow-sm border-b border-gray-200">
      <div className="flex items-center justify-between px-4 py-3">
        <div className="flex items-center">
          <button
            onClick={onMenuClick}
            className="p-2 rounded-md text-gray-600 hover:bg-gray-100 lg:hidden"
          >
            <Menu size={20} />
          </button>
          <div className="ml-4 lg:ml-0">
            <h1 className="text-xl font-semibold text-gray-800">
              Case Diary System
            </h1>
            <div className="flex items-center space-x-2 mt-1">
              <p className="text-sm text-gray-600">
                {user?.policeStation} • {user?.district}
              </p>
              <span className={`text-xs px-2 py-1 rounded-full ${getRoleColor(user?.role)} capitalize`}>
                {user?.role}
              </span>
            </div>
          </div>
        </div>

        <div className="flex items-center space-x-4">
          <button className="p-2 rounded-full hover:bg-gray-100 relative">
            <Bell size={20} className="text-gray-600" />
            <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
          </button>
          
          <div className="flex items-center space-x-3">
            <div className="text-right">
              <p className="text-sm font-medium text-gray-800">{user?.name}</p>
              <p className="text-xs text-gray-600">Badge: {user?.badgeNumber}</p>
            </div>
            <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
              {getRoleIcon(user?.role)}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;