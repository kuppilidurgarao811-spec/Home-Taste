import React, { useState } from 'react';
import { X, Smartphone, ArrowRight, ShieldCheck, Mail, User, MapPin } from 'lucide-react';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLoginSuccess: (userInfo: { name: string; phone: string; role: 'customer' | 'chef' }) => void;
}

export default function AuthModal({ isOpen, onClose, onLoginSuccess }: AuthModalProps) {
  const [step, setStep] = useState<'input' | 'otp'>('input');
  const [role, setRole] = useState<'customer' | 'chef'>('customer');
  const [phone, setPhone] = useState('');
  const [name, setName] = useState('');
  const [otp, setOtp] = useState(['', '', '', '']);
  const [error, setError] = useState('');
  const [info, setInfo] = useState('');

  if (!isOpen) return null;

  const handleSendOtp = (e: React.FormEvent) => {
    e.preventDefault();
    if (!phone || phone.length < 10) {
      setError('Please enter a valid 10-digit mobile number.');
      return;
    }
    if (role === 'chef' && !name) {
      setError('Please enter your full name to register as a chef.');
      return;
    }

    setError('');
    setInfo(`OTP sent successfully to +91 ${phone}. Use "1234" to verify.`);
    setStep('otp');
  };

  const handleOtpChange = (index: number, value: string) => {
    if (isNaN(Number(value))) return;
    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    // Auto focus next input
    if (value !== '' && index < 3) {
      const nextInput = document.getElementById(`otp-${index + 1}`);
      nextInput?.focus();
    }
  };

  const handleVerifyOtp = (e: React.FormEvent) => {
    e.preventDefault();
    const otpString = otp.join('');
    if (otpString !== '1234') {
      setError('Invalid verification code. Please enter "1234" to test login.');
      return;
    }

    // Success
    onLoginSuccess({
      name: name || (role === 'customer' ? 'Food Lover' : 'Home Chef Master'),
      phone,
      role
    });
    // Reset
    setPhone('');
    setName('');
    setOtp(['', '', '', '']);
    setStep('input');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-gray-950/60 backdrop-blur-sm" id="auth-modal-overlay">
      <div
        className="relative w-full max-w-md bg-white rounded-3xl overflow-hidden shadow-2xl border border-gray-100 animate-in zoom-in-95 duration-200"
        id="auth-modal-card"
      >
        {/* Header decoration */}
        <div className="bg-gradient-to-r from-orange-500 to-amber-500 h-2 w-full" />

        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-1.5 rounded-full hover:bg-gray-100 text-gray-400 hover:text-gray-700 transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="p-6 sm:p-8">
          <div className="text-center mb-6">
            <h2 className="text-2xl font-bold text-gray-900 tracking-tight flex items-center justify-center gap-2">
              <span className="text-[#FF6B35]">HomeTaste</span>
            </h2>
            <p className="text-sm text-gray-500 mt-1">
              {step === 'input'
                ? 'Your premium gateway to warm home-cooked delicacies'
                : 'Enter the verification code sent to your mobile'}
            </p>
          </div>

          {step === 'input' ? (
            <form onSubmit={handleSendOtp} className="space-y-4">
              {/* Role Selection */}
              <div className="grid grid-cols-2 gap-2 p-1 bg-gray-50 rounded-xl mb-2">
                <button
                  type="button"
                  onClick={() => {
                    setRole('customer');
                    setError('');
                  }}
                  className={`py-2 px-3 text-xs font-semibold rounded-lg transition-all cursor-pointer ${
                    role === 'customer'
                      ? 'bg-white text-[#FF6B35] shadow-sm'
                      : 'text-gray-500 hover:text-gray-700'
                  }`}
                >
                  Order Food
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setRole('chef');
                    setError('');
                  }}
                  className={`py-2 px-3 text-xs font-semibold rounded-lg transition-all cursor-pointer ${
                    role === 'chef'
                      ? 'bg-white text-[#FF6B35] shadow-sm'
                      : 'text-gray-500 hover:text-gray-700'
                  }`}
                >
                  Become a Chef
                </button>
              </div>

              {/* Chef Name if registering as chef */}
              {role === 'chef' && (
                <div className="space-y-1">
                  <label className="text-xs font-bold text-gray-600 block">Full Name</label>
                  <div className="relative">
                    <User className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g., Chef Priya Sharma"
                      className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#FF6B35]/20 focus:border-[#FF6B35] text-sm"
                      required
                    />
                  </div>
                </div>
              )}

              {/* Mobile Number */}
              <div className="space-y-1">
                <label className="text-xs font-bold text-gray-600 block">Mobile Number (India)</label>
                <div className="relative flex">
                  <span className="flex items-center justify-center bg-gray-50 border border-r-0 border-gray-200 px-3 rounded-l-xl text-sm font-semibold text-gray-500">
                    +91
                  </span>
                  <input
                    type="tel"
                    maxLength={10}
                    value={phone}
                    onChange={(e) => setPhone(e.target.value.replace(/\D/g, ''))}
                    placeholder="98765 43210"
                    className="w-full px-4 py-2.5 rounded-r-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#FF6B35]/20 focus:border-[#FF6B35] text-sm"
                    required
                  />
                </div>
              </div>

              {error && <p className="text-xs font-semibold text-red-600">{error}</p>}

              <button
                type="submit"
                className="w-full bg-[#FF6B35] hover:bg-orange-600 text-white font-semibold py-3 px-4 rounded-xl transition-all cursor-pointer shadow-md hover:shadow-lg flex items-center justify-center gap-2"
              >
                <span>Send OTP Verification</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          ) : (
            <form onSubmit={handleVerifyOtp} className="space-y-5">
              {info && (
                <p className="p-3 bg-orange-50 text-orange-800 text-xs font-medium rounded-xl text-center">
                  {info}
                </p>
              )}

              <div className="flex justify-center gap-3">
                {otp.map((digit, idx) => (
                  <input
                    key={idx}
                    id={`otp-${idx}`}
                    type="text"
                    maxLength={1}
                    value={digit}
                    onChange={(e) => handleOtpChange(idx, e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Backspace' && !digit && idx > 0) {
                        const prevInput = document.getElementById(`otp-${idx - 1}`);
                        prevInput?.focus();
                      }
                    }}
                    className="w-12 h-12 text-center text-xl font-bold rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#FF6B35]/30 focus:border-[#FF6B35]"
                  />
                ))}
              </div>

              {error && <p className="text-xs font-semibold text-red-600 text-center">{error}</p>}

              <div className="space-y-2">
                <button
                  type="submit"
                  className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-semibold py-3 px-4 rounded-xl transition-all cursor-pointer shadow-md flex items-center justify-center gap-2"
                >
                  <ShieldCheck className="w-4 h-4" />
                  <span>Verify OTP</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setStep('input');
                    setError('');
                  }}
                  className="w-full py-2 text-xs font-semibold text-gray-500 hover:text-gray-700 text-center block cursor-pointer"
                >
                  Change Mobile Number
                </button>
              </div>
            </form>
          )}

          {/* Verification terms */}
          <div className="mt-6 pt-4 border-t border-gray-100 flex items-center justify-center gap-2 text-[11px] text-gray-400">
            <Smartphone className="w-3.5 h-3.5 text-emerald-600" />
            <span>Fully compliant with TRAI digital consent norms</span>
          </div>
        </div>
      </div>
    </div>
  );
}
