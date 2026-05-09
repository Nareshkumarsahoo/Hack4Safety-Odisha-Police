import { motion } from 'framer-motion';
import { Shield, Fingerprint, Cpu, Lock, Network, Database, Camera, Server, Users, FileSearch, MapPin, Zap, Activity, Eye, CheckCircle } from 'lucide-react';
import { useState } from 'react';

const odishaPoliceFeatures = [
  {
    icon: Shield,
    title: 'ODISHA POLICE CYBER SHIELD',
    description: 'Integrated cyber defense system protecting 30 police districts across Odisha. Real-time threat monitoring with automated incident response for critical infrastructure.',
    stats: '2,847+ Threats Neutralized',
    color: 'from-blue-600 to-cyan-600',
    implementation: 'Active in all 30 districts',
    badge: 'LIVE',
    progress: 100,
    features: ['Real-time monitoring', 'Automated response', 'District-wide coverage'],
    lastUpdated: '2 hours ago'
  },
  {
    icon: Fingerprint,
    title: 'BIOMETRIC ACCESS CONTROL',
    description: 'Multi-factor authentication for police personnel with Aadhaar integration. Secure access to sensitive case files and investigation data across all police stations.',
    stats: '12,500+ Officers Registered',
    color: 'from-emerald-600 to-green-600',
    implementation: 'State-wide deployment',
    badge: 'ACTIVE',
    progress: 100,
    features: ['Aadhaar integration', 'Multi-factor auth', 'Secure access logs'],
    lastUpdated: '1 day ago'
  },
  {
    icon: Cpu,
    title: 'AI CRIME PATTERN ANALYSIS',
    description: 'Machine learning algorithms analyzing crime data from 114 police stations. Predictive policing with 94% accuracy in identifying high-risk zones across Odisha.',
    stats: '45% Crime Reduction in Hotspots',
    color: 'from-purple-600 to-pink-600',
    implementation: '114 Police Stations',
    badge: 'AI ACTIVE',
    progress: 95,
    features: ['Predictive analytics', 'Risk zone mapping', 'Real-time alerts'],
    lastUpdated: '5 minutes ago'
  },
  {
    icon: Lock,
    title: 'DIGITAL EVIDENCE VAULT',
    description: 'Blockchain-secured evidence storage with cryptographic chain of custody. Tamper-proof digital evidence admissible in Odisha courts with timestamp verification.',
    stats: '15,230+ Evidence Files Secured',
    color: 'from-amber-600 to-orange-600',
    implementation: 'Court-integrated',
    badge: 'SECURE',
    progress: 100,
    features: ['Blockchain security', 'Court integration', 'Chain of custody'],
    lastUpdated: '30 minutes ago'
  },
  {
    icon: Network,
    title: 'POLICE NETWORK SECURITY',
    description: 'End-to-end encrypted communication between SP offices and police stations. Secure video conferencing for IIC meetings and investigation coordination.',
    stats: '100% Encrypted Communications',
    color: 'from-red-600 to-rose-600',
    implementation: 'State-wide network',
    badge: 'ENCRYPTED',
    progress: 100,
    features: ['End-to-end encryption', 'Secure video calls', 'Real-time messaging'],
    lastUpdated: 'Active now'
  },
  {
    icon: Database,
    title: 'CRIME DATA WAREHOUSE',
    description: 'Centralized database integrating FIRs, investigation reports, and criminal records from all districts. Advanced analytics for crime trend analysis.',
    stats: '2.3M+ Records Processed',
    color: 'from-teal-600 to-cyan-600',
    implementation: 'Centralized system',
    badge: 'ANALYTICS',
    progress: 100,
    features: ['Centralized database', 'Advanced analytics', 'Real-time processing'],
    lastUpdated: '3 hours ago'
  },
  {
    icon: Camera,
    title: 'SMART SURVEILLANCE INTEGRATION',
    description: 'Integration with 5,000+ CCTV cameras across Bhubaneswar, Cuttack, and Puri. AI-powered facial recognition and vehicle tracking in real-time.',
    stats: '5,000+ Cameras Connected',
    color: 'from-indigo-600 to-purple-600',
    implementation: 'Major cities covered',
    badge: 'MONITORING',
    progress: 85,
    features: ['Facial recognition', 'Vehicle tracking', 'Real-time alerts'],
    lastUpdated: 'Live feed'
  },
  {
    icon: Server,
    title: 'CLOUD INFRASTRUCTURE',
    description: 'Secure cloud hosting at Odisha State Data Center with disaster recovery. 99.9% uptime for critical police applications and services.',
    stats: '99.9% System Uptime',
    color: 'from-gray-600 to-blue-600',
    implementation: 'State Data Center',
    badge: 'STABLE',
    progress: 100,
    features: ['Disaster recovery', '99.9% uptime', 'Secure hosting'],
    lastUpdated: '6 months stable'
  },
  {
    icon: Users,
    title: 'ROLE-BASED ACCESS SYSTEM',
    description: 'Hierarchical access control from Constable to DGP level. Custom permissions for case access, evidence handling, and administrative functions.',
    stats: '8 Access Levels Configured',
    color: 'from-green-600 to-emerald-600',
    implementation: 'All ranks integrated',
    badge: 'HIERARCHY',
    progress: 100,
    features: ['Role-based access', 'Custom permissions', 'Audit trails'],
    lastUpdated: '1 week ago'
  }
];

export default function Features() {
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);

  return (
    <section id="features" className="py-20 bg-gradient-to-br from-slate-50 via-blue-50 to-slate-100 relative overflow-hidden">
      {/* Advanced Background Elements */}
      <div className="absolute inset-0">
        {/* Gradient Orbs */}
        <div className="absolute top-0 left-0 w-96 h-96 bg-blue-200 rounded-full blur-3xl opacity-20 -translate-x-1/2 -translate-y-1/2" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-cyan-200 rounded-full blur-3xl opacity-20 translate-x-1/2 translate-y-1/2" />
        
        {/* Grid Pattern */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(59,130,246,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(59,130,246,0.03)_1px,transparent_1px)] bg-[size:60px_60px]" />
        
        {/* Animated Dots */}
        <div className="absolute inset-0 opacity-10">
          {[...Array(20)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-2 h-2 bg-blue-500 rounded-full"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
              animate={{
                y: [0, -20, 0],
                opacity: [0.3, 0.7, 0.3],
              }}
              transition={{
                duration: 3 + Math.random() * 2,
                repeat: Infinity,
                delay: Math.random() * 2,
              }}
            />
          ))}
        </div>
      </div>

      <div className="max-w-8xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Enhanced Header Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          className="text-center mb-20"
        >
          {/* Enhanced Odisha Police Badge */}
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            transition={{ type: "spring", duration: 0.8 }}
            className="inline-flex items-center gap-4 px-8 py-4 bg-white/80 backdrop-blur-sm rounded-3xl shadow-2xl border border-blue-100/50 mb-8"
          >
            <div className="w-16 h-16 bg-gradient-to-br from-blue-600 to-cyan-600 rounded-2xl flex items-center justify-center shadow-lg">
              <Shield className="w-8 h-8 text-white" />
            </div>
            <div className="text-left">
              <div className="text-2xl font-bold text-blue-900 tracking-wide">ODISHA POLICE</div>
              <div className="text-sm text-blue-600 font-medium">Advanced Cyber Security Systems</div>
            </div>
            <motion.div
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="w-3 h-3 bg-green-500 rounded-full"
            />
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-6xl font-bold text-slate-900 mb-6"
          >
            Operational <span className="bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">Security Systems</span>
          </motion.h2>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-xl text-slate-600 max-w-4xl mx-auto leading-relaxed mb-8"
          >
            Deployed and actively protecting law enforcement operations across Odisha. 
            Real-time security systems integrated with daily police workflows and investigations.
          </motion.p>

          {/* Enhanced Stats Bar */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto"
          >
            {[
              { value: '30', label: 'Districts Secured', icon: MapPin },
              { value: '114', label: 'Police Stations', icon: Users },
              { value: '12.5K+', label: 'Officers Protected', icon: Shield },
              { value: '24/7', label: 'Active Monitoring', icon: Activity }
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.4 + index * 0.1 }}
                whileHover={{ y: -5, scale: 1.05 }}
                className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-blue-100/50 hover:shadow-xl transition-all duration-300"
              >
                <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-xl flex items-center justify-center mb-3 mx-auto">
                  <stat.icon className="w-6 h-6 text-white" />
                </div>
                <div className="text-2xl font-bold text-slate-900 mb-1">{stat.value}</div>
                <div className="text-sm text-slate-600 font-medium">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>

        {/* Enhanced Features Grid */}
        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-8">
          {odishaPoliceFeatures.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50, scale: 0.9 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ 
                delay: index * 0.1, 
                duration: 0.6,
                type: "spring",
                stiffness: 100
              }}
              whileHover={{ 
                y: -8,
                transition: { duration: 0.3 }
              }}
              onHoverStart={() => setHoveredCard(index)}
              onHoverEnd={() => setHoveredCard(null)}
              className="group relative"
            >
              <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 shadow-xl border border-slate-200/60 hover:border-blue-200/80 hover:shadow-2xl transition-all duration-500 h-full relative overflow-hidden">
                {/* Animated Background */}
                <motion.div
                  className={`absolute inset-0 bg-gradient-to-br ${feature.color} opacity-0 group-hover:opacity-5 transition-opacity duration-500`}
                />
                
                {/* Status Indicator */}
                <div className="absolute top-6 right-6">
                  <motion.span
                    whileHover={{ scale: 1.1 }}
                    className={`px-4 py-2 rounded-full text-sm font-bold backdrop-blur-sm border ${
                      feature.badge === 'LIVE' ? 'bg-green-500/20 text-green-700 border-green-300/50' :
                      feature.badge === 'ACTIVE' ? 'bg-blue-500/20 text-blue-700 border-blue-300/50' :
                      feature.badge === 'AI ACTIVE' ? 'bg-purple-500/20 text-purple-700 border-purple-300/50' :
                      feature.badge === 'SECURE' ? 'bg-amber-500/20 text-amber-700 border-amber-300/50' :
                      'bg-slate-500/20 text-slate-700 border-slate-300/50'
                    }`}
                  >
                    {feature.badge}
                  </motion.span>
                </div>

                {/* Feature Icon */}
                <motion.div
                  whileHover={{ rotate: 360, scale: 1.1 }}
                  transition={{ duration: 0.6 }}
                  className={`w-20 h-20 bg-gradient-to-br ${feature.color} rounded-2xl flex items-center justify-center mb-6 shadow-lg group-hover:shadow-xl`}
                >
                  <feature.icon className="w-9 h-9 text-white" />
                </motion.div>

                {/* Feature Content */}
                <h3 className="text-2xl font-bold text-slate-900 mb-4 leading-tight">
                  {feature.title}
                </h3>
                
                <p className="text-slate-600 leading-relaxed mb-6 text-base">
                  {feature.description}
                </p>

                {/* Feature List */}
                <div className="space-y-3 mb-6">
                  {feature.features.map((item, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 + i * 0.1 }}
                      className="flex items-center gap-3 text-sm text-slate-700"
                    >
                      <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0" />
                      <span>{item}</span>
                    </motion.div>
                  ))}
                </div>

                {/* Implementation Status */}
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <MapPin className="w-5 h-5 text-blue-600" />
                    <span className="text-sm font-semibold text-blue-700">{feature.implementation}</span>
                  </div>
                  <div className="text-xs text-slate-500 font-medium">
                    Updated: {feature.lastUpdated}
                  </div>
                </div>

                {/* Stats */}
                <div className="bg-slate-50/80 rounded-xl p-4 border border-slate-200/60 mb-4">
                  <div className="text-lg font-bold text-slate-900">{feature.stats}</div>
                </div>

                {/* Progress Indicator */}
                <div className="space-y-2">
                  <div className="flex justify-between text-sm text-slate-600">
                    <span>System Status</span>
                    <span className="font-semibold">{feature.progress}%</span>
                  </div>
                  <div className="w-full bg-slate-200 rounded-full h-2.5">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${feature.progress}%` }}
                      transition={{ delay: index * 0.1 + 0.5, duration: 1, ease: "easeOut" }}
                      className={`h-2.5 rounded-full bg-gradient-to-r ${feature.color} relative overflow-hidden`}
                    >
                      <motion.div
                        animate={{ x: ['0%', '100%'] }}
                        transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                        className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent"
                      />
                    </motion.div>
                  </div>
                </div>

                {/* Hover Effect Border */}
                <div className="absolute inset-0 border-2 border-transparent group-hover:border-blue-300/30 rounded-3xl transition-all duration-500 pointer-events-none" />
              </div>

              {/* Floating Elements on Hover */}
              <motion.div
                animate={{ 
                  scale: hoveredCard === index ? 1 : 0,
                  opacity: hoveredCard === index ? 1 : 0
                }}
                className="absolute -top-2 -right-2 w-6 h-6 bg-gradient-to-br from-cyan-500 to-blue-500 rounded-full shadow-lg"
              />
              <motion.div
                animate={{ 
                  scale: hoveredCard === index ? 1 : 0,
                  opacity: hoveredCard === index ? 1 : 0
                }}
                className="absolute -bottom-2 -left-2 w-4 h-4 bg-gradient-to-br from-emerald-500 to-green-500 rounded-full shadow-lg"
              />
            </motion.div>
          ))}
        </div>

        {/* Enhanced Footer Note */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="text-center mt-16 p-8 bg-white/80 backdrop-blur-sm rounded-3xl shadow-2xl border border-blue-100/50"
        >
          <div className="flex items-center justify-center gap-4 mb-4">
            <motion.div
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="w-3 h-3 bg-green-500 rounded-full"
            />
            <Server className="w-8 h-8 text-blue-600" />
            <span className="text-2xl font-bold text-slate-900">All Systems Operational</span>
            <motion.div
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 2, repeat: Infinity, delay: 1 }}
              className="w-3 h-3 bg-green-500 rounded-full"
            />
          </div>
          <p className="text-slate-600 text-lg">
            Last updated: {new Date().toLocaleDateString('en-IN', { 
              day: 'numeric', 
              month: 'long', 
              year: 'numeric',
              hour: '2-digit',
              minute: '2-digit',
              timeZone: 'Asia/Kolkata'
            })} | Odisha Police Cyber Security Division
          </p>
        </motion.div>
      </div>
    </section>
  );
}