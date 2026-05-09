import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Play, Shield, Lock, Cpu, Network, Eye, Zap, Database, Users, Sparkles, Activity, Radio, Binary } from 'lucide-react';
import { useState, useEffect } from 'react';

const cyberStats = [
  {
    icon: Shield,
    value: "12.8K",
    label: "Threats Blocked",
    color: "from-emerald-500 to-green-500",
    description: "Real-time cyber threat prevention",
    trend: "+15%"
  },
  {
    icon: Lock,
    value: "99.9%",
    label: "Encryption Rate",
    color: "from-blue-500 to-cyan-500",
    description: "Military-grade data protection",
    trend: "+2.3%"
  },
  {
    icon: Cpu,
    value: "2.3M",
    label: "AI Analysis",
    color: "from-purple-500 to-pink-500",
    description: "Machine learning predictions",
    trend: "+45%"
  },
  {
    icon: Network,
    value: "45",
    label: "Secured Networks",
    color: "from-amber-500 to-orange-500",
    description: "Protected infrastructure",
    trend: "+8%"
  }
];

const securityFeatures = [
  {
    title: "Zero-Trust Architecture",
    description: "Multi-layered authentication with biometric verification and hardware security keys",
    icon: Shield,
    color: "text-emerald-400",
    gradient: "from-emerald-500 to-green-500"
  },
  {
    title: "Quantum Encryption",
    description: "Post-quantum cryptographic protocols protecting sensitive data and communications",
    icon: Lock,
    color: "text-blue-400",
    gradient: "from-blue-500 to-cyan-500"
  },
  {
    title: "AI Threat Intelligence",
    description: "Real-time cyber threat detection using advanced machine learning algorithms",
    icon: Cpu,
    color: "text-purple-400",
    gradient: "from-purple-500 to-pink-500"
  }
];

export default function Hero() {
  const [currentFeature, setCurrentFeature] = useState(0);
  const [progressPulse, setProgressPulse] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentFeature((prev) => (prev + 1) % securityFeatures.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const pulseInterval = setInterval(() => {
      setProgressPulse(true);
      setTimeout(() => setProgressPulse(false), 500);
    }, 1000);
    return () => clearInterval(pulseInterval);
  }, []);

  return (
    <section id="home" className="min-h-screen bg-gradient-to-br from-gray-900 via-blue-950 to-gray-900 relative overflow-hidden pt-24">
      {/* Advanced Animated Cyber Background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-emerald-900/10 via-transparent to-blue-900/10" />
        <div className="absolute inset-0 bg-[linear-gradient(45deg,_transparent_25%,_rgba(16,185,129,0.05)_50%,_transparent_75%)] bg-[length:50px_50px] animate-pulse" />
        
        {/* Binary Code Rain Effect */}
        <div className="absolute inset-0 overflow-hidden opacity-10">
          {[...Array(20)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute text-emerald-400 font-mono text-xs"
              style={{
                left: `${Math.random() * 100}%`,
                top: '-20px',
              }}
              animate={{
                y: ['0vh', '100vh'],
                opacity: [0, 1, 0],
              }}
              transition={{
                duration: 10 + Math.random() * 10,
                repeat: Infinity,
                delay: Math.random() * 5,
              }}
            >
              {Math.random().toString(2).substring(2, 10)}
            </motion.div>
          ))}
        </div>
      </div>

      {/* Floating Cyber Elements */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(12)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -40, 0],
              rotate: [0, 180, 360],
              scale: [1, 1.2, 1],
            }}
            transition={{
              duration: 8 + Math.random() * 8,
              repeat: Infinity,
              delay: Math.random() * 5,
            }}
          >
            <div className={`w-6 h-6 bg-gradient-to-br ${
              i % 3 === 0 ? 'from-emerald-500/20 to-green-500/20' :
              i % 3 === 1 ? 'from-blue-500/20 to-cyan-500/20' :
              'from-purple-500/20 to-pink-500/20'
            } rounded-full border border-current ${
              i % 3 === 0 ? 'border-emerald-400/30' :
              i % 3 === 1 ? 'border-blue-400/30' :
              'border-purple-400/30'
            }`} />
          </motion.div>
        ))}
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            {/* Advanced Security Badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.5 }}
              className="inline-flex items-center gap-3 px-4 py-3 bg-gradient-to-r from-emerald-500/10 to-blue-500/10 rounded-2xl mb-6 border border-emerald-500/20 relative overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-emerald-500/5 to-blue-500/5 animate-pulse" />
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                className="relative z-10"
              >
                <Shield className="w-5 h-5 text-emerald-400" />
              </motion.div>
              <span className="text-emerald-400 text-sm font-bold tracking-wider relative z-10">
                CYBER SHIELD ACTIVE
              </span>
              <motion.div
                animate={{ opacity: [0, 1, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="w-2 h-2 bg-emerald-400 rounded-full"
              />
            </motion.div>

            <h1 className="text-5xl md:text-6xl font-bold text-white mb-6 leading-tight bg-gradient-to-r from-white via-emerald-200 to-cyan-200 bg-clip-text text-transparent">
              Advanced Cyber{' '}
              <span className="bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
                Defense
              </span>{' '}
              for Modern Policing
            </h1>
            
            {/* Advanced Features Carousel */}
            <div className="mb-8 h-24 overflow-hidden relative">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentFeature}
                  initial={{ opacity: 0, x: 50 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -50 }}
                  transition={{ duration: 0.7 }}
                  className="absolute inset-0"
                >
                  <div className="flex items-start gap-4 p-4 bg-gradient-to-r from-gray-800/40 to-gray-900/40 rounded-2xl border border-gray-700/50 backdrop-blur-xl shadow-2xl relative overflow-hidden">
                    {/* Animated Background */}
                    <div className={`absolute inset-0 bg-gradient-to-r ${securityFeatures[currentFeature].gradient} opacity-5`} />
                    
                    <div className={`p-3 rounded-xl bg-gradient-to-br ${securityFeatures[currentFeature].gradient} shadow-lg relative z-10`}>
                      {(() => {
                        const Icon = securityFeatures[currentFeature].icon;
                        return <Icon size={24} className="text-white" />;
                      })()}
                    </div>
                    <div className="flex-1 relative z-10">
                      <h3 className="text-white font-bold text-lg mb-2 flex items-center gap-2">
                        {securityFeatures[currentFeature].title}
                        <motion.span
                          animate={{ scale: [1, 1.2, 1] }}
                          transition={{ duration: 2, repeat: Infinity }}
                          className="text-emerald-400"
                        >
                          ●
                        </motion.span>
                      </h3>
                      <p className="text-gray-300 text-sm leading-relaxed">
                        {securityFeatures[currentFeature].description}
                      </p>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
{/* Simple & Clean Progress Bar */}
<div className="absolute bottom-0 left-0 right-0 mt-6">
  <div className="relative h-1.5 bg-gray-700/50 rounded-full overflow-hidden">
    {/* Main Progress Fill */}
    <motion.div
      key={currentFeature}
      initial={{ width: 0 }}
      animate={{ width: "100%" }}
      transition={{ duration: 4, ease: "linear" }}
      className="h-full bg-gradient-to-r from-emerald-500 to-cyan-500 rounded-full"
    />
    
    {/* Subtle Shine Effect */}
    <motion.div
      animate={{ x: ['-100%', '200%'] }}
      transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
      className="absolute top-0 w-20 h-full bg-gradient-to-r from-transparent via-white/30 to-transparent skew-x-12"
    />
  </div>

  {/* Simple Navigation Dots */}
  <div className="flex justify-center gap-2 mt-3">
    {securityFeatures.map((_, index) => (
      <button
        key={index}
        onClick={() => setCurrentFeature(index)}
        className={`w-2 h-2 rounded-full transition-all duration-300 ${
          index === currentFeature 
            ? 'bg-emerald-400 scale-125' 
            : 'bg-gray-500 hover:bg-gray-400'
        }`}
      />
    ))}
  </div>
</div>


            </div>

            <p className="text-xl text-gray-300 mb-8 leading-relaxed">
              Next-generation cybersecurity platform integrating AI threat detection, blockchain evidence protection, and quantum-safe encryption for law enforcement in the digital age.
            </p>

            <div className="flex flex-wrap gap-4">
              <motion.button
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 bg-gradient-to-r from-emerald-500 to-cyan-500 text-white rounded-2xl font-bold flex items-center gap-3 shadow-2xl hover:shadow-emerald-500/25 hover:from-emerald-600 hover:to-cyan-600 transition-all duration-300 relative overflow-hidden group"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <Shield className="w-5 h-5 relative z-10" />
                <span className="relative z-10">Access Security Dashboard</span>
                <ArrowRight size={20} className="relative z-10" />
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                  className="absolute -right-4 -top-4 w-8 h-8 bg-white/10 rounded-full"
                />
              </motion.button>
              
              <motion.button
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 bg-transparent text-white rounded-2xl font-bold flex items-center gap-3 border-2 border-gray-600 hover:bg-white hover:text-gray-900 transition-all duration-300 relative overflow-hidden group"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-gray-600/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <Play size={20} className="relative z-10" />
                <span className="relative z-10">Threat Briefing</span>
                <motion.div
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="w-2 h-2 bg-emerald-400 rounded-full ml-2"
                />
              </motion.button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            {/* Advanced Security Dashboard */}
            <div className="bg-gradient-to-br from-gray-800/40 to-gray-900/60 backdrop-blur-xl rounded-3xl p-6 shadow-2xl border border-gray-700/50 relative overflow-hidden">
              {/* Dashboard Background Effects */}
              <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/5 via-transparent to-blue-500/5" />
              <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-emerald-400/50 to-transparent" />
              
              <div className="flex gap-2 mb-4 relative z-10">
                <div className="w-3 h-3 rounded-full bg-red-500 shadow-lg shadow-red-500/25" />
                <div className="w-3 h-3 rounded-full bg-amber-500 shadow-lg shadow-amber-500/25" />
                <div className="w-3 h-3 rounded-full bg-emerald-500 shadow-lg shadow-emerald-500/25" />
              </div>

              <div className="bg-gradient-to-br from-gray-900/80 to-gray-800/80 rounded-2xl p-6 space-y-6 border border-gray-700/50 backdrop-blur-lg relative">
                {/* Animated Grid Pattern */}
                <div className="absolute inset-0 bg-[linear-gradient(rgba(16,185,129,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(16,185,129,0.03)_1px,transparent_1px)] bg-[size:20px_20px] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_50%,black,transparent)]" />
                
                {/* Stats Grid */}
                <div className="grid grid-cols-2 gap-4 relative z-10">
                  {cyberStats.map((stat, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, scale: 0.8, y: 20 }}
                      animate={{ opacity: 1, scale: 1, y: 0 }}
                      transition={{ delay: 0.5 + index * 0.1 }}
                      whileHover={{ scale: 1.05, y: -2 }}
                      className="bg-gradient-to-br from-gray-800/50 to-gray-700/30 p-4 rounded-xl border border-gray-600/30 hover:border-emerald-500/50 transition-all duration-300 relative overflow-hidden group"
                    >
                      {/* Hover Effect */}
                      <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/5 to-blue-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                      
                      <div className="flex items-center gap-3 mb-2 relative z-10">
                        <div className={`w-12 h-12 bg-gradient-to-br ${stat.color} rounded-xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                          <stat.icon className="text-white" size={24} />
                        </div>
                        <div>
                          <div className="text-2xl font-bold text-white">{stat.value}</div>
                          <div className="text-sm text-emerald-400 font-medium">{stat.label}</div>
                        </div>
                        <motion.span
                          initial={{ opacity: 0, scale: 0 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ delay: 1 + index * 0.2 }}
                          className="text-xs bg-emerald-500/20 text-emerald-400 px-2 py-1 rounded-full ml-auto"
                        >
                          {stat.trend}
                        </motion.span>
                      </div>
                      <div className="text-xs text-gray-400 relative z-10">{stat.description}</div>
                    </motion.div>
                  ))}
                </div>

                {/* Threat Activity Chart */}
                <div className="bg-gradient-to-r from-emerald-900/30 to-blue-900/30 rounded-xl p-4 h-32 flex items-end gap-1 border border-emerald-500/20 relative overflow-hidden">
                  {/* Chart Background */}
                  <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/5 to-blue-500/5" />
                  
                  {[65, 80, 45, 90, 75, 85, 60, 95, 70, 55].map((height, i) => (
                    <motion.div
                      key={i}
                      initial={{ height: 0 }}
                      animate={{ height: `${height}%` }}
                      transition={{ duration: 1, delay: i * 0.1 }}
                      className="flex-1 bg-gradient-to-t from-emerald-500 to-cyan-400 rounded-t-lg relative group hover:from-emerald-400 hover:to-cyan-300 transition-all duration-300"
                    >
                      <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-gray-800 text-white text-xs px-2 py-1 rounded-lg border border-gray-600 opacity-0 group-hover:opacity-100 transition-all duration-200 whitespace-nowrap shadow-lg">
                        {height}% Secure
                        <div className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-2 h-2 bg-gray-800 rotate-45" />
                      </div>
                      
                      {/* Data Point Glow */}
                      <motion.div
                        animate={{ opacity: [0.3, 0.7, 0.3] }}
                        transition={{ duration: 2, delay: i * 0.2, repeat: Infinity }}
                        className="absolute inset-0 bg-emerald-400/20 rounded-t-lg"
                      />
                    </motion.div>
                  ))}
                </div>

                {/* Live Activity */}
                <div className="flex items-center justify-between text-sm relative z-10">
                  <div className="flex items-center gap-3">
                    <motion.div
                      animate={{ scale: [1, 1.2, 1] }}
                      transition={{ duration: 1.5, repeat: Infinity }}
                      className="flex items-center gap-2 text-emerald-400"
                    >
                      <div className="w-2 h-2 bg-emerald-400 rounded-full" />
                      <span className="font-semibold">Live Threat Monitoring</span>
                    </motion.div>
                    <motion.div
                      animate={{ opacity: [1, 0.3, 1] }}
                      transition={{ duration: 1, repeat: Infinity }}
                      className="text-emerald-400"
                    >
                      <Activity className="w-4 h-4" />
                    </motion.div>
                  </div>
                  <div className="flex items-center gap-2 text-gray-400">
                    <Users className="w-4 h-4" />
                    <span>247 Officers Online</span>
                    <motion.div
                      animate={{ scale: [1, 1.1, 1] }}
                      transition={{ duration: 2, repeat: Infinity }}
                      className="w-1 h-1 bg-emerald-400 rounded-full"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Advanced Floating Security Elements */}
            <motion.div
              animate={{ 
                y: [0, -15, 0],
                rotate: [0, 5, -5, 0]
              }}
              transition={{ duration: 4, repeat: Infinity }}
              className="absolute -top-6 -right-6 w-12 h-12 bg-gradient-to-br from-red-500 to-pink-500 rounded-2xl flex items-center justify-center shadow-2xl shadow-red-500/25 border border-red-400/30"
            >
              <Eye className="w-6 h-6 text-white" />
            </motion.div>
            
            <motion.div
              animate={{ 
                y: [0, 10, 0],
                rotate: [0, -5, 5, 0]
              }}
              transition={{ duration: 3, repeat: Infinity, delay: 1 }}
              className="absolute -bottom-6 -left-6 w-12 h-12 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-2xl flex items-center justify-center shadow-2xl shadow-blue-500/25 border border-blue-400/30"
            >
              <Database className="w-6 h-6 text-white" />
            </motion.div>

            {/* Additional Floating Element */}
            <motion.div
              animate={{ 
                y: [0, -8, 0],
                x: [0, 5, 0]
              }}
              transition={{ duration: 5, repeat: Infinity, delay: 2 }}
              className="absolute top-1/2 -right-8 w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl flex items-center justify-center shadow-2xl shadow-purple-500/25 border border-purple-400/30"
            >
              <Binary className="w-5 h-5 text-white" />
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Advanced Bottom Gradient */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-emerald-500/15 via-blue-500/10 to-transparent" />

      {/* Advanced Scanning Lines */}
      <motion.div
        animate={{ y: ["0%", "100%", "0%"] }}
        transition={{ duration: 4, repeat: Infinity, repeatType: "reverse" }}
        className="absolute inset-0 bg-gradient-to-b from-transparent via-emerald-400/10 to-transparent pointer-events-none"
      />
      
      <motion.div
        animate={{ y: ["100%", "0%", "100%"] }}
        transition={{ duration: 3, repeat: Infinity, repeatType: "reverse", delay: 2 }}
        className="absolute inset-0 bg-gradient-to-b from-transparent via-blue-400/5 to-transparent pointer-events-none"
      />
    </section>
  );
}