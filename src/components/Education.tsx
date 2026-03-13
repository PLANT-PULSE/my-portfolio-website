'use client';

import { motion } from 'framer-motion';
import { Calendar, MapPin, GraduationCap, Award, BookOpen } from 'lucide-react';
import { education } from '@/data/portfolio';

export default function Education() {
  return (
    <section id="education" className="py-24 bg-slate-800 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-600/10 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            My <span className="text-blue-400">Education</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Academic background and continuous learning journey
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {education.map((edu, index) => (
            <motion.div
              key={edu.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              whileHover={{ y: -5 }}
              className="bg-slate-900/50 rounded-2xl p-8 border border-slate-700 hover:border-blue-500/50 transition-all"
            >
              {/* Icon */}
              <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center mb-6">
                <GraduationCap size={32} className="text-white" />
              </div>

              {/* Degree */}
              <h3 className="text-xl font-semibold text-white mb-2">
                {edu.degree}
              </h3>

              {/* Institution */}
              <p className="text-blue-400 font-medium mb-2">
                {edu.institution}
              </p>

              {/* Field */}
              <p className="text-gray-300 mb-4">
                {edu.field}
              </p>

              {/* Meta Info */}
              <div className="flex flex-wrap gap-4 text-sm text-gray-400 mb-4">
                <span className="flex items-center gap-1">
                  <Calendar size={14} />
                  {edu.duration}
                </span>
                <span className="flex items-center gap-1">
                  <MapPin size={14} />
                  Ghana
                </span>
              </div>

              {/* Description */}
              {edu.description && (
                <p className="text-gray-400">
                  {edu.description}
                </p>
              )}

              {/* Achievement Badge */}
              <div className="mt-4 pt-4 border-t border-slate-700">
                <span className="inline-flex items-center gap-2 px-3 py-1 bg-green-500/20 text-green-400 rounded-full text-sm border border-green-500/30">
                  <Award size={14} />
                  In Progress
                </span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Additional Learning */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-16"
        >
          <h3 className="text-xl font-semibold text-white text-center mb-8">
            Continuous Learning
          </h3>
          <div className="flex flex-wrap justify-center gap-4">
            {[
              { name: 'Django REST Framework', icon: <BookOpen size={16} /> },
              { name: 'PostgreSQL Advanced', icon: <BookOpen size={16} /> },
              { name: 'Cloud Architecture', icon: <BookOpen size={16} /> },
              { name: 'Machine Learning', icon: <BookOpen size={16} /> },
              { name: 'System Design', icon: <BookOpen size={16} /> },
            ].map((topic, index) => (
              <motion.span
                key={topic.name}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: 0.5 + index * 0.1 }}
                className="flex items-center gap-2 px-4 py-2 bg-slate-900 text-gray-300 rounded-lg border border-slate-700"
              >
                {topic.icon}
                {topic.name}
              </motion.span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
