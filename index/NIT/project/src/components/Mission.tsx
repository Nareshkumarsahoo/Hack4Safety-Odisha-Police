import { motion } from "framer-motion";
import {
  Target,
  Eye,
  Star,
  Shield,
  Users,
  Clock,
  TrendingUp,
  Award,
  Heart,
} from "lucide-react";

const odishaPoliceData = {
  mission: {
    icon: Target,
    title: "Our Mission",
    description:
      "To transform Odisha Police into a modern, technology-driven force that ensures safety and security through innovation, community partnership, and professional excellence.",
    objectives: [
      "Digitize 100% police stations by 2025",
      "Reduce cyber crime by 60% in 3 years",
      "Achieve 30-minute response time in urban areas",
    ],
    color: "from-blue-600 to-cyan-600",
    stats: "114 Police Stations Modernized",
  },
  vision: {
    icon: Eye,
    title: "Our Vision 2030",
    description:
      "To make Odisha the safest state in India through predictive policing, community engagement, and cutting-edge technology that anticipates and prevents crimes before they occur.",
    goals: [
      "AI-powered crime prediction in all districts",
      "Complete digital evidence chain integration",
      "Zero tolerance for cyber crimes against citizens",
    ],
    color: "from-purple-600 to-pink-600",
    stats: "30 Districts Under Smart Policing",
  },
  values: {
    icon: Star,
    title: "Our Values",
    description:
      "Guided by the principles of integrity, transparency, and public service. Committed to protecting the rights of every citizen while maintaining the highest standards of professionalism.",
    principles: [
      "Integrity in every action",
      "Accountability at all levels",
      "Compassion in public service",
      "Innovation in approach",
    ],
    color: "from-emerald-600 to-green-600",
    stats: "12,500+ Trusted Officers",
  },
};

const achievements = [
  {
    icon: Shield,
    value: "45%",
    label: "Crime Rate Reduction",
    description: "In implemented districts",
  },
  {
    icon: Clock,
    value: "15 min",
    label: "Avg Response Time",
    description: "Urban areas",
  },
  {
    icon: Users,
    value: "2.3M+",
    label: "Citizens Served",
    description: "Through digital platforms",
  },
  {
    icon: TrendingUp,
    value: "94%",
    label: "Case Resolution",
    description: "With tech assistance",
  },
];

export default function Mission() {
  return (
    <section
      id="mission"
      className="py-20 bg-gradient-to-br from-blue-50 to-gray-100 relative overflow-hidden"
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(45deg,_transparent_25%,_rgba(59,130,246,0.03)_50%,_transparent_75%)] bg-[size:50px_50px]" />

      {/* Floating Elements */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(8)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute text-blue-200"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -20, 0],
              rotate: [0, 180, 360],
            }}
            transition={{
              duration: 10 + Math.random() * 10,
              repeat: Infinity,
              delay: Math.random() * 5,
            }}
          >
            <Shield size={24} />
          </motion.div>
        ))}
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-3 px-6 py-3 bg-white rounded-2xl shadow-lg border border-blue-200 mb-6">
            <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-cyan-600 rounded-full flex items-center justify-center">
              <Shield className="w-6 h-6 text-white" />
            </div>
            <div className="text-left">
              <div className="text-lg font-bold text-blue-900">
                ODISHA POLICE
              </div>
              <div className="text-sm text-blue-600">
                Transforming Policing Through Technology
              </div>
            </div>
          </div>

          <h1 className="text-4xl md:text-5xl font-bold text-blue-900 mb-4">
            Our Commitment to{" "}
            <span className="text-blue-600">Odisha</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
            Building a safer, more secure Odisha through innovative policing
            strategies, community partnership, and cutting-edge technology that
            serves every citizen with dignity and respect.
          </p>
        </motion.div>

        {/* Mission, Vision & Values */}
        <div className="grid lg:grid-cols-3 gap-8 mb-16">
          {Object.entries(odishaPoliceData).map(([key, data], index) => (
            <motion.div
              key={key}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              whileHover={{ y: -5 }}
              className="bg-white rounded-2xl p-8 shadow-lg border border-blue-100 hover:shadow-xl transition-all duration-300 group"
            >
              <div
                className={`w-20 h-20 mx-auto mb-6 bg-gradient-to-br ${data.color} rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300`}
              >
                <data.icon className="text-white" size={36} />
              </div>

              <h3 className="text-2xl font-bold text-blue-900 text-center mb-4">
                {data.title}
              </h3>

              <p className="text-gray-600 leading-relaxed text-center mb-6">
                {data.description}
              </p>

              {/* Dynamically Render Lists */}
              <div className="space-y-3 mb-6">
                {["objectives", "principles", "goals"].map(
                  (field) =>
                    Array.isArray(data?.[field]) &&
                    data[field].map((item, i) => (
                      <div
                        key={`${field}-${i}`}
                        className="flex items-center gap-3 text-sm text-gray-700"
                      >
                        <div
                          className={`w-2 h-2 bg-gradient-to-br ${
                            data?.color || "from-gray-400 to-gray-600"
                          } rounded-full`}
                        />
                        <span>{item}</span>
                      </div>
                    ))
                )}
              </div>

              <div className="bg-blue-50 rounded-xl p-4 border border-blue-200 text-center">
                <div className="text-sm font-semibold text-blue-900">
                  {data.stats}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Achievements Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-white rounded-2xl p-8 shadow-lg border border-blue-100"
        >
          <div className="text-center mb-8">
            <h3 className="text-3xl font-bold text-blue-900 mb-3">
              Our Achievements
            </h3>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Measurable progress in our journey towards making Odisha safer
              through technology and innovation.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {achievements.map((a, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.6 + index * 0.1 }}
                whileHover={{ scale: 1.05 }}
                className="text-center p-6 bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl border border-blue-200 hover:shadow-md transition-all duration-300"
              >
                <div className="w-16 h-16 mx-auto mb-4 bg-blue-600 rounded-full flex items-center justify-center hover:scale-110 transition-transform duration-300">
                  <a.icon className="text-white" size={28} />
                </div>
                <div className="text-3xl font-bold text-blue-900 mb-1">
                  {a.value}
                </div>
                <div className="text-lg font-semibold text-blue-800 mb-1">
                  {a.label}
                </div>
                <div className="text-sm text-gray-600">{a.description}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="text-center mt-12 p-8 bg-gradient-to-r from-blue-600 to-cyan-600 rounded-2xl shadow-2xl"
        >
          <Award className="w-16 h-16 text-white mx-auto mb-4" />
          <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">
            Join Us in Building a Safer Odisha
          </h3>
          <p className="text-blue-100 text-lg mb-6 max-w-2xl mx-auto">
            Together with the community, we're creating a secure, connected, and
            technologically empowered Odisha.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-3 bg-white text-blue-600 rounded-full font-bold hover:bg-blue-50 transition-all duration-300 shadow-lg"
            >
              Report Incident
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-3 bg-transparent text-white rounded-full font-bold border-2 border-white hover:bg-white hover:text-blue-600 transition-all duration-300"
            >
              Community Programs
            </motion.button>
          </div>
        </motion.div>

        {/* Footer Note */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="text-center mt-8"
        >
          <div className="flex items-center justify-center gap-2 text-gray-600">
            <Heart className="w-4 h-4 text-red-500" />
            <span className="text-sm">
              Serving the People of Odisha with Pride and Dedication
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
