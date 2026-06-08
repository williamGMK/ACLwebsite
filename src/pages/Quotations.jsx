import { useState } from 'react';
import { FileText, Download, Eye, ArrowLeft, Lock, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useAdmin } from '../context/AdminContext';

function ViewerModal({ quote, onClose }) {
  return (
    <div className="fixed inset-0 bg-black/80 z-50 flex flex-col">
      <div className="flex items-center justify-between px-6 py-3 bg-gray-900 border-b border-gray-700">
        <span className="text-white font-semibold text-sm truncate max-w-sm">{quote.name}</span>
        <div className="flex items-center gap-2">
          <a href={quote.base64} download={quote.name}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-green-600 hover:bg-green-700 text-white text-xs font-bold rounded-lg">
            <Download size={13} /> Download
          </a>
          <button onClick={onClose} className="p-2 hover:bg-gray-700 text-gray-300 rounded-lg"><X size={18} /></button>
        </div>
      </div>
      <iframe src={quote.base64} title={quote.name} className="flex-1 w-full bg-white" />
    </div>
  );
}

export default function Quotations() {
  const { quotations } = useAdmin();
  const [viewing, setViewing] = useState(null);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 pt-20">
      <div className="bg-gray-900 text-white py-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link to="/" className="inline-flex items-center gap-2 text-gray-400 hover:text-white text-sm mb-6 transition-colors">
            <ArrowLeft size={16} /> Back to Home
          </Link>
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 bg-green-600 rounded-2xl flex items-center justify-center">
              <FileText size={28} className="text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-black">Quotations</h1>
              <p className="text-gray-400 mt-1">Reference documents for past purchase orders</p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {quotations.length === 0 ? (
          <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 p-16 text-center">
            <div className="w-16 h-16 bg-gray-100 dark:bg-gray-700 rounded-2xl flex items-center justify-center mx-auto mb-5">
              <Lock size={30} className="text-gray-400" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">No Quotations Available</h2>
            <p className="text-gray-500 max-w-sm mx-auto">
              Quotation documents will appear here once published. Contact us to request a custom quote for your order.
            </p>
            <a href="/#contact"
              className="inline-flex items-center gap-2 mt-6 px-6 py-3 bg-green-600 hover:bg-green-700 text-white font-bold rounded-xl transition-colors">
              Request a Quote
            </a>
          </div>
        ) : (
          <>
            <p className="text-gray-500 dark:text-gray-400 text-sm mb-6">{quotations.length} document{quotations.length !== 1 ? 's' : ''} available</p>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {quotations.map(q => (
                <div key={q.id} className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-2xl shadow-sm hover:shadow-md transition-shadow">
                  <div className="h-1.5 bg-gradient-to-r from-green-500 to-green-700 rounded-t-2xl" />
                  <div className="p-5">
                    <div className="flex gap-3 mb-4">
                      <div className="w-10 h-10 bg-red-50 dark:bg-red-900/20 rounded-xl flex items-center justify-center flex-shrink-0">
                        <FileText size={20} className="text-red-500" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-bold text-gray-900 dark:text-white text-sm truncate">{q.name}</p>
                        <p className="text-gray-400 text-xs">{q.size}</p>
                      </div>
                    </div>
                    {q.client && <p className="text-xs text-gray-600 dark:text-gray-300 mb-1"><span className="font-semibold">Client:</span> {q.client}</p>}
                    {q.description && <p className="text-xs text-gray-500 line-clamp-2 mb-3">{q.description}</p>}
                    <div className="flex items-center justify-between pt-3 border-t border-gray-100 dark:border-gray-700">
                      <span className="text-xs text-gray-400">{q.date}</span>
                      <div className="flex gap-1.5">
                        <button onClick={() => setViewing(q)}
                          className="p-1.5 bg-gray-100 dark:bg-gray-700 hover:bg-green-50 hover:text-green-700 text-gray-500 dark:text-gray-300 rounded-lg transition-colors">
                          <Eye size={14} />
                        </button>
                        <a href={q.base64} download={q.name}
                          className="p-1.5 bg-gray-100 dark:bg-gray-700 hover:bg-blue-50 hover:text-blue-700 text-gray-500 dark:text-gray-300 rounded-lg transition-colors">
                          <Download size={14} />
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </div>

      {viewing && <ViewerModal quote={viewing} onClose={() => setViewing(null)} />}
    </div>
  );
}
