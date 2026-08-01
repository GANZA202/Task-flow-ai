import React from 'react';
import { useApp } from '../../context/AppContext';
import { Zap, Github, Twitter, Linkedin, ArrowRight } from 'lucide-react';

export const LandingFooter: React.FC = () => {
  const { setCurrentView } = useApp();

  return (
    <footer className="bg-slate-950 text-slate-400 border-t border-slate-800 pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-10 pb-12 border-b border-slate-800">
          {/* Brand Info */}
          <div className="md:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-500 via-purple-500 to-pink-500 flex items-center justify-center shadow-lg shadow-indigo-500/30">
                <Zap className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-black text-white tracking-tight flex items-center gap-2">
                TaskFlow <span className="text-indigo-400 font-mono text-sm">AI</span>
              </span>
            </div>
            <p className="text-xs text-slate-400 max-w-sm leading-relaxed">
              TaskFlow AI is the autonomous project management & team collaboration platform built for high-velocity engineering, design, and AI product teams.
            </p>

            {/* Newsletter */}
            <div className="pt-2">
              <p className="text-xs font-bold text-slate-200 mb-2">Subscribe to AI Product Updates</p>
              <div className="flex gap-2 max-w-sm">
                <input
                  type="email"
                  placeholder="enter your email..."
                  className="w-full px-3.5 py-2 text-xs rounded-xl bg-slate-900 border border-slate-800 text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500"
                />
                <button
                  onClick={() => alert('Thank you for subscribing to TaskFlow AI updates!')}
                  className="px-4 py-2 text-xs font-bold text-white bg-indigo-600 hover:bg-indigo-500 rounded-xl transition-colors shrink-0"
                >
                  Join
                </button>
              </div>
            </div>
          </div>

          {/* Product Links */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-200 mb-4">Product</h4>
            <ul className="space-y-2.5 text-xs">
              <li>
                <button onClick={() => setCurrentView('app')} className="hover:text-white transition-colors">
                  AI Task Generator
                </button>
              </li>
              <li>
                <button onClick={() => setCurrentView('app')} className="hover:text-white transition-colors">
                  Kanban Boards
                </button>
              </li>
              <li>
                <button onClick={() => setCurrentView('app')} className="hover:text-white transition-colors">
                  Gantt Timelines
                </button>
              </li>
              <li>
                <button onClick={() => setCurrentView('app')} className="hover:text-white transition-colors">
                  Predictive Risk Radar
                </button>
              </li>
            </ul>
          </div>

          {/* Resources Links */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-200 mb-4">Resources</h4>
            <ul className="space-y-2.5 text-xs">
              <li><a href="#demo" className="hover:text-white transition-colors">Documentation</a></li>
              <li><a href="#demo" className="hover:text-white transition-colors">API References</a></li>
              <li><a href="#pricing" className="hover:text-white transition-colors">Security & SOC2</a></li>
              <li><a href="#faq" className="hover:text-white transition-colors">System Status</a></li>
            </ul>
          </div>

          {/* Company Links */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-200 mb-4">Company</h4>
            <ul className="space-y-2.5 text-xs">
              <li><a href="#features" className="hover:text-white transition-colors">About Us</a></li>
              <li><a href="#pricing" className="hover:text-white transition-colors">Careers (Hiring!)</a></li>
              <li><a href="#faq" className="hover:text-white transition-colors">Privacy Policy</a></li>
              <li><a href="#faq" className="hover:text-white transition-colors">Terms of Service</a></li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-wrap items-center justify-between gap-4 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} TaskFlow AI Inc. All rights reserved.</p>

          <div className="flex items-center gap-4">
            <a href="#" className="p-2 rounded-lg bg-slate-900 text-slate-400 hover:text-white transition-colors">
              <Twitter className="w-4 h-4" />
            </a>
            <a href="#" className="p-2 rounded-lg bg-slate-900 text-slate-400 hover:text-white transition-colors">
              <Github className="w-4 h-4" />
            </a>
            <a href="#" className="p-2 rounded-lg bg-slate-900 text-slate-400 hover:text-white transition-colors">
              <Linkedin className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
