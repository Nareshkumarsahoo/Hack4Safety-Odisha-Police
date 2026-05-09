import { motion } from 'framer-motion';
import { Shield, Activity, FileSearch, Zap, Users, Camera, Cpu, Lock, Network, Eye, Download, Share2, Calendar, Clock } from 'lucide-react';
import { useState } from 'react';

const policeGalleries = [
  {
    icon: Shield,
    title: 'CYBER SECURITY OPERATIONS CENTER',
    description: 'State-of-the-art cyber security monitoring protecting all 30 districts of Odisha with real-time threat detection and response systems.',
    image: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80',
    views: '2.4K',
    date: '15 Jan 2024',
    category: 'technology',
    location: 'Bhubaneswar HQ',
    imagesCount: 24
  },
  {
    icon: Users,
    title: 'SMART POLICE STATION INAUGURATION',
    description: 'Digital transformation of police stations with integrated technology systems for efficient public service and faster response times.',
    image: 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80',
    views: '3.1K',
    date: '12 Mar 2024',
    category: 'infrastructure',
    location: 'Cuttack',
    imagesCount: 18
  },
  {
    icon: Cpu,
    title: 'AI COMMAND & CONTROL CENTER',
    description: 'Artificial Intelligence powered monitoring and predictive analytics for crime prevention across Odisha state.',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80',
    views: '1.8K',
    date: '08 Feb 2024',
    category: 'technology',
    location: 'State Police HQ',
    imagesCount: 32
  },
  {
    icon: Camera,
    title: 'CITY SURVEILLANCE NETWORK',
    description: 'Advanced surveillance infrastructure covering major urban centers with 5,000+ high-resolution cameras.',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1074&q=80',
    views: '4.2K',
    date: '22 Jan 2024',
    category: 'infrastructure',
    location: 'Bhubaneswar',
    imagesCount: 45
  },
  {
    icon: Lock,
    title: 'DIGITAL EVIDENCE LAB',
    description: 'Secure digital forensics laboratory with blockchain-enabled evidence management system for court proceedings.',
    image: 'https://images.unsplash.com/photo-1565701497948-49e6ac50ffff?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80',
    views: '2.9K',
    date: '30 Mar 2024',
    category: 'forensics',
    location: 'Forensic Science Lab',
    imagesCount: 28
  },
  {
    icon: Network,
    title: 'COMMUNITY OUTREACH PROGRAM',
    description: 'Technology-driven community policing initiatives building trust and collaboration with citizens across districts.',
    image: 'https://images.unsplash.com/photo-1543269865-cbf427effbad?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80',
    views: '5.7K',
    date: '18 Feb 2024',
    category: 'community',
    location: 'Multiple Districts',
    imagesCount: 56
  },
  {
    icon: Activity,
    title: 'REAL-TIME MONITORING DASHBOARD',
    description: '24/7 operational monitoring center coordinating responses across all police districts in Odisha.',
    image: 'https://images.unsplash.com/photo-1551135049-8a33b42738b4?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80',
    views: '3.8K',
    date: '05 Apr 2024',
    category: 'operations',
    location: 'Control Room',
    imagesCount: 38
  },
  {
    icon: FileSearch,
    title: 'FORENSIC SCIENCE LABORATORY',
    description: 'Advanced forensic analysis facilities with digital investigation tools for solving complex criminal cases.',
    image: 'https://images.unsplash.com/photo-1581094794329-c8112a89af12?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80',
    views: '2.1K',
    date: '14 Mar 2024',
    category: 'forensics',
    location: 'State Forensic Lab',
    imagesCount: 42
  },
  {
    icon: Zap,
    title: 'SPECIAL TACTICAL UNIT TRAINING',
    description: 'Advanced training exercises and preparedness drills of specialized police units for emergency response.',
    image: 'https://images.unsplash.com/photo-1544966503-504cbbdc8e9a?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1074&q=80',
    views: '6.3K',
    date: '25 Jan 2024',
    category: 'training',
    location: 'Training Academy',
    imagesCount: 67
  }
];

const categories = [
  { id: 'all', label: 'All Galleries', count: policeGalleries.length, color: 'blue' },
  { id: 'technology', label: 'Technology', count: 3, color: 'purple' },
  { id: 'infrastructure', label: 'Infrastructure', count: 2, color: 'green' },
  { id: 'operations', label: 'Operations', count: 1, color: 'red' },
  { id: 'forensics', label: 'Forensics', count: 2, color: 'orange' },
  { id: 'community', label: 'Community', count: 1, color: 'cyan' },
  { id: 'training', label: 'Training', count: 1, color: 'amber' }
];

export default function PoliceGallery() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const filteredGalleries = selectedCategory === 'all' 
    ? policeGalleries 
    : policeGalleries.filter(gallery => gallery.category === selectedCategory);

  const getCategoryColor = (categoryId: string) => {
    const category = categories.find(cat => cat.id === categoryId);
    return category?.color || 'blue';
  };

  const colorClasses = {
    blue: 'from-blue-500 to-cyan-500',
    purple: 'from-purple-500 to-pink-500',
    green: 'from-emerald-500 to-green-500',
    red: 'from-red-500 to-rose-500',
    orange: 'from-amber-500 to-orange-500',
    cyan: 'from-cyan-500 to-blue-500',
    amber: 'from-amber-500 to-yellow-500'
  };

  return (
    <section id="gallery" className="py-20 bg-gradient-to-br from-slate-50 to-blue-50 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-[linear-gradient(45deg,transparent_25%,rgba(59,130,246,0.03)_50%,transparent_75%)] bg-[size:50px_50px]" />
      <div className="absolute top-0 left-0 w-72 h-72 bg-blue-200 rounded-full blur-3xl opacity-20 -translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-cyan-200 rounded-full blur-3xl opacity-20 translate-x-1/2 translate-y-1/2" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          {/* Odisha Police Badge */}
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            className="inline-flex items-center gap-4 px-8 py-4 bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg border border-blue-100/50 mb-8"
          >
            <div className="w-14 h-14 bg-gradient-to-br from-blue-600 to-cyan-600 rounded-2xl flex items-center justify-center shadow-lg">
              <Camera className="w-7 h-7 text-white" />
            </div>
            <div className="text-left">
              <div className="text-xl font-bold text-blue-900 tracking-wide">ODISHA POLICE GALLERY</div>
              <div className="text-sm text-blue-600 font-medium">Official Media & Operations Documentation</div>
            </div>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-6xl font-bold text-slate-900 mb-6"
          >
            Operations & <span className="bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">Infrastructure</span>
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed"
          >
            Exclusive visual documentation of Odisha Police's advanced technology implementations, 
            infrastructure developments, and operational excellence across the state.
          </motion.p>
        </motion.div>

        {/* Category Filters */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="flex flex-wrap justify-center gap-3 mb-12"
        >
          {categories.map((category) => (
            <motion.button
              key={category.id}
              onClick={() => setSelectedCategory(category.id)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`px-5 py-3 rounded-xl font-semibold transition-all duration-300 backdrop-blur-sm border ${
                selectedCategory === category.id
                  ? `bg-gradient-to-r ${colorClasses[category.color as keyof typeof colorClasses]} text-white shadow-lg shadow-${category.color}-500/25 border-transparent`
                  : 'bg-white/60 text-slate-700 hover:bg-white/80 border-slate-200 hover:border-slate-300'
              }`}
            >
              {category.label}
              <span className={`ml-2 px-2 py-1 rounded-full text-xs font-medium ${
                selectedCategory === category.id
                  ? 'bg-white/20 text-white'
                  : 'bg-slate-100 text-slate-600'
              }`}>
                {category.count}
              </span>
            </motion.button>
          ))}
        </motion.div>

        {/* Gallery Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredGalleries.map((gallery, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              onHoverStart={() => setHoveredIndex(index)}
              onHoverEnd={() => setHoveredIndex(null)}
              onClick={() => setSelectedImage(gallery.image)}
              className="group cursor-pointer"
            >
              <div className="bg-white rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-500 overflow-hidden border border-slate-200/60 hover:border-blue-200/80">
                {/* Image Container */}
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={gallery.image}
                    alt={gallery.title}
                    className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                    loading="lazy"
                  />
                  
                  {/* Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  
                  {/* Category Badge */}
                  <div className="absolute top-4 left-4">
                    <span className={`px-3 py-1.5 rounded-full text-xs font-bold backdrop-blur-sm border ${
                      getCategoryColor(gallery.category) === 'blue' ? 'bg-blue-500/20 text-blue-700 border-blue-200/50' :
                      getCategoryColor(gallery.category) === 'purple' ? 'bg-purple-500/20 text-purple-700 border-purple-200/50' :
                      getCategoryColor(gallery.category) === 'green' ? 'bg-emerald-500/20 text-emerald-700 border-emerald-200/50' :
                      getCategoryColor(gallery.category) === 'red' ? 'bg-red-500/20 text-red-700 border-red-200/50' :
                      getCategoryColor(gallery.category) === 'orange' ? 'bg-amber-500/20 text-amber-700 border-amber-200/50' :
                      'bg-cyan-500/20 text-cyan-700 border-cyan-200/50'
                    }`}>
                      {categories.find(cat => cat.id === gallery.category)?.label}
                    </span>
                  </div>

                  {/* Hover Actions */}
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: hoveredIndex === index ? 1 : 0, y: hoveredIndex === index ? 0 : 10 }}
                    className="absolute top-4 right-4 flex gap-2"
                  >
                    <button className="w-9 h-9 bg-white/90 rounded-lg flex items-center justify-center shadow-lg backdrop-blur-sm hover:scale-110 transition-transform">
                      <Download className="w-4 h-4 text-slate-700" />
                    </button>
                    <button className="w-9 h-9 bg-white/90 rounded-lg flex items-center justify-center shadow-lg backdrop-blur-sm hover:scale-110 transition-transform">
                      <Share2 className="w-4 h-4 text-slate-700" />
                    </button>
                  </motion.div>

                  {/* Image Count */}
                  <div className="absolute bottom-4 left-4 flex items-center gap-2 text-white/90 text-sm">
                    <Camera className="w-4 h-4" />
                    <span>{gallery.imagesCount} images</span>
                  </div>

                  {/* View Button */}
                  <motion.div
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: hoveredIndex === index ? 1 : 0, opacity: hoveredIndex === index ? 1 : 0 }}
                    className="absolute inset-0 flex items-center justify-center"
                  >
                    <div className="px-6 py-3 bg-white/90 backdrop-blur-sm rounded-xl shadow-2xl flex items-center gap-2 text-slate-800 font-semibold">
                      <Eye className="w-5 h-5" />
                      View Gallery
                    </div>
                  </motion.div>
                </div>

                {/* Content */}
                <div className="p-6">
                  {/* Icon and Title */}
                  <div className="flex items-start gap-4 mb-4">
                    <div className={`w-12 h-12 bg-gradient-to-br ${colorClasses[getCategoryColor(gallery.category) as keyof typeof colorClasses]} rounded-xl flex items-center justify-center shadow-lg flex-shrink-0`}>
                      <gallery.icon className="text-white" size={24} />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-slate-900 leading-tight mb-2">
                        {gallery.title}
                      </h3>
                    </div>
                  </div>

                  {/* Description */}
                  <p className="text-slate-600 leading-relaxed text-sm mb-4 line-clamp-2">
                    {gallery.description}
                  </p>

                  {/* Metadata */}
                  <div className="flex items-center justify-between text-sm text-slate-500">
                    <div className="flex items-center gap-4">
                      <div className="flex items-center gap-1">
                        <Calendar className="w-4 h-4" />
                        <span>{gallery.date}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Eye className="w-4 h-4" />
                        <span>{gallery.views}</span>
                      </div>
                    </div>
                    <div className="text-slate-400 text-xs font-medium">
                      {gallery.location}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Load More Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="text-center mt-16"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-10 py-4 bg-white text-slate-700 rounded-2xl font-bold border-2 border-slate-200 hover:border-blue-300 hover:bg-blue-50 hover:text-blue-700 transition-all duration-300 shadow-lg hover:shadow-xl backdrop-blur-sm"
          >
            <div className="flex items-center gap-3">
              <Clock className="w-5 h-5" />
              Load More Galleries
            </div>
          </motion.button>
          <p className="text-slate-500 text-sm mt-4">
            Showing {filteredGalleries.length} of {policeGalleries.length} official galleries
          </p>
        </motion.div>
      </div>

      {/* Image Modal */}
      {selectedImage && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/90 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          onClick={() => setSelectedImage(null)}
        >
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="relative max-w-4xl max-h-full"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={selectedImage}
              alt="Enlarged view"
              className="w-full h-auto rounded-2xl shadow-2xl"
            />
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute -top-4 -right-4 w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform"
            >
              <span className="text-2xl">×</span>
            </button>
          </motion.div>
        </motion.div>
      )}
    </section>
  );
}