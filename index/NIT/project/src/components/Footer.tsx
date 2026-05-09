import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Facebook, Twitter, Linkedin, Youtube } from 'lucide-react';

export default function Footer() {
  return (
    <footer id="contact" className="bg-gradient-to-br from-blue-950 to-blue-900 text-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h4 className="text-2xl font-bold text-amber-400 mb-4">About Odisha Police</h4>
            <p className="text-blue-100 mb-6 leading-relaxed">
              Leading the digital transformation of law enforcement in India through innovative AI-powered investigation tools and collaborative platforms.
            </p>
            <div className="flex gap-4">
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className="w-10 h-10 bg-amber-500 rounded-full flex items-center justify-center hover:bg-amber-400 transition-colors"
              >
                <Facebook size={20} />
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className="w-10 h-10 bg-amber-500 rounded-full flex items-center justify-center hover:bg-amber-400 transition-colors"
              >
                <Twitter size={20} />
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className="w-10 h-10 bg-amber-500 rounded-full flex items-center justify-center hover:bg-amber-400 transition-colors"
              >
                <Linkedin size={20} />
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className="w-10 h-10 bg-amber-500 rounded-full flex items-center justify-center hover:bg-amber-400 transition-colors"
              >
                <Youtube size={20} />
              </motion.button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            <h4 className="text-xl font-bold text-amber-400 mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li><a href="#features" className="text-blue-100 hover:text-amber-400 transition-colors">Strategic Plan</a></li>
              <li><a href="#mission" className="text-blue-100 hover:text-amber-400 transition-colors">AI Dashboard</a></li>
              <li><a href="#videos" className="text-blue-100 hover:text-amber-400 transition-colors">Training Resources</a></li>
              <li><a href="#" className="text-blue-100 hover:text-amber-400 transition-colors">Support Portal</a></li>
              <li><a href="#" className="text-blue-100 hover:text-amber-400 transition-colors">Privacy Policy</a></li>
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <h4 className="text-xl font-bold text-amber-400 mb-4">Contact Information</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <MapPin className="text-amber-400 flex-shrink-0 mt-1" size={20} />
                <span className="text-blue-100">Police Headquarters, Cuttack, Odisha</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="text-amber-400 flex-shrink-0" size={20} />
                <span className="text-blue-100">odishapolice@gov.in</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="text-amber-400 flex-shrink-0" size={20} />
                <span className="text-blue-100">Emergency: 100</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="text-amber-400 flex-shrink-0" size={20} />
                <span className="text-blue-100">Support: 1800-XXX-XXXX</span>
              </li>
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
          >
            <h4 className="text-xl font-bold text-amber-400 mb-4">Resources</h4>
            <ul className="space-y-2">
              <li><a href="#" className="text-blue-100 hover:text-amber-400 transition-colors">User Manual</a></li>
              <li><a href="#" className="text-blue-100 hover:text-amber-400 transition-colors">API Documentation</a></li>
              <li><a href="#" className="text-blue-100 hover:text-amber-400 transition-colors">Video Tutorials</a></li>
              <li><a href="#" className="text-blue-100 hover:text-amber-400 transition-colors">FAQs</a></li>
              <li><a href="#" className="text-blue-100 hover:text-amber-400 transition-colors">Report an Issue</a></li>
            </ul>
          </motion.div>
        </div>

        <div className="border-t border-blue-800 pt-8 text-center text-blue-200">
          <p>© 2025 Odisha Police | Smart Investigation Network Initiative | Empowering Justice Through Technology</p>
        </div>
      </div>
    </footer>
  );
}
