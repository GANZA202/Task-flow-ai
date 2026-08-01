import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Sparkles, Send, Bot, User as UserIcon, Wand2, Plus, Copy, Check } from 'lucide-react';
import { motion } from 'motion/react';

export const AiChatAssistant: React.FC = () => {
  const { createTask, projects, addToast } = useApp();
  const [messages, setMessages] = useState<
    { id: string; sender: 'ai' | 'user'; text: string; timestamp: string; taskSuggestion?: any }[]
  >([
    {
      id: 'm-1',
      sender: 'ai',
      text: "Hello Sarah! I'm TaskFlow AI, your dedicated project management copilot. How can I help you optimize Sprint 14, draft user stories, or analyze team capacity today?",
      timestamp: '10:00 AM',
    },
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMsg = {
      id: `u-${Date.now()}`,
      sender: 'user' as const,
      text: input,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMsg]);
    const currentInput = input;
    setInput('');
    setIsTyping(true);

    setTimeout(() => {
      let replyText = `I have analyzed "${currentInput}". Based on your active roadmap, I recommend creating a technical deliverable for Sprint 14 to mitigate potential bottle-necks.`;

      let suggestion = undefined;

      if (currentInput.toLowerCase().includes('task') || currentInput.toLowerCase().includes('create')) {
        replyText = `I've generated a recommended task structure based on your request. Click below to add it directly to your active project board!`;
        suggestion = {
          title: `Implement ${currentInput.substring(0, 30)}...`,
          projectId: projects[0]?.id || 'p-1',
          priority: 'high',
          estimatedHours: 8,
        };
      }

      setMessages((prev) => [
        ...prev,
        {
          id: `ai-${Date.now()}`,
          sender: 'ai',
          text: replyText,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          taskSuggestion: suggestion,
        },
      ]);
      setIsTyping(false);
    }, 1000);
  };

  return (
    <div className="flex flex-col h-[680px] rounded-2xl bg-white dark:bg-[#0c0c0e] border border-slate-200 dark:border-white/10 shadow-sm overflow-hidden">
      {/* Header */}
      <div className="p-4 bg-slate-50 dark:bg-slate-800/60 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-indigo-500 to-purple-500 text-white flex items-center justify-center shadow-md">
            <Sparkles className="w-5 h-5 animate-pulse" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100 flex items-center gap-1.5">
              <span>TaskFlow AI Copilot</span>
              <span className="px-2 py-0.5 text-[9px] font-mono font-bold rounded-full bg-indigo-500/10 text-indigo-500 border border-indigo-500/20">
                GPT-4o Powered
              </span>
            </h3>
            <p className="text-[11px] text-slate-400">Contextual assistant with full workspace read access</p>
          </div>
        </div>
      </div>

      {/* Messages Feed */}
      <div className="flex-1 p-4 overflow-y-auto space-y-4">
        {messages.map((m) => (
          <motion.div
            key={m.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className={`flex items-start gap-3 max-w-[85%] ${
              m.sender === 'user' ? 'ml-auto flex-row-reverse' : ''
            }`}
          >
            <div
              className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${
                m.sender === 'user'
                  ? 'bg-indigo-600 text-white'
                  : 'bg-purple-500/10 text-purple-500 border border-purple-500/20'
              }`}
            >
              {m.sender === 'user' ? <UserIcon className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
            </div>

            <div className="space-y-2">
              <div
                className={`p-4 rounded-2xl text-xs leading-relaxed ${
                  m.sender === 'user'
                    ? 'bg-indigo-600 text-white rounded-tr-none'
                    : 'bg-slate-100 dark:bg-slate-800/80 text-slate-800 dark:text-slate-200 rounded-tl-none border border-slate-200/60 dark:border-slate-700/60'
                }`}
              >
                <p>{m.text}</p>
                <span className="block mt-1 text-[9px] opacity-70 text-right font-mono">
                  {m.timestamp}
                </span>
              </div>

              {/* Task Suggestion Card if available */}
              {m.taskSuggestion && (
                <div className="p-3.5 rounded-xl bg-indigo-500/10 border border-indigo-500/30 text-xs space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-indigo-500 flex items-center gap-1">
                      <Wand2 className="w-3.5 h-3.5" />
                      <span>Suggested AI Task</span>
                    </span>
                    <span className="text-[10px] font-mono text-slate-400">Est. 8h</span>
                  </div>
                  <p className="font-semibold text-slate-900 dark:text-slate-100">
                    {m.taskSuggestion.title}
                  </p>
                  <button
                    onClick={() => {
                      createTask({
                        title: m.taskSuggestion.title,
                        description: 'Generated by TaskFlow AI Assistant',
                        status: 'todo',
                        priority: 'high',
                        projectId: projects[0]?.id || 'p-1',
                        projectName: projects[0]?.name || 'TaskFlow',
                        assigneeIds: ['u-1'],
                        dueDate: '2026-08-15',
                        estimatedHours: 8,
                        loggedHours: 0,
                        labels: ['AI Generated'],
                        subtasks: [],
                      });
                      addToast({
                        type: 'success',
                        title: 'Task Created from AI Chat',
                      });
                    }}
                    className="w-full py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-[11px] shadow-sm"
                  >
                    + Add to Active Sprint Board
                  </button>
                </div>
              )}
            </div>
          </motion.div>
        ))}

        {isTyping && (
          <div className="flex items-center gap-2 text-xs text-slate-400 italic">
            <Sparkles className="w-3.5 h-3.5 text-purple-400 animate-spin" />
            <span>TaskFlow AI is processing workspace context...</span>
          </div>
        )}
      </div>

      {/* Input bar */}
      <form onSubmit={handleSend} className="p-3 bg-slate-50 dark:bg-slate-800/60 border-t border-slate-200 dark:border-slate-800 flex gap-2">
        <input
          type="text"
          placeholder="Ask AI to decompose PRD, estimate sprint velocity, or draft tasks..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          className="flex-1 px-4 py-2.5 text-xs rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 focus:outline-none focus:border-indigo-500"
        />
        <button
          type="submit"
          className="px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold flex items-center gap-1.5 shadow-md shadow-indigo-600/30"
        >
          <span>Send</span>
          <Send className="w-3.5 h-3.5" />
        </button>
      </form>
    </div>
  );
};
