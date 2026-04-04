import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { FileText, Eye, ArrowLeft } from 'lucide-react';
import { RESOURCES } from '../data';

const ClassResources = () => {
  const { classId } = useParams();
  const classResources = RESOURCES.filter(r => r.class === Number(classId));

  return (
    <div className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link to="/resources" className="inline-flex items-center gap-2 text-slate-500 hover:text-orange-600 font-medium mb-12 transition-colors">
          <ArrowLeft className="w-5 h-5" /> Back to Hub
        </Link>

        <div className="mb-12">
          <h1 className="text-4xl font-bold text-slate-900 mb-2">Class {classId} Materials</h1>
          <p className="text-slate-600">Browse and view study materials online.</p>
        </div>

        <div className="overflow-x-auto rounded-3xl border border-slate-200 shadow-sm">
          <table className="w-full text-left border-collapse">
            <thead className="bg-slate-50">
              <tr>
                <th className="px-8 py-5 text-sm font-bold text-slate-900 uppercase tracking-wider">Material Name</th>
                <th className="px-8 py-5 text-sm font-bold text-slate-900 uppercase tracking-wider">Type</th>
                <th className="px-8 py-5 text-sm font-bold text-slate-900 uppercase tracking-wider">Size</th>
                <th className="px-8 py-5 text-sm font-bold text-slate-900 uppercase tracking-wider text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {classResources.length > 0 ? (
                classResources.map((res) => (
                  <motion.tr
                    key={res.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="hover:bg-slate-50 transition-colors"
                  >
                    <td className="px-8 py-6">
                      <div className="flex items-center gap-4">
                        <div className="bg-orange-50 p-2 rounded-lg">
                          <FileText className="w-5 h-5 text-orange-600" />
                        </div>
                        <span className="font-semibold text-slate-900">{res.title}</span>
                      </div>
                    </td>
                    <td className="px-8 py-6 text-slate-500">{res.type}</td>
                    <td className="px-8 py-6 text-slate-500">{res.size}</td>
                    <td className="px-8 py-6 text-right">
                      <button className="inline-flex items-center gap-2 bg-slate-900 text-white px-4 py-2 rounded-xl text-xs font-bold hover:bg-orange-500 transition-all">
                        <Eye className="w-4 h-4" /> View Online
                      </button>
                    </td>
                  </motion.tr>
                ))
              ) : (
                <tr>
                  <td colSpan={4} className="px-8 py-12 text-center text-slate-500">
                    No materials found for this class yet. Check back soon!
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default ClassResources;
