import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Check, ArrowRight, Sparkles } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const PricingSection: React.FC = () => {
  const { setCurrentView } = useApp();
  const [isAnnual, setIsAnnual] = useState(true);

  const tiers = [
    {
      name: 'Starter',
      priceMonthly: '$0',
      priceAnnual: '$0',
      description: 'Perfect for small teams and developers getting started with AI task management.',
      features: [
        'Up to 5 Active Projects',
        '100 AI Task Decompositions / mo',
        'Standard Kanban & List Views',
        'Basic Sprint Burndown Charts',
        'Community Support',
      ],
      cta: 'Start Free',
      popular: false,
    },
    {
      name: 'Pro Team',
      priceMonthly: '$19',
      priceAnnual: '$15',
      description: 'Ideal for fast-moving engineering teams needing predictive AI risk & capacity planning.',
      features: [
        'Unlimited Projects & Tasks',
        'Unlimited AI Task Generator & Assistant',
        'Predictive Delay Risk Radar',
        'Autonomous Sprint Planner',
        'Custom Gantt & Timelines',
        'Priority 24/7 Support',
      ],
      cta: 'Start 14-Day Free Trial',
      popular: true,
    },
    {
      name: 'Enterprise',
      priceMonthly: '$49',
      priceAnnual: '$39',
      description: 'For organizations demanding top-tier security, custom AI models, SAML SSO, and audit logs.',
      features: [
        'Everything in Pro Team',
        'SAML 2.0 & Okta SSO Integration',
        'Dedicated Gemini Fine-tuned AI Model',
        'SOC2 Type II Audit Compliance Logs',
        'Custom Role Permissions (RBAC)',
        'Dedicated Success Manager',
      ],
      cta: 'Contact Sales',
      popular: false,
    },
  ];

  return (
    <section id="pricing" className="py-24 bg-slate-950 text-white relative border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs font-mono font-bold tracking-widest text-indigo-400 uppercase">
            Transparent Pricing
          </span>
          <h2 className="mt-3 text-3xl sm:text-5xl font-black text-slate-100 tracking-tight">
            Simple Plans for Every Team Size
          </h2>

          {/* Billing Switch */}
          <div className="mt-8 inline-flex items-center gap-3 p-1.5 rounded-2xl bg-slate-900 border border-slate-800">
            <button
              onClick={() => setIsAnnual(false)}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                !isAnnual ? 'bg-indigo-600 text-white shadow-md' : 'text-slate-400 hover:text-white'
              }`}
            >
              Monthly Billing
            </button>
            <button
              onClick={() => setIsAnnual(true)}
              className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all ${
                isAnnual ? 'bg-indigo-600 text-white shadow-md' : 'text-slate-400 hover:text-white'
              }`}
            >
              <span>Annual Billing</span>
              <span className="px-1.5 py-0.5 text-[9px] font-extrabold rounded bg-emerald-400 text-slate-950">
                SAVE 20%
              </span>
            </button>
          </div>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
          {tiers.map((tier) => (
            <motion.div
              key={tier.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className={`relative rounded-3xl p-8 flex flex-col justify-between transition-all ${
                tier.popular
                  ? 'bg-slate-900 border-2 border-indigo-500 shadow-2xl shadow-indigo-500/20 scale-105 z-10'
                  : 'bg-slate-950/70 border border-slate-800 hover:border-slate-700'
              }`}
            >
              {tier.popular && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-gradient-to-r from-indigo-500 to-purple-500 text-[10px] font-black uppercase tracking-wider text-white shadow-md flex items-center gap-1">
                  <Sparkles className="w-3 h-3" />
                  Most Popular
                </div>
              )}

              <div>
                <h3 className="text-xl font-bold text-slate-100 mb-2">{tier.name}</h3>
                <p className="text-xs text-slate-400 mb-6 leading-relaxed">{tier.description}</p>

                <div className="flex items-baseline gap-1 mb-6">
                  <span className="text-4xl sm:text-5xl font-black text-slate-100">
                    {isAnnual ? tier.priceAnnual : tier.priceMonthly}
                  </span>
                  <span className="text-xs text-slate-400">/ user / month</span>
                </div>

                <div className="space-y-3 pt-6 border-t border-slate-800">
                  <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                    Included Features:
                  </p>
                  {tier.features.map((feat) => (
                    <div key={feat} className="flex items-center gap-3 text-xs text-slate-300">
                      <div className="w-4 h-4 rounded-full bg-indigo-500/10 text-indigo-400 flex items-center justify-center shrink-0">
                        <Check className="w-3 h-3" />
                      </div>
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              <button
                onClick={() => setCurrentView('app')}
                className={`mt-8 w-full py-3.5 px-6 rounded-2xl text-xs font-bold flex items-center justify-center gap-2 transition-all ${
                  tier.popular
                    ? 'bg-indigo-600 hover:bg-indigo-500 text-white shadow-lg shadow-indigo-600/30'
                    : 'bg-slate-800 hover:bg-slate-700 text-slate-200'
                }`}
              >
                <span>{tier.cta}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
