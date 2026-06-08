import { MessageCircle, Search, CheckCircle, Package, Home } from 'lucide-react';
import { useLang } from '../context/LanguageContext';

const stepIcons = [MessageCircle, Search, CheckCircle, Package, Home];

export default function HowItWorks() {
  const { t } = useLang();
  const h = t.howItWorks;

  const steps = [
    { title: h.step1, desc: h.step1Desc },
    { title: h.step2, desc: h.step2Desc },
    { title: h.step3, desc: h.step3Desc },
    { title: h.step4, desc: h.step4Desc },
    { title: h.step5, desc: h.step5Desc },
  ];

  return (
    <section id="how-it-works" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="inline-block text-green-600 font-bold text-sm tracking-widest uppercase mb-3">
            {h.label}
          </span>
          <h2 className="text-4xl sm:text-5xl font-black text-gray-900 mb-4">
            {h.title}{' '}
            <span className="text-gradient">{h.titleGreen}</span>
          </h2>
          <div className="section-divider" />
          <p className="text-gray-500 text-lg max-w-xl mx-auto">{h.sub}</p>
        </div>

        {/* Desktop timeline */}
        <div className="hidden lg:block relative">
          {/* Connector line */}
          <div className="absolute top-8 left-[10%] right-[10%] h-0.5 bg-gradient-to-r from-green-200 via-green-400 to-green-200" />

          <div className="grid grid-cols-5 gap-6">
            {steps.map((step, i) => {
              const Icon = stepIcons[i];
              return (
                <div key={i} className="relative flex flex-col items-center text-center">
                  <div className="relative z-10 w-16 h-16 bg-green-600 rounded-2xl flex items-center justify-center shadow-lg shadow-green-200 mb-4">
                    <Icon size={26} className="text-white" />
                    <span className="absolute -top-2 -right-2 w-6 h-6 bg-gray-900 text-white text-xs font-bold rounded-full flex items-center justify-center">
                      {i + 1}
                    </span>
                  </div>
                  <h3 className="font-bold text-gray-900 text-sm mb-2">{step.title}</h3>
                  <p className="text-gray-500 text-xs leading-relaxed">{step.desc}</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Mobile steps */}
        <div className="lg:hidden space-y-4">
          {steps.map((step, i) => {
            const Icon = stepIcons[i];
            return (
              <div key={i} className="flex gap-4 items-start bg-gray-50 rounded-2xl p-5">
                <div className="w-12 h-12 bg-green-600 rounded-xl flex items-center justify-center flex-shrink-0 shadow-sm relative">
                  <Icon size={20} className="text-white" />
                  <span className="absolute -top-1.5 -right-1.5 w-5 h-5 bg-gray-900 text-white text-xs font-bold rounded-full flex items-center justify-center">
                    {i + 1}
                  </span>
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 mb-1">{step.title}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed">{step.desc}</p>
                </div>
              </div>
            );
          })}
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <a
            href="#contact"
            className="inline-flex items-center gap-2 px-8 py-4 bg-green-600 hover:bg-green-700 text-white font-bold rounded-xl transition-all shadow-lg shadow-green-200 hover:-translate-y-0.5"
          >
            <MessageCircle size={18} />
            Start Your Order Now
          </a>
        </div>
      </div>
    </section>
  );
}
