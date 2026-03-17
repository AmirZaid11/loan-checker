'use client';
import { useEffect, useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import { useRouter } from 'next/navigation';
import api from '@/lib/api';
import { CheckCircle2, Ban, Clock, FileText, ArrowRight } from 'lucide-react';
import Link from 'next/link';

export default function Dashboard() {
  const { user } = useAuth();
  const router = useRouter();
  const [applications, setApplications] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showAcceptDialog, setShowAcceptDialog] = useState(false);
  const [selectedAppId, setSelectedAppId] = useState<number | null>(null);
  const [clearanceCodes, setClearanceCodes] = useState<Record<number, string>>({});
  const [actionLoading, setActionLoading] = useState<number | null>(null);

  const fetchApplications = async () => {
    try {
      const { data } = await api.get('applications/');
      setApplications(data);
    } catch (err: any) {
      setError('Failed to load applications.');
    } finally {
      setLoading(false);
    }
  };

  const handleAction = async (appId: number, actionType: string, payload: any = {}) => {
    setActionLoading(appId);
    try {
      await api.post(`applications/${appId}/action/${actionType}/`, payload);
      await fetchApplications();
      if (actionType === 'accept_offer') {
        setShowAcceptDialog(false);
      }
    } catch (err: any) {
      alert(err.response?.data?.error || 'Action failed');
    } finally {
      setActionLoading(null);
    }
  };

  const handleAppealDecision = () => {
    alert("Contact the bank");
  };

  useEffect(() => {
    if (!user) {
      return;
    }
    if (user) {
      fetchApplications();
    }
  }, [user]);

  if (!user) {
    return (
      <div className="flex items-center justify-center min-h-[60vh] text-center">
        <h2 className="text-2xl font-bold bg-clip-text text-transparent bg-linear-to-r from-red-400 to-pink-600">You must be logged in to view your dashboard.</h2>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto mt-12 space-y-10">
      <div className="flex flex-col sm:flex-row justify-between items-center bg-slate-800/40 backdrop-blur-xl border border-white/10 p-8 rounded-3xl shadow-[0_0_60px_rgba(0,0,0,0.6)]">
        <div>
          <h1 className="text-4xl font-extrabold text-white mb-2">My Applications</h1>
          <p className="text-slate-400">Welcome back, {user.username}! Here is the history of your loan applications.</p>
        </div>
        <Link href="/apply" className="mt-6 sm:mt-0 flex items-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-500 rounded-xl font-bold transition shadow-[0_0_20px_rgba(37,99,235,0.4)]">
          <FileText size={20}/> New Application
        </Link>
      </div>

      {loading ? (
        <div className="text-center py-20 text-slate-400 animate-pulse font-medium text-xl">Loading records...</div>
      ) : error ? (
        <div className="p-4 text-red-200 bg-red-500/10 border border-red-500/20 rounded-xl text-center">{error}</div>
      ) : applications.length === 0 ? (
        <div className="text-center py-20 bg-slate-800/20 border border-white/5 rounded-3xl backdrop-blur-md">
          <FileText size={48} className="mx-auto text-slate-500 mb-4" />
          <h3 className="text-xl font-semibold text-slate-300">No applications found.</h3>
          <p className="text-slate-500 mt-2">Start your first evaluation process to see results here.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {applications.map((app: any) => (
            <div key={app.id} className="bg-slate-800/40 backdrop-blur-lg border border-white/10 p-6 rounded-2xl hover:bg-slate-800/60 transition shadow-lg flex flex-col justify-between">
              <div className="flex flex-col h-full">
                <div className="flex justify-between items-start mb-4">
                  <div className="flex-1 w-0 pr-4">
                    <span className="text-xs text-slate-500 font-mono bg-slate-900 px-3 py-1 rounded-full border border-slate-700">APP-#{app.id.toString().padStart(4, '0')}</span>
                    <h3 className="text-3xl font-bold text-white mt-3 truncate" title={`Ksh ${parseFloat(app.loan_amount).toLocaleString()}`}>Ksh {parseFloat(app.loan_amount).toLocaleString()}</h3>
                  </div>
                  <div className="shrink-0">
                    {app.status === 'Approved' && <CheckCircle2 size={36} className="text-green-500 shadow-[0_0_20px_rgba(34,197,94,0.3)] bg-green-500/10 rounded-full" />}
                    {app.status === 'Processing' && <Clock size={36} className="text-blue-500 shadow-[0_0_20px_rgba(59,130,246,0.3)] bg-blue-500/10 rounded-full" />}
                    {app.status === 'Credited' && <CheckCircle2 size={36} className="text-emerald-400 shadow-[0_0_20px_rgba(16,185,129,0.3)] bg-emerald-500/10 rounded-full" />}
                    {app.status === 'Cleared' && <CheckCircle2 size={36} className="text-indigo-400 shadow-[0_0_20px_rgba(99,102,241,0.3)] bg-indigo-500/10 rounded-full" />}
                    {app.status === 'Conditional' && <Clock size={36} className="text-yellow-500 shadow-[0_0_20px_rgba(234,179,8,0.3)] bg-yellow-500/10 rounded-full" />}
                    {app.status === 'Rejected' && <Ban size={36} className="text-red-500 shadow-[0_0_20px_rgba(239,68,68,0.3)] bg-red-500/10 rounded-full" />}
                  </div>
                </div>

                <div className="flex gap-4 mb-4">
                  <div className="text-xs text-slate-400"><span className="block text-slate-500">Score</span> <span className={`${app.score_percentage > 70 ? 'text-green-400' : app.score_percentage >= 50 ? 'text-yellow-400' : 'text-red-400'} font-bold text-base`}>{app.score_percentage}%</span></div>
                  <div className="text-xs text-slate-400"><span className="block text-slate-500">Status</span> <span className="font-semibold text-slate-300">{app.status}</span></div>
                  <div className="text-xs text-slate-400"><span className="block text-slate-500">Date</span> <span className="text-slate-300">{new Date(app.created_at).toLocaleDateString()}</span></div>
                </div>

                <div className="mt-4 p-4 bg-slate-900/50 rounded-xl border border-white/5 grow">
                  <p className="text-sm text-slate-300 leading-relaxed max-h-32 overflow-y-auto pr-2 custom-scrollbar">{app.reasoning}</p>
                </div>

                <div className="mt-4 pt-4 border-t border-white/10 flex justify-end gap-3 flex-wrap">
                  {app.status === 'Processing' && (
                    <button 
                      onClick={() => handleAction(app.id, 'simulate_process')}
                      disabled={actionLoading === app.id}
                      className="px-4 py-2 flex items-center gap-2 text-sm font-semibold bg-purple-600 hover:bg-purple-500 text-white rounded-lg transition-all shadow-[0_0_15px_rgba(147,51,234,0.4)]">
                      Simulate Processing Completion
                    </button>
                  )}
                  {app.status === 'Credited' && (
                    <div className="flex w-full gap-2 mt-2">
                       <input 
                         type="text" 
                         placeholder="Clearance Code" 
                         value={clearanceCodes[app.id] || ''}
                         onChange={(e) => setClearanceCodes({...clearanceCodes, [app.id]: e.target.value})}
                         className="flex-1 bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 outline-none text-white"
                       />
                       <button 
                         onClick={() => handleAction(app.id, 'clear_loan', { code: clearanceCodes[app.id] })}
                         disabled={actionLoading === app.id || !clearanceCodes[app.id]}
                         className="px-4 py-2 flex items-center gap-2 text-sm font-semibold bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg transition-all shadow-md shrink-0 disabled:opacity-50">
                         Clear Loan
                       </button>
                    </div>
                  )}

                  {app.status === 'Rejected' && (
                    <button onClick={handleAppealDecision} className="px-4 py-2 flex items-center gap-2 text-sm font-semibold bg-slate-900/80 border border-slate-700 text-slate-300 hover:text-white hover:bg-slate-800 rounded-lg transition-all">Appeal Decision</button>
                  )}
                  {app.status === 'Approved' && (
                    <button 
                      onClick={() => { setSelectedAppId(app.id); setShowAcceptDialog(true); }}
                      className="px-4 py-2 flex items-center gap-2 text-sm font-semibold bg-green-600 hover:bg-green-500 text-white rounded-lg transition-all shadow-[0_0_15px_rgba(34,197,94,0.4)]">Accept Offer <ArrowRight size={16}/></button>
                  )}
                  {app.status === 'Conditional' && (
                    <button className="px-4 py-2 flex items-center gap-2 text-sm font-semibold bg-yellow-600 hover:bg-yellow-500 text-white rounded-lg transition-all shadow-[0_0_15px_rgba(234,179,8,0.3)]">Provide Details <ArrowRight size={16}/></button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {showAcceptDialog && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-fade-in">
          <div className="bg-slate-800 border border-slate-700 rounded-2xl p-8 max-w-md w-full shadow-[0_0_50px_rgba(0,0,0,0.5)]">
            <h3 className="text-xl font-bold text-white mb-4 text-center">LOAN APPLICATION RECEIVED, PROCESSING ONGOING.</h3>
            <p className="text-slate-300 text-center mb-8">YOU WILL RECEIVE CONFIRMATION SOON.</p>
            <div className="flex justify-center">
              <button 
                onClick={() => selectedAppId && handleAction(selectedAppId, 'accept_offer')}
                disabled={actionLoading === selectedAppId}
                className="px-8 py-3 bg-blue-600 hover:bg-blue-500 text-white rounded-xl font-bold transition-all shadow-[0_0_20px_rgba(37,99,235,0.4)]"
              >
                Close {"&"} Continue
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
