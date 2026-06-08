import { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  LogOut, Upload, Trash2, Eye, Download, X,
  Image, FileText, Package, Plus, Shield,
  ChevronRight, CheckCircle, RefreshCw,
} from 'lucide-react';
import { useAdmin } from '../context/AdminContext';
import { DEFAULT_PRODUCTS } from '../components/ProductCarousel';

// ── Reusable PDF viewer modal ─────────────────────────────────────────────────
function PdfModal({ title, base64, onClose }) {
  return (
    <div className="fixed inset-0 bg-black/80 z-50 flex flex-col">
      <div className="flex items-center justify-between px-5 py-3 bg-gray-900 border-b border-gray-700">
        <span className="text-white font-semibold text-sm truncate max-w-sm">{title}</span>
        <div className="flex items-center gap-2">
          <a href={base64} download={title}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-green-600 hover:bg-green-700 text-white text-xs font-bold rounded-lg">
            <Download size={13} /> Download
          </a>
          <button onClick={onClose} className="p-2 hover:bg-gray-700 text-gray-300 rounded-lg"><X size={18} /></button>
        </div>
      </div>
      <iframe src={base64} title={title} className="flex-1 w-full bg-white" />
    </div>
  );
}

// ── Tab: Products ─────────────────────────────────────────────────────────────
function ProductsTab() {
  const { productImages, saveProductImage, removeProductImage } = useAdmin();
  const [saving, setSaving] = useState(null);
  const inputRefs = useRef({});

  const handleFile = async (index, file) => {
    if (!file || !file.type.startsWith('image/')) return;
    setSaving(index);
    await saveProductImage(index, file);
    setSaving(null);
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-xl font-black text-gray-900 dark:text-white">Product Images</h2>
          <p className="text-gray-500 text-sm mt-1">
            {Object.keys(productImages).length} / {DEFAULT_PRODUCTS.length} photos uploaded · Changes are saved automatically
          </p>
        </div>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {DEFAULT_PRODUCTS.map((product, index) => {
          const imgSrc = productImages[index];
          const Icon = product.icon;
          return (
            <div key={index} className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow">
              {/* Image area */}
              <div className="relative h-40">
                {imgSrc ? (
                  <img src={imgSrc} alt={product.name} className="w-full h-full object-cover" />
                ) : (
                  <div className={`w-full h-full bg-gradient-to-br ${product.color} flex items-center justify-center`}>
                    <Icon size={36} className="text-white/50" />
                  </div>
                )}
                {saving === index && (
                  <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                    <RefreshCw size={22} className="text-white animate-spin" />
                  </div>
                )}
                {imgSrc && (
                  <div className="absolute top-2 right-2">
                    <span className="flex items-center gap-1 bg-green-600 text-white text-xs font-bold px-2 py-0.5 rounded-full">
                      <CheckCircle size={10} /> Uploaded
                    </span>
                  </div>
                )}
              </div>

              <div className="p-3">
                <p className="font-bold text-gray-900 dark:text-white text-sm truncate">{product.name}</p>
                <p className="text-gray-400 text-xs mb-3">{product.category}</p>

                <div className="flex gap-2">
                  <button
                    onClick={() => inputRefs.current[index]?.click()}
                    className="flex-1 flex items-center justify-center gap-1.5 py-2 bg-green-600 hover:bg-green-700 text-white text-xs font-bold rounded-lg transition-colors"
                  >
                    <Upload size={12} />
                    {imgSrc ? 'Replace' : 'Upload'}
                  </button>
                  {imgSrc && (
                    <button
                      onClick={() => removeProductImage(index)}
                      className="p-2 bg-red-50 dark:bg-red-900/20 hover:bg-red-100 text-red-500 rounded-lg transition-colors"
                      title="Remove photo"
                    >
                      <Trash2 size={13} />
                    </button>
                  )}
                </div>

                <input
                  ref={el => inputRefs.current[index] = el}
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={e => handleFile(index, e.target.files?.[0])}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ── Tab: Company Profile ───────────────────────────────────────────────────────
function CompanyProfileTab() {
  const { companyPdf, saveCompanyPdf, removeCompanyPdf } = useAdmin();
  const [saving, setSaving] = useState(false);
  const [viewing, setViewing] = useState(false);
  const inputRef = useRef();

  const handleFile = async (file) => {
    if (!file || file.type !== 'application/pdf') return;
    setSaving(true);
    await saveCompanyPdf(file);
    setSaving(false);
    setViewing(true);
  };

  return (
    <div className="max-w-2xl">
      <div className="mb-6">
        <h2 className="text-xl font-black text-gray-900 dark:text-white">Company Profile PDF</h2>
        <p className="text-gray-500 text-sm mt-1">This PDF will be publicly visible and downloadable from the Company Profile page.</p>
      </div>

      {!companyPdf ? (
        <div
          onClick={() => inputRef.current?.click()}
          className="border-2 border-dashed border-gray-200 dark:border-gray-700 hover:border-green-400 rounded-2xl p-14 text-center cursor-pointer transition-colors group"
        >
          <div className="w-16 h-16 bg-green-50 dark:bg-green-900/20 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-105 transition-transform">
            <Upload size={30} className="text-green-600" />
          </div>
          <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">Upload Company Profile</h3>
          <p className="text-gray-500 text-sm">Click to select a PDF file · Max 20 MB</p>
          <input ref={inputRef} type="file" accept="application/pdf" className="hidden"
            onChange={e => handleFile(e.target.files?.[0])} />
        </div>
      ) : (
        <div className="space-y-4">
          <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-2xl p-5 flex items-center gap-4">
            <div className="w-12 h-12 bg-red-50 dark:bg-red-900/20 rounded-xl flex items-center justify-center flex-shrink-0">
              <FileText size={24} className="text-red-500" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-bold text-gray-900 dark:text-white truncate">{companyPdf.name}</p>
              <p className="text-gray-400 text-xs">{companyPdf.size} · Uploaded {companyPdf.date}</p>
            </div>
            <div className="flex gap-2 flex-shrink-0">
              <button onClick={() => setViewing(true)}
                className="flex items-center gap-1.5 px-3 py-2 bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 text-gray-700 dark:text-gray-200 text-sm font-semibold rounded-lg transition-colors">
                <Eye size={14} /> View
              </button>
              <button onClick={() => inputRef.current?.click()}
                className="flex items-center gap-1.5 px-3 py-2 bg-green-600 hover:bg-green-700 text-white text-sm font-semibold rounded-lg transition-colors">
                <RefreshCw size={14} /> Replace
              </button>
              <button onClick={removeCompanyPdf}
                className="p-2 bg-red-50 dark:bg-red-900/20 hover:bg-red-100 text-red-500 rounded-lg transition-colors">
                <Trash2 size={14} />
              </button>
            </div>
            <input ref={inputRef} type="file" accept="application/pdf" className="hidden"
              onChange={e => handleFile(e.target.files?.[0])} />
          </div>

          {saving && (
            <div className="flex items-center gap-3 text-green-600 text-sm">
              <RefreshCw size={16} className="animate-spin" /> Saving PDF…
            </div>
          )}

          {viewing && companyPdf && (
            <div className="rounded-2xl border border-gray-200 dark:border-gray-700 overflow-hidden">
              <div className="bg-gray-50 dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 px-4 py-3 flex justify-between">
                <span className="text-sm font-semibold text-gray-700 dark:text-gray-200">{companyPdf.name}</span>
                <button onClick={() => setViewing(false)} className="text-gray-400 hover:text-gray-600 text-xs">Collapse ▲</button>
              </div>
              <iframe src={companyPdf.base64} title="Company Profile" className="w-full" style={{ height: '60vh' }} />
            </div>
          )}
        </div>
      )}
    </div>
  );
}

// ── Tab: Quotations ───────────────────────────────────────────────────────────
function QuotationsTab() {
  const { quotations, addQuotation, removeQuotation } = useAdmin();
  const [showModal, setShowModal] = useState(false);
  const [viewing, setViewing] = useState(null);
  const [file, setFile] = useState(null);
  const [client, setClient] = useState('');
  const [desc, setDesc] = useState('');
  const [saving, setSaving] = useState(false);
  const inputRef = useRef();

  const handleSave = async () => {
    if (!file) return;
    setSaving(true);
    await addQuotation(file, client, desc);
    setSaving(false);
    setShowModal(false);
    setFile(null); setClient(''); setDesc('');
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-xl font-black text-gray-900 dark:text-white">Quotations</h2>
          <p className="text-gray-500 text-sm mt-1">{quotations.length} quotation{quotations.length !== 1 ? 's' : ''} saved · Stored in browser</p>
        </div>
        <button onClick={() => setShowModal(true)}
          className="flex items-center gap-2 px-5 py-2.5 bg-green-600 hover:bg-green-700 text-white font-bold rounded-xl transition-colors shadow-sm text-sm">
          <Plus size={16} /> Add Quotation
        </button>
      </div>

      {quotations.length === 0 ? (
        <div className="border-2 border-dashed border-gray-200 dark:border-gray-700 rounded-2xl p-14 text-center">
          <FileText size={40} className="text-gray-300 dark:text-gray-600 mx-auto mb-4" />
          <p className="text-gray-500 font-semibold">No quotations yet</p>
          <p className="text-gray-400 text-sm mt-1">Click "Add Quotation" to upload your first PDF</p>
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {quotations.map(q => (
            <div key={q.id} className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-2xl shadow-sm hover:shadow-md transition-shadow overflow-hidden">
              <div className="h-1 bg-gradient-to-r from-green-500 to-green-700" />
              <div className="p-4">
                <div className="flex gap-3 mb-3">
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
                      className="p-1.5 bg-gray-100 dark:bg-gray-700 hover:bg-green-50 hover:text-green-700 text-gray-500 dark:text-gray-300 rounded-lg transition-colors" title="View">
                      <Eye size={13} />
                    </button>
                    <a href={q.base64} download={q.name}
                      className="p-1.5 bg-gray-100 dark:bg-gray-700 hover:bg-blue-50 hover:text-blue-700 text-gray-500 dark:text-gray-300 rounded-lg transition-colors" title="Download">
                      <Download size={13} />
                    </a>
                    <button onClick={() => removeQuotation(q.id)}
                      className="p-1.5 bg-gray-100 dark:bg-gray-700 hover:bg-red-50 hover:text-red-600 text-gray-500 dark:text-gray-300 rounded-lg transition-colors" title="Delete">
                      <Trash2 size={13} />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Upload modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4">
          <div className="bg-white dark:bg-gray-800 rounded-2xl w-full max-w-md shadow-2xl border border-gray-100 dark:border-gray-700">
            <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100 dark:border-gray-700">
              <h3 className="font-black text-gray-900 dark:text-white">Add Quotation PDF</h3>
              <button onClick={() => setShowModal(false)} className="p-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg text-gray-500"><X size={18} /></button>
            </div>
            <div className="p-6 space-y-4">
              <div onClick={() => inputRef.current?.click()}
                className={`border-2 border-dashed rounded-xl p-6 text-center cursor-pointer transition-colors ${
                  file ? 'border-green-400 bg-green-50 dark:bg-green-900/20' : 'border-gray-200 dark:border-gray-600 hover:border-green-300'
                }`}>
                {file ? (
                  <>
                    <FileText size={28} className="text-green-600 mx-auto mb-2" />
                    <p className="font-semibold text-green-700 dark:text-green-400 text-sm truncate">{file.name}</p>
                    <p className="text-green-500 text-xs">{(file.size / 1024).toFixed(0)} KB</p>
                  </>
                ) : (
                  <>
                    <Upload size={28} className="text-gray-400 mx-auto mb-2" />
                    <p className="text-gray-600 dark:text-gray-300 text-sm font-medium">Click to select PDF</p>
                  </>
                )}
                <input ref={inputRef} type="file" accept="application/pdf" className="hidden"
                  onChange={e => setFile(e.target.files?.[0] || null)} />
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-600 dark:text-gray-400 uppercase tracking-wide mb-1.5">Client Name (optional)</label>
                <input value={client} onChange={e => setClient(e.target.value)} placeholder="e.g. Bukavu Electronics Ltd"
                  className="w-full px-4 py-2.5 border border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white rounded-xl text-sm focus:outline-none focus:border-green-500" />
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-600 dark:text-gray-400 uppercase tracking-wide mb-1.5">Notes (optional)</label>
                <textarea value={desc} onChange={e => setDesc(e.target.value)} rows={3} placeholder="e.g. 2x Surge Arrester + delivery Kinshasa..."
                  className="w-full px-4 py-2.5 border border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white rounded-xl text-sm focus:outline-none focus:border-green-500 resize-none" />
              </div>
            </div>
            <div className="flex gap-3 px-6 pb-5">
              <button onClick={() => setShowModal(false)}
                className="flex-1 py-2.5 border border-gray-200 dark:border-gray-600 text-gray-600 dark:text-gray-300 font-semibold rounded-xl text-sm hover:bg-gray-50 dark:hover:bg-gray-700">
                Cancel
              </button>
              <button onClick={handleSave} disabled={!file || saving}
                className="flex-1 py-2.5 bg-green-600 hover:bg-green-700 disabled:opacity-50 text-white font-black rounded-xl text-sm flex items-center justify-center gap-2">
                {saving ? <><RefreshCw size={14} className="animate-spin" /> Saving…</> : 'Save Quotation'}
              </button>
            </div>
          </div>
        </div>
      )}

      {viewing && <PdfModal title={viewing.name} base64={viewing.base64} onClose={() => setViewing(null)} />}
    </div>
  );
}

// ── Main Dashboard ─────────────────────────────────────────────────────────────
const TABS = [
  { key: 'products',   label: 'Product Images',    icon: Image },
  { key: 'profile',    label: 'Company Profile',   icon: FileText },
  { key: 'quotations', label: 'Quotations',        icon: Package },
];

export default function AdminDashboard() {
  const { isAdmin, logout, productImages, companyPdf, quotations } = useAdmin();
  const navigate = useNavigate();
  const [tab, setTab] = useState('products');

  // Guard
  if (!isAdmin) {
    navigate('/admin/login');
    return null;
  }

  const handleLogout = () => { logout(); navigate('/'); };

  const counts = {
    products:   `${Object.keys(productImages).length}/${DEFAULT_PRODUCTS.length}`,
    profile:    companyPdf ? '1 PDF' : 'Empty',
    quotations: `${quotations.length} PDF${quotations.length !== 1 ? 's' : ''}`,
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950">
      {/* Top bar */}
      <header className="bg-gray-900 border-b border-gray-800 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex items-center justify-between h-14">
          <div className="flex items-center gap-3">
            <img src="/logo1.jpeg" alt="ACL" className="w-8 h-8 rounded-lg object-cover" />
            <div className="hidden sm:block">
              <span className="text-white font-black text-sm">ACL Admin</span>
              <span className="text-green-400 text-xs font-medium ml-2">Dashboard</span>
            </div>
            <div className="flex items-center gap-1.5 bg-green-900/40 border border-green-700/40 text-green-400 text-xs font-semibold px-2.5 py-1 rounded-full">
              <Shield size={11} />
              Admin
            </div>
          </div>
          <div className="flex items-center gap-3">
            <a href="/" target="_blank" rel="noopener noreferrer"
              className="hidden sm:flex items-center gap-1.5 text-gray-400 hover:text-white text-xs transition-colors">
              View Site <ChevronRight size={12} />
            </a>
            <button onClick={handleLogout}
              className="flex items-center gap-2 px-3 py-1.5 bg-gray-800 hover:bg-red-900/40 border border-gray-700 hover:border-red-700/50 text-gray-300 hover:text-red-400 text-sm font-medium rounded-lg transition-all">
              <LogOut size={14} /> Logout
            </button>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Page title */}
        <div className="mb-8">
          <h1 className="text-2xl font-black text-gray-900 dark:text-white">Content Manager</h1>
          <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">
            Manage all website content — images and PDFs are saved to your browser automatically.
          </p>
        </div>

        {/* Tab nav */}
        <div className="flex gap-2 mb-8 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-2xl p-1.5 w-fit">
          {TABS.map(({ key, label, icon: Icon }) => (
            <button key={key} onClick={() => setTab(key)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-bold transition-all ${
                tab === key
                  ? 'bg-green-600 text-white shadow-sm'
                  : 'text-gray-500 dark:text-gray-400 hover:text-gray-800 dark:hover:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-700'
              }`}>
              <Icon size={15} />
              <span className="hidden sm:inline">{label}</span>
              <span className={`text-xs px-1.5 py-0.5 rounded-full font-medium ${
                tab === key ? 'bg-white/20 text-white' : 'bg-gray-100 dark:bg-gray-600 text-gray-500 dark:text-gray-300'
              }`}>{counts[key]}</span>
            </button>
          ))}
        </div>

        {/* Tab content */}
        <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-2xl p-6 shadow-sm">
          {tab === 'products'   && <ProductsTab />}
          {tab === 'profile'    && <CompanyProfileTab />}
          {tab === 'quotations' && <QuotationsTab />}
        </div>
      </div>
    </div>
  );
}
