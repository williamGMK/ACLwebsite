import { User, Building2, TrendingUp } from 'lucide-react';
import { useLang } from '../context/LanguageContext';

const cardConfig = [
  { icon: User,       from: 'from-blue-500',   to: 'to-blue-700',   stat: '60+', statLabel: 'Individual clients' },
  { icon: Building2,  from: 'from-green-500',  to: 'to-green-700',  stat: '20+', statLabel: 'Business clients' },
  { icon: TrendingUp, from: 'from-purple-500', to: 'to-purple-700', stat: '∞',   statLabel: 'Growth potential' },
];

export default function Audience() {
  const { t } = useLang();
  const a = t.audience;
  const cards = [
    { title: a.a1Title, desc: a.a1Desc },
    { title: a.a2Title, desc: a.a2Desc },
    { title: a.a3Title, desc: a.a3Desc },
  ];

  return (
    <section id="audience" className="py-24 bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="inline-block text-green-400 font-bold text-sm tracking-widest uppercase mb-3">{a.label}</span>
          <h2 className="text-4xl sm:text-5xl font-black text-white mb-4">
            {a.title} <span className="text-green-400">{a.titleGreen}</span>
          </h2>
          <div className="section-divider" />
          <p className="text-gray-400 text-lg max-w-xl mx-auto">{a.sub}</p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {cards.map(({ title, desc }, i) => {
            const { icon: Icon, from, to, stat, statLabel } = cardConfig[i];
            return (
              <div key={i} className="bg-gray-800 border border-gray-700 rounded-2xl overflow-hidden group hover:border-green-600/50 transition-all card-hover">
                {/* Image / gradient header */}
                <div className={`h-44 bg-gradient-to-br ${from} ${to} flex items-center justify-center`}>
                  <Icon size={52} className="text-white/40" />
                </div>
                <div className="p-6">
                  <div className={`w-12 h-12 bg-gradient-to-br ${from} ${to} rounded-xl flex items-center justify-center mb-4 shadow-lg group-hover:scale-110 transition-transform`}>
                    <Icon size={24} className="text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-3">{title}</h3>
                  <p className="text-gray-400 text-sm leading-relaxed mb-5">{desc}</p>
                  <div className="border-t border-gray-700 pt-4 flex items-end gap-2">
                    <span className="text-3xl font-black text-green-400">{stat}</span>
                    <span className="text-gray-500 text-sm pb-0.5">{statLabel}</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
