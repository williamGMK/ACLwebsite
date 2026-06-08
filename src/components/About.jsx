import { Shield, Star, Users, Lightbulb, Eye } from 'lucide-react';
import { useLang } from '../context/LanguageContext';

const valueIcons = [Shield, Star, Users, Lightbulb];
const valueColors = [
  'bg-blue-50 text-blue-600 border-blue-100',
  'bg-amber-50 text-amber-600 border-amber-100',
  'bg-green-50 text-green-600 border-green-100',
  'bg-purple-50 text-purple-600 border-purple-100',
];

export default function About() {
  const { t } = useLang();
  const a = t.about;
  const values = [
    { key: 'val1', desc: 'val1Desc' },
    { key: 'val2', desc: 'val2Desc' },
    { key: 'val3', desc: 'val3Desc' },
    { key: 'val4', desc: 'val4Desc' },
  ];

  return (
    <section id="about" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Left: Text */}
          <div>
            <span className="inline-block text-green-600 font-bold text-sm tracking-widest uppercase mb-3">
              {a.label}
            </span>
            <h2 className="text-4xl sm:text-5xl font-black text-gray-900 leading-tight mb-6">
              {a.title}{' '}
              <span className="text-gradient">{a.titleGreen}</span>
            </h2>
            <div className="section-divider mb-8" style={{ margin: '0 0 2rem' }} />
            <p className="text-gray-600 text-lg leading-relaxed mb-5">{a.body1}</p>
            <p className="text-gray-600 text-lg leading-relaxed mb-8">{a.body2}</p>

            {/* Vision box */}
            <div className="bg-gray-900 rounded-2xl p-6 flex gap-4 items-start">
              <div className="w-10 h-10 bg-green-600 rounded-xl flex items-center justify-center flex-shrink-0 mt-0.5">
                <Eye size={20} className="text-white" />
              </div>
              <div>
                <div className="text-white font-bold mb-2">{a.vision}</div>
                <p className="text-gray-400 text-sm leading-relaxed">{a.visionText}</p>
              </div>
            </div>
          </div>

          {/* Right: Values */}
          <div>
            <h3 className="text-xl font-bold text-gray-900 mb-6">{a.values}</h3>
            <div className="grid sm:grid-cols-2 gap-4">
              {values.map(({ key, desc }, i) => {
                const Icon = valueIcons[i];
                return (
                  <div
                    key={key}
                    className={`border rounded-2xl p-5 card-hover ${valueColors[i]}`}
                  >
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-3 bg-white shadow-sm`}>
                      <Icon size={20} />
                    </div>
                    <h4 className="font-bold text-gray-900 mb-1.5">{a[key]}</h4>
                    <p className="text-gray-600 text-sm leading-relaxed">{a[desc]}</p>
                  </div>
                );
              })}
            </div>

            {/* SARS badge */}
            <div className="mt-6 flex items-center gap-3 bg-green-50 border border-green-200 rounded-xl px-4 py-3">
              <div className="w-8 h-8 bg-green-600 rounded-lg flex items-center justify-center flex-shrink-0">
                <Shield size={16} className="text-white" />
              </div>
              <div>
                <div className="text-green-800 font-semibold text-sm">SARS Registered Business</div>
                <div className="text-green-600 text-xs">South African Revenue Service · Tax Compliant</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
