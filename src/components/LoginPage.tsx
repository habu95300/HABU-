import React, { useState } from 'react';

interface LoginPageProps {
  onLoginSuccess: () => void;
}

const LoginPage: React.FC<LoginPageProps> = ({ onLoginSuccess }) => {
  const [step, setStep] = useState<number>(1);
  const [phone, setPhone] = useState<string>('');
  const [otp, setOtp] = useState<string>('');

  const handlePhoneSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (phone.length >= 10) {
      setStep(2);
    }
  };

  const handleOtpSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (otp.length === 4) {
      // In a real app, you would verify the OTP here.
      // For this preview, any 4-digit OTP is accepted.
      onLoginSuccess();
    }
  };

  const handleOtpChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.replace(/\D/g, '');
    if (value.length <= 4) {
      setOtp(value);
    }
  }

  return (
    <div className="w-full max-w-sm mx-auto bg-gray-800 rounded-2xl shadow-lg p-8 space-y-8 border border-gray-700">
      <div className="text-center">
        <h1 className="text-4xl font-bold text-cyan-400">HABU</h1>
        <p className="text-gray-400 mt-2">Your Remote Control Hub</p>
      </div>

      {step === 1 && (
        <form onSubmit={handlePhoneSubmit} className="space-y-6">
          <div>
            <label htmlFor="phone" className="text-sm font-medium text-gray-300">Contact Number</label>
            <input
              id="phone"
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="+1 (555) 123-4567"
              className="mt-2 w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-cyan-500 transition duration-200"
              required
            />
          </div>
          <button type="submit" className="w-full py-3 px-4 bg-cyan-600 hover:bg-cyan-700 rounded-lg text-white font-semibold transition duration-200 shadow-md">
            Send OTP
          </button>
        </form>
      )}

      {step === 2 && (
        <form onSubmit={handleOtpSubmit} className="space-y-6">
          <div>
            <label htmlFor="otp" className="text-sm font-medium text-gray-300">Enter 4-Digit OTP</label>
             <p className="text-xs text-gray-500 mb-2">An OTP was sent to {phone}. (Preview: enter any 4 digits)</p>
            <input
              id="otp"
              type="text"
              value={otp}
              onChange={handleOtpChange}
              placeholder="1234"
              maxLength={4}
              className="mt-1 w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-cyan-500 transition duration-200 text-center tracking-[1em]"
              required
            />
          </div>
          <button type="submit" className="w-full py-3 px-4 bg-cyan-600 hover:bg-cyan-700 rounded-lg text-white font-semibold transition duration-200 shadow-md">
            Verify & Enter
          </button>
           <button onClick={() => setStep(1)} className="w-full text-center text-sm text-gray-400 hover:text-cyan-400 transition">
             Change Number
           </button>
        </form>
      )}
    </div>
  );
};

export default LoginPage;
