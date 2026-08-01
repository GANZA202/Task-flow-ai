import React, { useState, useRef } from 'react';
import { useApp } from '../../context/AppContext';
import { KeyRound, ArrowRight, ShieldCheck, RefreshCw } from 'lucide-react';

export const OtpVerificationForm: React.FC = () => {
  const { setCurrentView, addToast } = useApp();
  const [digits, setDigits] = useState<string[]>(['4', '8', '2', '9', '1', '0']);
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  const handleChange = (index: number, value: string) => {
    if (value.length > 1) value = value[value.length - 1];
    const updated = [...digits];
    updated[index] = value;
    setDigits(updated);

    if (value && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent) => {
    if (e.key === 'Backspace' && !digits[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handleVerify = (e: React.FormEvent) => {
    e.preventDefault();
    const code = digits.join('');
    if (code.length < 6) {
      addToast({
        type: 'warning',
        title: 'Incomplete OTP',
        message: 'Please enter all 6 digits of the verification code.',
      });
      return;
    }

    addToast({
      type: 'success',
      title: 'Identity Verified!',
      message: 'Workspace provisioned successfully. Welcome to TaskFlow AI!',
    });
    setCurrentView('app');
  };

  return (
    <div className="space-y-6">
      <div className="text-center">
        <div className="w-12 h-12 mx-auto mb-3 rounded-2xl bg-indigo-500/10 text-indigo-500 flex items-center justify-center">
          <ShieldCheck className="w-6 h-6" />
        </div>
        <h2 className="text-2xl font-black text-slate-900 dark:text-slate-100">
          Enter 6-Digit Verification Code
        </h2>
        <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
          We sent a secure single-use code to your work email address.
        </p>
      </div>

      <form onSubmit={handleVerify} className="space-y-6">
        <div className="flex items-center justify-center gap-2">
          {digits.map((digit, idx) => (
            <input
              key={idx}
              ref={(el) => (inputRefs.current[idx] = el)}
              type="text"
              maxLength={1}
              value={digit}
              onChange={(e) => handleChange(idx, e.target.value)}
              onKeyDown={(e) => handleKeyDown(idx, e)}
              className="w-11 h-12 sm:w-12 sm:h-14 text-center text-lg font-mono font-bold rounded-xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20"
            />
          ))}
        </div>

        <button
          type="submit"
          className="w-full py-3 px-4 rounded-xl text-xs font-bold text-white bg-indigo-600 hover:bg-indigo-500 shadow-lg shadow-indigo-600/30 flex items-center justify-center gap-2 transition-all"
        >
          <span>Verify & Launch Workspace</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </form>

      <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 pt-2">
        <span>Didn't receive code?</span>
        <button
          onClick={() => {
            addToast({
              type: 'info',
              title: 'New Code Dispatched',
              message: 'Check your inbox for the fresh 6-digit verification code.',
            });
          }}
          className="font-semibold text-indigo-500 hover:underline flex items-center gap-1"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          <span>Resend Code</span>
        </button>
      </div>
    </div>
  );
};
