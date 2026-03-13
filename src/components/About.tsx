'use client';

import { motion } from 'framer-motion';
import { MapPin, Mail, Award, Users, Briefcase, TrendingUp } from 'lucide-react';
import { personalInfo } from '@/data/portfolio';

export default function About() {
  return (
    <section id="about" className="py-24 bg-slate-900 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0">
        <div className="absolute top-0 right-0 w-1/2 h-1/2 bg-blue-600/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-1/2 h-1/2 bg-purple-600/10 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white text-center mb-4">
            About <span className="text-blue-400">Me</span>
          </h2>
          <p className="text-gray-400 text-center max-w-2xl mx-auto mb-16">
            Passionate backend developer with a focus on building scalable, secure web applications
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Image Section */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex justify-center"
          >
            <div className="relative w-full max-w-md">
              {/* Decorative elements */}
              <div className="absolute -inset-4 bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl blur-lg opacity-50" />
              <div className="relative bg-slate-800 rounded-2xl p-8 border border-slate-700">
                {/* Profile placeholder with better visuals */}
                <div className="aspect-square rounded-xl bg-gradient-to-br from-blue-600/20 to-purple-600/20 flex items-center justify-center mb-6">
                  <div className="text-center">
                    <div className="w-32 h-32 mx-auto mb-4 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
                      <span className="text-5xl font-bold text-white">AP</span>
                    </div>
                  </div>
                </div>
                
                {/* Quick info cards */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-slate-700/50 rounded-lg p-4 text-center">
                    <Briefcase className="w-6 h-6 mx-auto mb-2 text-blue-400" />
                    <p className="text-white font-semibold">3+ Years</p>
                    <p className="text-gray-400 text-sm">Experience</p>
                  </div>
                  <div className="bg-slate-700/50 rounded-lg p-4 text-center">
                    <Users className="w-6 h-6 mx-auto mb-2 text-purple-400" />
                    <p className="text-white font-semibold">10+</p>
                    <p className="text-gray-400 text-sm">Projects</p>
                  </div>
                  <div className="bg-slate-700/50 rounded-lg p-4 text-center">
                    <Award className="w-6 h-6 mx-auto mb-2 text-pink-400" />
                    <p className="text-white font-semibold">5+</p>
                    <p className="text-gray-400 text-sm">Clients</p>
                  </div>
                  <div className="bg-slate-700/50 rounded-lg p-4 text-center">
                    <TrendingUp className="w-6 h-6 mx-auto mb-2 text-green-400" />
                    <p className="text-white font-semibold">100%</p>
                    <p className="text-gray-400 text-sm">Satisfaction</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Content Section */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h3 className="text-2xl md:text-3xl font-semibold text-white mb-4">
              {personalInfo.title}
            </h3>
            
            <p className="text-gray-300 mb-6 leading-relaxed">
              {personalInfo.bio}
            </p>
            
            <p className="text-gray-400 mb-8 leading-relaxed">
              I specialize in building robust backend systems that power real-world applications. 
              With expertise in Python, Django, and PostgreSQL, I design and develop scalable 
              solutions that handle complex business logic and data management. My focus on 
              security, performance, and maintainability ensures that the systems I build 
              are production-ready and can grow with your business.
            </p>

            {/* Info Items */}
            <div className="space-y-4 mb-8">
              <div className="flex items-center text-gray-300">
                <MapPin className="w-5 h-5 mr-3 text-blue-400" />
                <span>{personalInfo.location}</span>
              </div>
              <div className="flex items-center text-gray-300">
                <Mail className="w-5 h-5 mr-3 text-blue-400" />
                <span>{personalInfo.email}</span>
              </div>
            </div>

            {/* Download CV Button */}
            <motion.a
              href="#contact"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-medium rounded-lg transition-all shadow-lg shadow-blue-500/25"
            >
              Let's Work Together
            </motion.a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
