import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef, useEffect, useState } from 'react';
import { Users, MapPin, TrendingUp, Clock, Shield, Target, Zap, Cpu } from 'lucide-react';

function AnimatedCounter({ target, suffix = '', duration = 2000 }: { target: number; suffix?: string; duration?: number }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  useEffect(() => {
    if (isInView) {
      let start = 0;
      const increment = target / (duration / 16);

      const timer = setInterval(() => {
        start += increment;
        if (start >= target) {
          setCount(target);
          clearInterval(timer);
        } else {
          setCount(Math.floor(start));
        }
      }, 16);

      return () => clearInterval(timer);
    }
  }, [isInView, target, duration]);

  return <span ref={ref}>{count.toLocaleString()}{suffix}</span>;
}

const statsData = [
  {
    icon: Users,
    value: 12500,
    suffix: "+",
    label: "Police Officers",
    description: "Trained in cyber security protocols",
    color: "from-blue-500 to-cyan-500",
    delay: 0,
    duration: 2500
  },
  {
    icon: MapPin,
    value: 30,
    suffix: "",
    label: "Districts Secured",
    description: "Across Odisha state",
    color: "from-emerald-500 to-green-500",
    delay: 0.1,
    duration: 1800
  },
  {
    icon: Shield,
    value: 114,
    suffix: "",
    label: "Police Stations",
    description: "Digitally transformed",
    color: "from-purple-500 to-pink-500",
    delay: 0.2,
    duration: 2200
  },
  {
    icon: TrendingUp,
    value: 67,
    suffix: "%",
    label: "Crime Resolution",
    description: "With technology assistance",
    color: "from-amber-500 to-orange-500",
    delay: 0.3,
    duration: 2000
  },
  {
    icon: Clock,
    value: 24,
    suffix: "/7",
    label: "Monitoring",
    description: "Real-time threat detection",
    color: "from-red-500 to-rose-500",
    delay: 0.4,
    duration: 1500
  },
  {
    icon: Target,
    value: 45,
    suffix: "%",
    label: "Faster Response",
    description: "Reduced emergency response time",
    color: "from-indigo-500 to-purple-500",
    delay: 0.5,
    duration: 2100
  },
  {
    icon: Zap,
    value: 5000,
    suffix: "+",
    label: "CCTV Cameras",
    description: "Integrated surveillance network",
    color: "from-cyan-500 to-blue-500",
    delay: 0.6,
    duration: 2800
  },
  {
    icon: Cpu,
    value: 99,
    suffix: ".9%",
    label: "System Uptime",
    description: "Critical operations availability",
    color: "from-green-500 to-emerald-500",
    delay: 0.7,
    duration: 1900
  }
];

export default function Stats() {
  const containerRef = useRef(null);
  const isInView = useInView(containerRef, { once: true, margin: "-50px" });

  return (
    <section ref={containerRef} className="relative py-20 bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-blue-500/10 via-transparent to-transparent" />
        <div className="absolute top-0 left-0 w-72 h-72 bg-blue-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl" />
        
        {/* Grid Pattern */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(59,130,246,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(59,130,246,0.05)_1px,transparent_1px)] bg-[size:50px_50px]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <motion.div
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            transition={{ type: "spring", duration: 0.8 }}
            className="inline-flex items-center gap-3 px-6 py-3 bg-white/10 backdrop-blur-sm rounded-2xl border border-white/20 mb-6"
          >
            <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-xl flex items-center justify-center">
              <TrendingUp className="w-5 h-5 text-white" />
            </div>
            <div className="text-left">
              <div className="text-sm font-bold text-white">ODISHA POLICE</div>
              <div className="text-xs text-blue-200">Operational Excellence</div>
            </div>
          </motion.div>

          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Transforming <span className="bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">Policing</span> in Odisha
          </h2>
          <p className="text-xl text-blue-200 max-w-3xl mx-auto">
            Measurable impact and technological advancement across all districts through strategic implementation and innovation.
          </p>
        </motion.div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {statsData.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50, scale: 0.8 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ 
                delay: stat.delay, 
                duration: 0.8,
                type: "spring",
                stiffness: 100
              }}
              whileHover={{ 
                y: -8,
                scale: 1.02,
                transition: { duration: 0.3 }
              }}
              className="group"
            >
              <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10 hover:border-cyan-500/30 transition-all duration-500 h-full relative overflow-hidden">
                {/* Animated Background */}
                <motion.div
                  className={`absolute inset-0 bg-gradient-to-br ${stat.color} opacity-0 group-hover:opacity-5 transition-opacity duration-500`}
                />
                
                {/* Floating Icon */}
                <motion.div
                  whileHover={{ rotate: 360, scale: 1.1 }}
                  transition={{ duration: 0.6 }}
                  className={`w-16 h-16 bg-gradient-to-br ${stat.color} rounded-2xl flex items-center justify-center mb-4 shadow-lg group-hover:shadow-xl group-hover:shadow-${stat.color.split('-')[1]}-500/25`}
                >
                  <stat.icon className="w-7 h-7 text-white" />
                </motion.div>

                {/* Counter */}
                <motion.div
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  transition={{ delay: stat.delay + 0.3 }}
                  className="text-3xl md:text-4xl font-bold text-white mb-2 font-mono"
                >
                  <AnimatedCounter target={stat.value} suffix={stat.suffix} duration={stat.duration} />
                </motion.div>

                {/* Label */}
                <motion.h3
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  transition={{ delay: stat.delay + 0.4 }}
                  className="text-lg font-semibold text-white mb-2"
                >
                  {stat.label}
                </motion.h3>

                {/* Description */}
                <motion.p
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  transition={{ delay: stat.delay + 0.5 }}
                  className="text-blue-200 text-sm leading-relaxed"
                >
                  {stat.description}
                </motion.p>

                {/* Progress Bar */}
                <motion.div
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  transition={{ delay: stat.delay + 0.6, duration: 1, ease: "easeOut" }}
                  className="w-full h-1 bg-white/10 rounded-full mt-4 overflow-hidden"
                >
                  <motion.div
                    className={`h-full bg-gradient-to-r ${stat.color} rounded-full`}
                    initial={{ width: "0%" }}
                    whileInView={{ width: "100%" }}
                    transition={{ delay: stat.delay + 0.8, duration: 1.5, ease: "easeOut" }}
                  />
                </motion.div>

                {/* Hover Effect */}
                <div className="absolute inset-0 border-2 border-transparent group-hover:border-cyan-500/20 rounded-2xl transition-all duration-500 pointer-events-none" />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Footer Note */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 1 }}
          className="text-center mt-12 p-6 bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10"
        >
          <div className="flex items-center justify-center gap-3 text-cyan-400 mb-2">
            <Zap className="w-5 h-5" />
            <span className="font-semibold">Real-time Data Updated Daily</span>
          </div>
          <p className="text-blue-200 text-sm">
            Last updated: {new Date().toLocaleDateString('en-IN', { 
              day: 'numeric', 
              month: 'long', 
              year: 'numeric',
              timeZone: 'Asia/Kolkata'
            })} | Odisha Police Operations Center
          </p>
        </motion.div>
      </div>

      {/* Animated Border */}
      <motion.div
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        transition={{ duration: 1.5, ease: "easeOut" }}
        className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-cyan-500 to-transparent"
      />
    </section>
  );
}