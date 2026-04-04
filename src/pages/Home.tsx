import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Download, Users, BookOpen, Award, CheckCircle2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { COURSES, RESOURCES } from '../data';
import FAQSection from '../components/FAQSection';

const Home = () => {
  return (
    <div className="overflow-x-hidden">
      {/* Hero Section */}
      <section className="relative pt-20 pb-32 lg:pt-32 lg:pb-48 bg-white">
        <div className="absolute inset-0 bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:16px_16px] [mask-image:radial-gradient(ellipse_50%_50%_at_50%_50%,#000_70%,transparent_100%)] opacity-40"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="inline-flex items-center gap-2 bg-orange-50 text-orange-600 px-4 py-1.5 rounded-full text-xs font-bold tracking-wider uppercase mb-6">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-orange-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-orange-500"></span>
                </span>
                Admissions Open 2024-25
              </div>
              <h1 className="text-5xl lg:text-7xl font-bold text-slate-900 leading-[1.1] mb-8">
                Master Your Future with <span className="text-orange-500">Expert Guidance</span>
              </h1>
              <p className="text-lg text-slate-600 mb-10 max-w-lg leading-relaxed">
                Premium coaching for Grades 9-12. Simplified concepts, expert faculty, and proven results for your board exams.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link
                  to="/enroll"
                  className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-4 rounded-2xl font-bold shadow-lg shadow-orange-200 transition-all hover:-translate-y-1 flex items-center gap-2"
                >
                  Enroll Now <ArrowRight className="w-5 h-5" />
                </Link>
                <Link
                  to="/courses"
                  className="bg-white border-2 border-slate-100 hover:border-slate-200 text-slate-900 px-8 py-4 rounded-2xl font-bold transition-all hover:bg-slate-50"
                >
                  View Syllabus
                </Link>
              </div>

              <div className="mt-16 grid grid-cols-3 gap-8 border-t border-slate-100 pt-12">
                <div>
                  <div className="text-3xl font-bold text-slate-900">5,000+</div>
                  <div className="text-sm text-slate-500">Students Trained</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-slate-900">15+</div>
                  <div className="text-sm text-slate-500">Expert Faculty</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-slate-900">98%</div>
                  <div className="text-sm text-slate-500">Success Rate</div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative"
            >
              <div className="relative z-10 rounded-[2.5rem] overflow-hidden shadow-2xl shadow-slate-200 border-8 border-white">
                <img
                  src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=800&h=1000&fit=crop"
                  alt="Students Studying"
                  className="w-full h-auto object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="absolute -bottom-10 -left-10 bg-white p-6 rounded-3xl shadow-xl border border-slate-100 z-20 flex items-center gap-4 animate-bounce-slow">
                <div className="bg-green-100 p-3 rounded-2xl">
                  <Award className="w-8 h-8 text-green-600" />
                </div>
                <div>
                  <div className="font-bold text-slate-900">Top Results</div>
                  <div className="text-xs text-slate-500">Board Exam 2024</div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Courses Section */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-4">Choose Your Path</h2>
            <p className="text-slate-600 max-w-2xl mx-auto">Specialized batches tailored for your specific academic goals and board requirements.</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {COURSES.map((course) => (
              <motion.div
                key={course.id}
                whileHover={{ y: -8 }}
                className="bg-white p-8 rounded-[2rem] border border-slate-200 shadow-sm hover:shadow-xl transition-all group"
              >
                <div className="bg-slate-50 w-14 h-14 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-orange-500 transition-colors">
                  <BookOpen className="w-7 h-7 text-slate-900 group-hover:text-white transition-colors" />
                </div>
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-xl font-bold text-slate-900">{course.title}</h3>
                  <span className="bg-green-50 text-green-600 text-[10px] font-bold px-2 py-1 rounded uppercase tracking-wider">Enrolling</span>
                </div>
                <p className="text-slate-600 text-sm mb-6 leading-relaxed">{course.description}</p>
                <div className="space-y-3 mb-8">
                  {course.features.map((feature, i) => (
                    <div key={i} className="flex items-center gap-2 text-xs text-slate-500">
                      <CheckCircle2 className="w-4 h-4 text-orange-500" />
                      {feature}
                    </div>
                  ))}
                </div>
                <div className="flex items-center justify-between pt-6 border-t border-slate-50">
                  <div className="text-2xl font-bold text-slate-900">{course.price}</div>
                  <Link
                    to="/enroll"
                    className="bg-slate-900 text-white px-6 py-3 rounded-xl text-sm font-bold hover:bg-orange-500 transition-all"
                  >
                    Enroll Now
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Resource Hub Preview */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-end gap-8 mb-16">
            <div>
              <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-4">Resource Hub</h2>
              <p className="text-slate-600">Free reading materials, sample papers, and class notes curated by our faculty.</p>
            </div>
            <Link to="/resources" className="text-orange-600 font-bold flex items-center gap-2 hover:gap-3 transition-all">
              Browse All Resources <ArrowRight className="w-5 h-5" />
            </Link>
          </div>

          <div className="space-y-4">
            {RESOURCES.slice(0, 3).map((resource) => (
              <div
                key={resource.id}
                className="flex items-center justify-between p-6 bg-slate-50 rounded-2xl border border-slate-100 hover:border-orange-200 transition-all group"
              >
                <div className="flex items-center gap-4">
                  <div className="bg-white p-3 rounded-xl shadow-sm">
                    <Download className="w-6 h-6 text-orange-500" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 group-hover:text-orange-600 transition-colors">{resource.title}</h4>
                    <div className="text-xs text-slate-500 mt-1">
                      {resource.type} • {resource.size} • {resource.date}
                    </div>
                  </div>
                </div>
                <button className="p-2 text-slate-400 hover:text-orange-500 transition-colors">
                  <Download className="w-5 h-5" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonial */}
      <section className="py-24 bg-slate-900 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-orange-500/10 blur-[100px] rounded-full"></div>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <div className="flex justify-center gap-1 mb-8">
            {[...Array(5)].map((_, i) => (
              <Award key={i} className="w-6 h-6 text-orange-500 fill-orange-500" />
            ))}
          </div>
          <blockquote className="text-2xl md:text-3xl font-medium text-white leading-relaxed mb-12 italic">
            "The way Physics concepts are explained here is simply world-class. My daughter went from struggling to scoring 95% in her pre-boards. Highly recommended for every Grade 11 student!"
          </blockquote>
          <div className="flex flex-col items-center">
            <img
              src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop"
              alt="Parent"
              className="w-16 h-16 rounded-full border-4 border-white/10 mb-4"
              referrerPolicy="no-referrer"
            />
            <div className="font-bold text-white">Mrs. Anjali Sharma</div>
            <div className="text-sm text-slate-400">Parent of Grade 11 Student</div>
          </div>
        </div>
      </section>

      <FAQSection />

      {/* CTA Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-orange-500 rounded-[3rem] p-12 lg:p-20 text-center text-white relative overflow-hidden shadow-2xl shadow-orange-200">
            <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.2),transparent)]"></div>
            <h2 className="text-4xl lg:text-6xl font-bold mb-8 relative z-10">Ready to Ace Your Exams?</h2>
            <p className="text-lg text-orange-50 mb-12 max-w-2xl mx-auto relative z-10">
              Join our upcoming batch and experience the difference of conceptual learning. Limited seats available for physical classes.
            </p>
            <Link
              to="/enroll"
              className="inline-flex items-center gap-2 bg-white text-orange-600 px-10 py-5 rounded-2xl font-bold text-lg hover:bg-slate-50 transition-all hover:-translate-y-1 shadow-xl relative z-10"
            >
              Request Free Demo <ArrowRight className="w-6 h-6" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
