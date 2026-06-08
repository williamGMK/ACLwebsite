import { useState } from 'react';
import { FileText, Download, Eye, ArrowLeft, Lock } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useAdmin } from '../context/AdminContext';

export default function CompanyProfile() {
  const { companyPdf } = useAdmin();
  const [viewing, setViewing] = useState(false);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 pt-20">
      <div className="bg-gray-900 text-white py-12">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link to="/" className="inline-flex items-center gap-2 text-gray-400 hover:text-white text-sm mb-6 transition-colors">
            <ArrowLeft size={16} /> Back to Home
          </Link>
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 bg-green-600 rounded-2xl flex items-center justify-center">
              <FileText size={28} className="text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-black">Company Profile</h1>
              <p className="text-gray-400 mt-1">ACL Logistique — Official Company Documentation</p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {!companyPdf ? (
          <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 p-16 text-center">
            <div className="w-16 h-16 bg-gray-100 dark:bg-gray-700 rounded-2xl flex items-center justify-center mx-auto mb-5">
              <Lock size={30} className="text-gray-400" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">Coming Soon</h2>
            <p className="text-gray-500 max-w-sm mx-auto">
              Our company profile document will be available here shortly. In the meantime, contact us directly on WhatsApp.
            </p>
            <a href="https://wa.me/27785784261" target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center gap-2 mt-6 px-6 py-3 bg-green-600 hover:bg-green-700 text-white font-bold rounded-xl transition-colors">
              Contact Us on WhatsApp
            </a>
          </div>
        ) : (
          <div className="space-y-5">
            <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 p-5 flex items-center gap-4 shadow-sm">
              <div className="w-12 h-12 bg-red-50 dark:bg-red-900/20 rounded-xl flex items-center justify-center flex-shrink-0">
                <FileText size={24} className="text-red-500" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-bold text-gray-900 dark:text-white truncate">{companyPdf.name}</p>
                <p className="text-gray-400 text-sm">{companyPdf.size} · Updated {companyPdf.date}</p>
              </div>
              <div className="flex gap-2 flex-shrink-0">
                <button onClick={() => setViewing(v => !v)}
                  className="flex items-center gap-1.5 px-3 py-2 bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 text-gray-700 dark:text-gray-200 text-sm font-semibold rounded-lg transition-colors">
                  <Eye size={15} /> {viewing ? 'Hide' : 'View'}
                </button>
                <a href={companyPdf.base64} download={companyPdf.name}
                  className="flex items-center gap-1.5 px-3 py-2 bg-green-600 hover:bg-green-700 text-white text-sm font-semibold rounded-lg transition-colors">
                  <Download size={15} /> Download
                </a>
              </div>
            </div>

            {viewing && (
              <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 overflow-hidden shadow-sm">
                <div className="bg-gray-50 dark:bg-gray-900 border-b border-gray-200 dark:border-gray-700 px-5 py-3 flex items-center justify-between">
                  <span className="text-sm font-semibold text-gray-700 dark:text-gray-200">📄 {companyPdf.name}</span>
                  <a href={companyPdf.base64} target="_blank" rel="noopener noreferrer" className="text-green-600 text-sm font-medium">Open in new tab ↗</a>
                </div>
                <iframe src={companyPdf.base64} title="Company Profile" className="w-full" style={{ height: '75vh' }} />
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
