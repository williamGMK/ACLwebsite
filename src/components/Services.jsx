import { Search, CreditCard, Truck, FileText, Building2, Bell } from 'lucide-react';
import { useLang } from '../context/LanguageContext';

const icons = [Search, CreditCard, Truck, FileText, Building2, Bell];
const colors = [
  { bg: 'bg-blue-600', light: 'bg-blue-50', border: 'border-blue-100', text: 'text-blue-600' },
  { bg: 'bg-green-600', light: 'bg-green-50', border: 'border-green-100', text: 'text-green-600' },
  { bg: 'bg-orange-600', light: 'bg-orange-50', border: 'border-orange-100', text: 'text-orange-600' },
  { bg: 'bg-purple-600', light: 'bg-purple-50', border: 'border-purple-100', text: 'text-purple-600' },
  { bg: 'bg-teal-600', light: 'bg-teal-50', border: 'border-teal-100', text: 'text-teal-600' },
  { bg: 'bg-rose-600', light: 'bg-rose-50', border: 'border-rose-100', text: 'text-rose-600' },
];

export default function Services() {
  const { t } = useLang();
  const s = t.services;

  const services = [
    { title: s.s1Title, desc: s.s1Desc },
    { title: s.s2Title, desc: s.s2Desc },
    { title: s.s3Title, desc: s.s3Desc },
    { title: s.s4Title, desc: s.s4Desc },
    { title: s.s5Title, desc: s.s5Desc },
    { title: s.s6Title, desc: s.s6Desc },
  ];

  return (
    <section id="services" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="inline-block text-green-600 font-bold text-sm tracking-widest uppercase mb-3">
            {s.label}
          </span>
          <h2 className="text-4xl sm:text-5xl font-black text-gray-900 mb-4">
            {s.title}{' '}
            <span className="text-gradient">{s.titleGreen}</span>
          </h2>
          <div className="section-divider" />
          <p className="text-gray-500 text-lg max-w-xl mx-auto">{s.sub}</p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((svc, i) => {
            const Icon = icons[i];
            const c = colors[i];
            return (
              <div
                key={i}
                className={`bg-white border ${c.border} rounded-2xl p-6 card-hover`}
              >
                <div className={`w-12 h-12 ${c.bg} rounded-xl flex items-center justify-center mb-4 shadow-sm`}>
                  <Icon size={22} className="text-white" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">{svc.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{svc.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
