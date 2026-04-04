import React from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { BookOpen, CheckCircle2, ArrowRight } from 'lucide-react';
import { COURSES } from '../data';

const Courses = () => {
  return (
    <div className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl lg:text-5xl font-bold text-slate-900 mb-4">Academic Programs</h1>
          <p className="text-slate-600 max-w-2xl mx-auto">Structured curriculum designed to simplify complex concepts and maximize board exam performance.</p>
        </div>

        <div className="space-y-24">
          {['foundational', 'advanced'].map((category) => (
            <div key={category}>
              <div className="flex items-center gap-4 mb-12">
                <h2 className="text-2xl font-bold text-slate-900 capitalize">{category} Track</h2>
                <div className="h-[2px] flex-grow bg-slate-100"></div>
              </div>
              
              <div className="grid md:grid-cols-2 gap-8">
                {COURSES.filter(c => c.category === category).map((course) => (
                  <motion.div
                    key={course.id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="bg-slate-50 rounded-[3rem] p-10 border border-slate-100 hover:border-orange-200 transition-all group"
                  >
                    <div className="flex flex-col md:flex-row gap-8">
                      <div className="bg-white w-20 h-20 rounded-3xl flex items-center justify-center shadow-sm shrink-0 group-hover:bg-orange-500 transition-colors">
                        <BookOpen className="w-10 h-10 text-slate-900 group-hover:text-white transition-colors" />
                      </div>
                      <div>
                        <div className="flex items-center gap-3 mb-4">
                          <h3 className="text-2xl font-bold text-slate-900">{course.title}</h3>
                          <span className="text-xs font-bold text-orange-600 bg-orange-50 px-2 py-1 rounded uppercase">{course.grades}</span>
                        </div>
                        <p className="text-slate-600 mb-8 leading-relaxed">{course.description}</p>
                        
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
                          {course.features.map((feature, i) => (
                            <div key={i} className="flex items-center gap-3 text-sm text-slate-500">
                              <CheckCircle2 className="w-5 h-5 text-green-500" />
                              {feature}
                            </div>
                          ))}
                        </div>

                        <div className="flex flex-wrap items-center gap-6">
                          <div className="text-3xl font-bold text-slate-900">{course.price}</div>
                          <Link
                            to="/enroll"
                            className="bg-slate-900 text-white px-8 py-4 rounded-2xl font-bold hover:bg-orange-500 transition-all flex items-center gap-2"
                          >
                            Enroll Now <ArrowRight className="w-5 h-5" />
                          </Link>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Courses;
