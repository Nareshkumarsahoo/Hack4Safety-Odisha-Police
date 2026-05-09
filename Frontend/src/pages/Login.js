import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { toast } from 'react-toastify';
import { Shield, Lock, Eye, EyeOff, Cpu, Server, CheckCircle } from 'lucide-react';

const Login = () => {
  const [credentials, setCredentials] = useState({
    email: '',
    password: ''
  });
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setCredentials({
      ...credentials,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const result = await login(credentials.email, credentials.password);
    
    if (result.success) {
      toast.success('Authentication successful!');
      navigate('/dashboard');
    } else {
      toast.error(result.message || 'Authentication failed');
    }
    
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 to-blue-900 flex">
      {/* Left Section - Branding & Information */}
      <div className="hidden lg:flex lg:w-1/2 lg:flex-col lg:justify-between lg:p-8 bg-gradient-to-r from-blue-900 to-blue-800 relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, white 1px, transparent 0)`,
            backgroundSize: '50px 50px'
          }}></div>
        </div>
        
        <div className="relative z-10">
          <div className="flex items-center space-x-3 mb-6">
            <div className="bg-white/10 backdrop-blur-sm p-2 rounded-xl border border-white/20">
              <img 
                src="https://upload.wikimedia.org/wikipedia/en/9/91/Odisha_Police_Logo.png" 
                alt="Odisha Police"
                className="w-12 h-12 object-contain"
                onError={(e) => {
                  e.target.style.display = 'none';
                  e.target.nextSibling.style.display = 'block';
                }}
              />
              <Shield className="w-12 h-12 text-white hidden" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-white">Odisha Police</h1>
              <p className="text-blue-200 text-sm">Case Diary Digitization System</p>
            </div>
          </div>

          <div className="mt-8 space-y-6">
            <div className="flex items-start space-x-3">
              <div className="bg-white/20 p-2 rounded-lg mt-1 flex-shrink-0">
                <Cpu className="w-5 h-5 text-white" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-white mb-1">Secure Digital Platform</h3>
                <p className="text-blue-200 text-sm">
                  Advanced case management system with military-grade encryption and real-time monitoring.
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-3">
              <div className="bg-white/20 p-2 rounded-lg mt-1 flex-shrink-0">
                <Server className="w-5 h-5 text-white" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-white mb-1">Centralized Database</h3>
                <p className="text-blue-200 text-sm">
                  Unified platform for all police stations across Odisha with secure cloud infrastructure.
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-3">
              <div className="bg-white/20 p-2 rounded-lg mt-1 flex-shrink-0">
                <Shield className="w-5 h-5 text-white" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-white mb-1">Role-Based Access</h3>
                <p className="text-blue-200 text-sm">
                  Strict hierarchical access control ensuring data security and operational integrity.
                </p>
              </div>
            </div>
          </div>

          {/* Features List */}
          <div className="mt-8 bg-white/5 backdrop-blur-sm rounded-xl p-4 border border-white/10">
            <h4 className="text-white font-semibold mb-3">System Features</h4>
            <div className="space-y-2">
              {[
                'Real-time case tracking',
                'Digital evidence management',
                'Automated reporting',
                'Multi-level approval workflow',
                'Mobile accessibility',
                'Audit trail compliance'
              ].map((feature, index) => (
                <div key={index} className="flex items-center space-x-2">
                  <CheckCircle className="w-4 h-4 text-green-400 flex-shrink-0" />
                  <span className="text-blue-200 text-sm">{feature}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="relative z-10">
          <div className="border-t border-white/20 pt-4">
            <p className="text-blue-300 text-sm">
              🔒 Certified ISO 27001:2013 | Secure Authentication Required
            </p>
            <p className="text-blue-400 text-xs mt-1">
              For authorized personnel only. Unauthorized access is prohibited.
            </p>
          </div>
        </div>
      </div>

      {/* Right Section - Login Form */}
      <div className="flex-1 lg:w-1/2 flex flex-col justify-center py-8 px-4 sm:px-6 lg:px-12">
        <div className="mx-auto w-full max-w-md">
          {/* Mobile Header */}
          <div className="lg:hidden text-center mb-8">
            <div className="flex justify-center items-center space-x-3 mb-4">
              <div className="bg-blue-600 p-3 rounded-xl">
                <img 
                  src="https://upload.wikimedia.org/wikipedia/en/9/91/Odisha_Police_Logo.png" 
                  alt="Odisha Police"
                  className="w-12 h-12 object-contain"
                  onError={(e) => {
                    e.target.style.display = 'none';
                    e.target.nextSibling.style.display = 'block';
                  }}
                />
                <Shield className="w-12 h-12 text-white hidden" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-white">Odisha Police</h2>
                <p className="text-blue-200 text-sm">Case Diary System</p>
              </div>
            </div>
          </div>

          <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl shadow-2xl p-8">
            <div className="text-center mb-8">
              <div className="flex justify-center mb-4">
                <div className="bg-gradient-to-r from-blue-500 to-blue-600 p-3 rounded-xl">
                  <Lock className="w-7 h-7 text-white" />
                </div>
              </div>
              <h2 className="text-2xl font-bold text-white">Secure Authentication</h2>
              <p className="text-blue-200 mt-2 text-sm">Enter your police credentials to continue</p>
            </div>

            <form className="space-y-5" onSubmit={handleSubmit}>
              <div>
                {/* <label htmlFor="badgeNumber" className="block text-sm font-medium text-white mb-2">
                  Badge Number
                </label>
                <div className="relative">
                  <input
                    id="badgeNumber"
                    name="badgeNumber"
                    type="text"
                    required
                    value={credentials.badgeNumber}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-xl placeholder-blue-300 text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm backdrop-blur-sm"
                    placeholder="Enter your badge number"
                  />
                </div> */}
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium text-white mb-2">
                  Official Email
                </label>
                <div className="relative">
                  <input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    value={credentials.email}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-xl placeholder-blue-300 text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm backdrop-blur-sm"
                    placeholder="official@odishapolice.gov.in"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="password" className="block text-sm font-medium text-white mb-2">
                  Password
                </label>
                <div className="relative">
                  <input
                    id="password"
                    name="password"
                    type={showPassword ? "text" : "password"}
                    autoComplete="current-password"
                    required
                    value={credentials.password}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-xl placeholder-blue-300 text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm backdrop-blur-sm pr-12"
                    placeholder="Enter your password"
                  />
                  <button
                    type="button"
                    className="absolute inset-y-0 right-0 pr-3 flex items-center"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? (
                      <EyeOff className="h-4 w-4 text-blue-300 hover:text-white transition-colors" />
                    ) : (
                      <Eye className="h-4 w-4 text-blue-300 hover:text-white transition-colors" />
                    )}
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <input
                    id="remember-me"
                    name="remember-me"
                    type="checkbox"
                    className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-white/20 rounded bg-white/5"
                  />
                  <label htmlFor="remember-me" className="ml-2 block text-sm text-blue-200">
                    Remember this device
                  </label>
                </div>

                <div className="text-sm">
                  <a href="#" className="font-medium text-blue-300 hover:text-white transition-colors">
                    Forgot password?
                  </a>
                </div>
              </div>

              <div>
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full flex justify-center items-center py-3 px-4 border border-transparent rounded-xl shadow-sm text-sm font-medium text-white bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 transform hover:scale-[1.02]"
                >
                  {loading ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
                      Authenticating...
                    </>
                  ) : (
                    <>
                      <Lock className="w-4 h-4 mr-2" />
                      Access Secure System
                    </>
                  )}
                </button>
              </div>
            </form>

            {/* Security Notice */}
            <div className="mt-6 pt-5 border-t border-white/20">
              <div className="text-center">
                <p className="text-xs text-blue-300">
                  <Shield className="w-3 h-3 inline mr-1" />
                  This system is monitored for security purposes. By accessing this system, you consent to monitoring.
                </p>
              </div>
            </div>
          </div>

          {/* Mobile Footer */}
          <div className="lg:hidden mt-6 text-center">
            <p className="text-blue-300 text-sm">
              🔒 Secure Authentication Required
            </p>
            <p className="text-blue-400 text-xs mt-1">
              For authorized Odisha Police personnel only.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;