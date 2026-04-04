import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Send, CheckCircle2, Phone, User, BookOpen, GraduationCap } from 'lucide-react';

const Enroll = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="min-h-[80vh] flex items-center justify-center px-4">
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="bg-white p-12 rounded-[3rem] shadow-2xl shadow-slate-200 border border-slate-100 text-center max-w-lg w-full"
        >
          <div className="bg-green-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-8">
            <CheckCircle2 className="w-10 h-10 text-green-600" />
          </div>
          <h2 className="text-3xl font-bold text-slate-900 mb-4">Application Received!</h2>
          <p className="text-slate-600 mb-8 leading-relaxed">
            Thank you for your interest in FundaClass Academy. Our counselor will contact you within 24 hours to schedule your free demo class.
          </p>
          <button
            onClick={() => setSubmitted(false)}
            className="bg-slate-900 text-white px-8 py-4 rounded-2xl font-bold hover:bg-orange-500 transition-all"
          >
            Back to Home
          </button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="py-20 bg-slate-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <h1 className="text-4xl lg:text-6xl font-bold text-slate-900 mb-8 leading-tight">
              Start Your Journey to <span className="text-orange-500">Excellence</span>
            </h1>
            <p className="text-lg text-slate-600 mb-12 leading-relaxed">
              Fill out the form to book a free demo session at our campus. Experience our teaching methodology firsthand.
            </p>
            
            <div className="space-y-8">
              <div className="flex gap-6">
                <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100 shrink-0">
                  <GraduationCap className="w-8 h-8 text-orange-500" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 mb-1">Personalized Mentorship</h3>
                  <p className="text-sm text-slate-500">Small batch sizes for individual attention and doubt clearing.</p>
                </div>
              </div>
              <div className="flex gap-6">
                <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100 shrink-0">
                  <BookOpen className="w-8 h-8 text-orange-500" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 mb-1">Conceptual Clarity</h3>
                  <p className="text-sm text-slate-500">Focus on 'Why' before 'How' to build strong foundations.</p>
                </div>
              </div>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white p-8 lg:p-12 rounded-[3rem] shadow-2xl shadow-slate-200 border border-slate-100"
          >
            <h2 className="text-2xl font-bold text-slate-900 mb-8">Admission Inquiry</h2>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">Student Name</label>
                <div className="relative">
                  <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                  <input
                    required
                    type="text"
                    placeholder="Enter full name"
                    className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">Mobile Number</label>
                <div className="relative">
                  <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                  <input
                    required
                    type="tel"
                    placeholder="+91 00000 00000"
                    className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2">Class</label>
                  <select className="w-full px-4 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-orange-500 transition-all appearance-none">
                    <option>Class 9</option>
                    <option>Class 10</option>
                    <option>Class 11</option>
                    <option>Class 12</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2">Subject</label>
                  <select className="w-full px-4 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-orange-500 transition-all appearance-none">
                    <option>Mathematics</option>
                    <option>Science (PCB/PCM)</option>
                    <option>Computer Science</option>
                    <option>All Subjects</option>
                  </select>
                </div>
              </div>

              <button
                type="submit"
                className="w-full bg-orange-500 text-white py-5 rounded-2xl font-bold text-lg shadow-lg shadow-orange-200 hover:bg-orange-600 transition-all hover:-translate-y-1 flex items-center justify-center gap-2"
              >
                Request Free Demo <Send className="w-5 h-5" />
              </button>
              
              <p className="text-center text-xs text-slate-400 mt-6">
                By submitting, you agree to our terms of service and privacy policy.
              </p>
            </form>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Enroll;
