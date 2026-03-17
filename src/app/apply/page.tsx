'use client';
import { useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import { useRouter } from 'next/navigation';
import api from '@/lib/api';
import { CheckCircle2, ChevronRight, Ban, Clock, AlertCircle } from 'lucide-react';

export default function Apply() {
  const { user } = useAuth();
  const router = useRouter();
  
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [result, setResult] = useState<any>(null);

  const [formData, setFormData] = useState({
    id_number: '',
    phone_number: '',
    age: '',
    monthly_income: '',
    existing_debts: '',
    employment_status: 'Employed',
    active_loans_count: '0',
    crb_listed: 'false',
    credit_score: '700',
    loan_amount: ''
  });

  const handleChange = (e: any) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const submitApplication = async () => {
    setLoading(true);
    setError('');
    try {
      const { data } = await api.post('applications/submit/', {
        id_number: formData.id_number,
        phone_number: formData.phone_number,
        age: parseInt(formData.age),
        monthly_income: parseFloat(formData.monthly_income),
        existing_debts: parseFloat(formData.existing_debts),
        active_loans_count: parseInt(formData.active_loans_count),
        crb_listed: formData.crb_listed === 'true',
        employment_status: formData.employment_status,
        credit_score: parseInt(formData.credit_score),
        loan_amount: parseFloat(formData.loan_amount)
      });
      setResult(data);
    } catch (err: any) {
      setError('Failed to submit application. Please check your inputs.');
    } finally {
      setLoading(false);
    }
  };

  if (!user) {
    return (
      <div className="flex items-center justify-center min-h-[60vh] text-center">
        <h2 className="text-2xl font-bold bg-clip-text text-transparent bg-linear-to-r from-red-400 to-pink-600">You must be logged in to apply.</h2>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto mt-12 pb-20">
      
      {!result ? (
        <div className="bg-slate-800/40 backdrop-blur-xl border border-white/10 p-8 rounded-3xl shadow-[0_0_60px_rgba(0,0,0,0.6)]">
          <h2 className="text-3xl font-extrabold mb-8 text-transparent bg-clip-text bg-linear-to-r from-blue-400 to-indigo-500">
            Loan Application (Step {step} of 3)
          </h2>
          
          {error && <div className="mb-6 p-4 text-red-200 bg-red-500/10 border border-red-500/20 rounded-xl flex items-center gap-3"><AlertCircle size={20}/> {error}</div>}

          <div className="h-2 w-full bg-slate-700/50 rounded-full mb-10 overflow-hidden">
            <div className="h-full bg-linear-to-r from-cyan-400 to-blue-600 transition-all duration-500 ease-out" style={{ width: `${(step / 3) * 100}%` }}></div>
          </div>

          <div className="space-y-6">
            {step === 1 && (
              <div className="space-y-6 animate-fade-in">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-slate-300 mb-2 font-medium ml-1">National ID Number (8 Digits)</label>
                    <input type="text" maxLength={8} name="id_number" value={formData.id_number} onChange={handleChange} className="w-full bg-slate-900/50 border border-slate-700 rounded-xl p-4 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition" placeholder="e.g. 12345678" />
                  </div>
                  <div>
                    <label className="block text-slate-300 mb-2 font-medium ml-1">Phone Number</label>
                    <input type="tel" name="phone_number" value={formData.phone_number} onChange={handleChange} className="w-full bg-slate-900/50 border border-slate-700 rounded-xl p-4 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition" placeholder="e.g. 0712345678" />
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-slate-300 mb-2 font-medium ml-1">Age</label>
                    <input type="number" name="age" value={formData.age} onChange={handleChange} className="w-full bg-slate-900/50 border border-slate-700 rounded-xl p-4 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition" placeholder="e.g. 30" />
                  </div>
                  <div>
                    <label className="block text-slate-300 mb-2 font-medium ml-1">Monthly Income (Ksh)</label>
                    <input type="number" name="monthly_income" value={formData.monthly_income} onChange={handleChange} className="w-full bg-slate-900/50 border border-slate-700 rounded-xl p-4 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition" placeholder="e.g. 50000" />
                  </div>
                </div>
                <div>
                  <label className="block text-slate-300 mb-2 font-medium ml-1">Existing Debts (Monthly Ksh)</label>
                  <input type="number" name="existing_debts" value={formData.existing_debts} onChange={handleChange} className="w-full bg-slate-900/50 border border-slate-700 rounded-xl p-4 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition" placeholder="e.g. 10000" />
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="space-y-6 animate-fade-in">
                <div>
                  <label className="block text-slate-300 mb-2 font-medium ml-1">Employment Status</label>
                  <select name="employment_status" value={formData.employment_status} onChange={handleChange} className="w-full bg-slate-900/50 border border-slate-700 rounded-xl p-4 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition appearance-none">
                    <option value="Employed">Employed</option>
                    <option value="Self-Employed">Self-Employed</option>
                    <option value="Unemployed">Unemployed</option>
                  </select>
                </div>
                <div>
                  <label className="block text-slate-300 mb-2 font-medium ml-1">Number of Active Loans</label>
                  <input type="number" name="active_loans_count" value={formData.active_loans_count} onChange={handleChange} className="w-full bg-slate-900/50 border border-slate-700 rounded-xl p-4 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition" placeholder="e.g. 0" />
                </div>
                <div>
                  <label className="block text-slate-300 mb-2 font-medium ml-1">Listed on CRB for Defaults?</label>
                  <select name="crb_listed" value={formData.crb_listed} onChange={handleChange} className="w-full bg-slate-900/50 border border-slate-700 rounded-xl p-4 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition appearance-none">
                    <option value="false">No, I am clear</option>
                    <option value="true">Yes, I have an active default</option>
                  </select>
                </div>
                <div>
                  <label className="block text-slate-300 mb-2 font-medium ml-1">Estimated Credit Score</label>
                  <input type="range" min="300" max="850" name="credit_score" value={formData.credit_score} onChange={handleChange} className="w-full accent-blue-500 h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer" />
                  <div className="text-right mt-2 font-bold text-blue-400 text-lg">{formData.credit_score}</div>
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="space-y-6 animate-fade-in">
                <div>
                  <label className="block text-slate-300 mb-2 font-medium ml-1">Requested Loan Amount (Ksh)</label>
                  <input type="number" name="loan_amount" value={formData.loan_amount} onChange={handleChange} className="w-full bg-slate-900/50 border border-slate-700 rounded-xl p-4 text-2xl font-bold focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition text-green-400" placeholder="e.g. 20000" />
                </div>
              </div>
            )}
          </div>

          <div className="mt-10 flex justify-between">
            {step > 1 ? (
              <button onClick={() => setStep(step - 1)} className="px-6 py-3 rounded-xl border border-white/20 hover:bg-white/5 transition font-medium">Back</button>
            ) : <div></div>}

            {step < 3 ? (
              <button 
                onClick={() => setStep(step + 1)} 
                className="flex items-center gap-2 px-8 py-3 bg-blue-600 hover:bg-blue-500 text-white rounded-xl font-bold transition shadow-[0_0_20px_rgba(37,99,235,0.4)] disabled:opacity-50"
                disabled={step === 1 && (!formData.monthly_income || !formData.existing_debts || !formData.age || !formData.id_number || !formData.phone_number)}
              >
                Continue <ChevronRight size={20}/>
              </button>
            ) : (
              <button 
                onClick={submitApplication} 
                disabled={loading || !formData.loan_amount}
                className="flex items-center gap-2 px-10 py-3 bg-linear-to-r from-green-500 to-emerald-600 hover:scale-105 text-white rounded-xl font-bold transition shadow-[0_0_30px_rgba(16,185,129,0.5)] disabled:opacity-50"
              >
                {loading ? 'Processing...' : 'Submit Application'}
              </button>
            )}
          </div>
        </div>
      ) : (
        <div className="bg-slate-800/40 backdrop-blur-xl border border-white/10 p-8 rounded-3xl shadow-[0_0_60px_rgba(0,0,0,0.6)] animate-fade-in text-center space-y-6">
          {result.status === 'Approved' && (
            <div className="p-4 bg-green-500/20 rounded-full w-fit mx-auto shadow-[0_0_40px_rgba(34,197,94,0.4)]">
              <CheckCircle2 size={64} className="text-green-400" />
            </div>
          )}
          {result.status === 'Conditional' && (
            <div className="p-4 bg-yellow-500/20 rounded-full w-fit mx-auto shadow-[0_0_40px_rgba(234,179,8,0.4)]">
              <Clock size={64} className="text-yellow-400" />
            </div>
          )}
          {result.status === 'Rejected' && (
            <div className="p-4 bg-red-500/20 rounded-full w-fit mx-auto shadow-[0_0_40px_rgba(239,68,68,0.4)]">
              <Ban size={64} className="text-red-400" />
            </div>
          )}
          
          <h2 className="text-4xl font-extrabold">{result.status}</h2>
          <div className="inline-block px-6 py-2 bg-slate-900/80 rounded-full border border-slate-700 text-xl font-mono text-cyan-400 shadow-inner">
            Score: {result.score_percentage}%
          </div>
          
          <div className="text-left bg-slate-900/50 p-6 rounded-2xl border border-white/5 mt-6 space-y-3">
            <h3 className="font-bold text-slate-300 uppercase tracking-wider text-sm">Detailed Reasoning</h3>
            <ul className="space-y-2">
              {result.reasoning.split('. ').map((res: string, idx: number) => {
                if(!res.trim()) return null;
                return (
                  <li key={idx} className="flex gap-3 text-slate-300">
                    <span className="text-blue-500 mt-1">•</span>
                    <span>{res.trim()}{res.endsWith('.')?'':'.'}</span>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="pt-8">
            <button onClick={() => router.push('/dashboard')} className="px-8 py-3 bg-white/10 hover:bg-white/20 font-semibold rounded-full border border-white/20 transition">
              Go to Dashboard
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
