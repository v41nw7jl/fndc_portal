import { FileText, Download, Calendar } from 'lucide-react';

export default function ResourceCard({ resource }) {
  return (
    <div className="bg-white border border-gray-200 rounded-xl p-5 shadow-sm hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between">
        <div className="bg-blue-100 p-3 rounded-lg">
          <FileText className="text-blue-600 w-6 h-6" />
        </div>
        <span className="text-xs font-bold uppercase tracking-wider px-2 py-1 bg-gray-100 text-gray-600 rounded">
          {resource.resource_type}
        </span>
      </div>
      
      <h3 className="mt-4 text-lg font-bold text-gray-900 leading-tight">
        {resource.title}
      </h3>
      
      <div className="mt-4 flex items-center text-sm text-gray-500 gap-4">
        <span className="flex items-center gap-1"><Calendar size={14}/> {new Date(resource.last_updated).toLocaleDateString()}</span>
        <span>{resource.file_size}</span>
      </div>

      <a 
        href={resource.file_url} 
        target="_blank" 
        rel="noopener noreferrer"
        className="mt-6 w-full flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-lg transition-colors"
      >
        <Download size={18} /> Download PDF
      </a>
    </div>
  );
}