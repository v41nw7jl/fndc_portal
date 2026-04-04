import React from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { BookOpen, ArrowRight } from 'lucide-react';

const Resources = () => {
  const classes = [
    { id: 9, name: 'Class 9', color: 'bg-blue-500' },
    { id: 10, name: 'Class 10', color: 'bg-green-500' },
    { id: 11, name: 'Class 11', color: 'bg-purple-500' },
    { id: 12, name: 'Class 12', color: 'bg-orange-500' },
  ];

  return (
    <div className="py-20 bg-slate-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-slate-900 mb-4">Study Material Hub</h1>
          <p className="text-slate-600">Select your class to access curated notes, sample papers, and formula sheets.</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {classes.map((cls) => (
            <motion.div
              key={cls.id}
              whileHover={{ y: -10 }}
              className="bg-white rounded-[2.5rem] p-8 shadow-sm hover:shadow-xl transition-all text-center border border-slate-100"
            >
              <div className={`${cls.color} w-20 h-20 rounded-3xl flex items-center justify-center mx-auto mb-8 shadow-lg shadow-slate-200`}>
                <BookOpen className="w-10 h-10 text-white" />
              </div>
              <h2 className="text-2xl font-bold text-slate-900 mb-4">{cls.name}</h2>
              <p className="text-slate-500 text-sm mb-8">Access all foundational and advanced materials for {cls.name}.</p>
              <Link
                to={`/resources/class/${cls.id}`}
                className="inline-flex items-center gap-2 text-orange-600 font-bold hover:gap-3 transition-all"
              >
                View Materials <ArrowRight className="w-5 h-5" />
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Resources;
