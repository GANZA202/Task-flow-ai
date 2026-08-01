import React from 'react';
import { motion } from 'motion/react';
import { Star, Quote } from 'lucide-react';

export const TestimonialsSection: React.FC = () => {
  const testimonials = [
    {
      name: 'Marcus Vance',
      role: 'VP of Engineering at Vercel',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
      content: 'TaskFlow AI replaced Jira and Notion for our entire team. The automated PRD task breakdown saved our team over 15 hours per sprint!',
      stars: 5,
    },
    {
      name: 'Elena Rostova',
      role: 'Lead Product Designer at Stripe',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
      content: 'The glassmorphic dark UI and instant Cmd+K launcher are absolute work of art. Finally, project management software that engineers love using.',
      stars: 5,
    },
    {
      name: 'Aisha Patel',
      role: 'Director of AI Infrastructure at Scale AI',
      avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150&auto=format&fit=crop&q=80',
      content: 'Predictive risk analysis flagged a bottleneck on our SAML migration 3 weeks before it could hit us. Absolutely indispensable tool.',
      stars: 5,
    },
  ];

  return (
    <section className="py-24 bg-slate-900 text-white relative border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs font-mono font-bold tracking-widest text-indigo-400 uppercase">
            Loved by Engineering & Product Leaders
          </span>
          <h2 className="mt-3 text-3xl sm:text-5xl font-black text-slate-100 tracking-tight">
            Trusted by 5,000+ Teams Worldwide
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((item, i) => (
            <motion.div
              key={item.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              className="p-8 rounded-3xl bg-slate-950/70 border border-slate-800 flex flex-col justify-between shadow-xl relative"
            >
              <Quote className="absolute top-6 right-6 w-8 h-8 text-indigo-500/10" />
              <div>
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: item.stars }).map((_, idx) => (
                    <Star key={idx} className="w-4 h-4 text-amber-400 fill-amber-400" />
                  ))}
                </div>
                <p className="text-sm text-slate-300 leading-relaxed italic">
                  "{item.content}"
                </p>
              </div>

              <div className="mt-8 flex items-center gap-3 pt-4 border-t border-slate-800/80">
                <img
                  src={item.avatar}
                  alt={item.name}
                  className="w-10 h-10 rounded-full object-cover ring-2 ring-indigo-500/30"
                />
                <div>
                  <h4 className="text-sm font-bold text-slate-100">{item.name}</h4>
                  <p className="text-xs text-slate-400">{item.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
