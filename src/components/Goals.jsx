import { MapPin, Globe2, Truck } from 'lucide-react';
import { useLang } from '../context/LanguageContext';

const milestones = [
  { year: '2025', key: 'milestone2025', done: true },
  { year: '2026', key: 'milestone2026', done: true },
  { year: '2027', key: 'milestone2027', done: true },
  { year: '2028', key: 'milestone2028', done: false },
  { year: '2030', key: 'milestone2030', done: false, future: true },
];

export default function Goals() {
  const { t } = useLang();
  const g = t.goals;

  const goals = [
    { icon: MapPin, title: g.goal1, desc: g.goal1Desc, color: 'bg-blue-600' },
    { icon: Globe2, title: g.goal2, desc: g.goal2Desc, color: 'bg-green-600' },
    { icon: Truck, title: g.goal3, desc: g.goal3Desc, color: 'bg-purple-600' },
  ];

  return (
    <section id="goals" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="inline-block text-green-600 font-bold text-sm tracking-widest uppercase mb-3">
            {g.label}
          </span>
          <h2 className="text-4xl sm:text-5xl font-black text-gray-900 mb-4">
            {g.title}{' '}
            <span className="text-gradient">{g.titleGreen}</span>
          </h2>
          <div className="section-divider" />
          <p className="text-gray-500 text-lg max-w-xl mx-auto">{g.sub}</p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Timeline */}
          <div>
            <h3 className="text-lg font-bold text-gray-900 mb-8">Company Timeline</h3>
            <div className="relative">
              <div className="absolute left-5 top-0 bottom-0 w-0.5 bg-gray-200" />
              <div className="space-y-6">
                {milestones.map((m, i) => (
                  <div key={i} className="relative flex gap-4 items-start pl-14">
                    {/* Node */}
                    <div
                      className={`absolute left-0 w-10 h-10 rounded-full flex items-center justify-center text-xs font-bold shadow-md z-10 ${
                        m.future
                          ? 'bg-gradient-to-br from-green-600 to-green-700 text-white ring-4 ring-green-100'
                          : m.done
                          ? 'bg-gray-900 text-white'
                          : 'bg-white border-2 border-gray-300 text-gray-500'
                      }`}
                    >
                      {m.year.slice(2)}
                    </div>
                    <div className={`flex-1 rounded-xl p-4 ${m.future ? 'bg-green-50 border border-green-200' : 'bg-gray-50'}`}>
                      <div className={`text-sm font-bold mb-1 ${m.future ? 'text-green-700' : 'text-gray-900'}`}>
                        {m.year} {m.future && '🚀'}
                      </div>
                      <p className="text-gray-600 text-sm leading-relaxed">{g[m.key]}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Goals */}
          <div>
            <h3 className="text-lg font-bold text-gray-900 mb-8">Strategic Goals</h3>
            <div className="space-y-4">
              {goals.map((goal, i) => {
                const Icon = goal.icon;
                return (
                  <div key={i} className="flex gap-4 items-start bg-gray-50 rounded-2xl p-5 card-hover border border-gray-100">
                    <div className={`w-12 h-12 ${goal.color} rounded-xl flex items-center justify-center flex-shrink-0 shadow-sm`}>
                      <Icon size={22} className="text-white" />
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-900 mb-1.5">{goal.title}</h4>
                      <p className="text-gray-500 text-sm leading-relaxed">{goal.desc}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
