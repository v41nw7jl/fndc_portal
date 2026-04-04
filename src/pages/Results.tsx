import React from 'react';
import { motion } from 'motion/react';
import { RESULTS } from '../data';

const Results = () => {
  return (
    <div className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-slate-900 mb-4">Our Success Stories</h1>
          <p className="text-slate-600">The results of our hard work and dedication. Proud of our toppers!</p>
        </div>

        <div className="overflow-x-auto rounded-3xl border border-slate-200 shadow-sm">
          <table className="w-full text-left border-collapse">
            <thead className="bg-slate-50">
              <tr>
                <th className="px-8 py-5 text-sm font-bold text-slate-900 uppercase tracking-wider">Student</th>
                <th className="px-8 py-5 text-sm font-bold text-slate-900 uppercase tracking-wider">Class</th>
                <th className="px-8 py-5 text-sm font-bold text-slate-900 uppercase tracking-wider">Marks (%)</th>
                <th className="px-8 py-5 text-sm font-bold text-slate-900 uppercase tracking-wider">Year</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {RESULTS.map((result) => (
                <motion.tr
                  key={result.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="hover:bg-slate-50 transition-colors"
                >
                  <td className="px-8 py-6">
                    <div className="flex items-center gap-4">
                      <img
                        src={result.image}
                        alt={result.name}
                        className="w-12 h-12 rounded-full object-cover border-2 border-slate-100"
                        referrerPolicy="no-referrer"
                      />
                      <span className="font-semibold text-slate-900">{result.name}</span>
                    </div>
                  </td>
                  <td className="px-8 py-6 text-slate-600 font-medium">{result.class}</td>
                  <td className="px-8 py-6">
                    <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-bold bg-green-50 text-green-700">
                      {result.marks}
                    </span>
                  </td>
                  <td className="px-8 py-6 text-slate-500">{result.year}</td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Results;
