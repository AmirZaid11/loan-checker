'use client';
import { useAuth } from '@/context/AuthContext';
import Link from 'next/link';
import { ArrowRight, ShieldCheck, Zap } from 'lucide-react';

export default function Home() {
  const { user } = useAuth();

  return (
    <div className="max-w-7xl mx-auto flex flex-col items-center justify-center min-h-[80vh] text-center space-y-12">
      <div className="space-y-6 max-w-3xl animate-fade-in-up">
        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-transparent bg-clip-text bg-linear-to-r from-cyan-400 to-blue-600">
          The Future of Loan Approvals
        </h1>
        <p className="text-lg md:text-xl text-slate-300">
          Experience our intelligent expert system that evaluates your eligibility instantly with high precision and tailored feedback.
        </p>
      </div>

      <div className="flex flex-col sm:flex-row gap-6">
        {user ? (
          <>
            <Link href="/apply" className="group relative px-8 py-4 font-bold text-white bg-blue-600 rounded-full overflow-hidden transition-all hover:scale-105 hover:shadow-[0_0_40px_rgba(37,99,235,0.5)]">
              <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-cyan-500 to-blue-600 opacity-0 group-hover:opacity-100 transition-opacity"></div>
              <span className="relative flex items-center gap-2">Start Application <ArrowRight size={20} /></span>
            </Link>
            <Link href="/dashboard" className="px-8 py-4 font-semibold text-white bg-white/10 backdrop-blur-md rounded-full border border-white/20 transition-all hover:bg-white/20 hover:scale-105">
              View My Dashboard
            </Link>
          </>
        ) : (
          <>
            <Link href="/login" className="px-8 py-4 font-bold text-white bg-blue-600 rounded-full transition-all hover:scale-105 hover:shadow-[0_0_40px_rgba(37,99,235,0.5)]">
              Sign In to Apply
            </Link>
            <Link href="/register" className="px-8 py-4 font-semibold text-white bg-white/10 backdrop-blur-md rounded-full border border-white/20 transition-all hover:bg-white/20 hover:scale-105">
              Create an Account
            </Link>
          </>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-16 max-w-4xl">
        <div className="p-8 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-lg shadow-xl text-left space-y-4 transition hover:bg-white/10">
          <div className="p-3 bg-blue-500/20 w-fit rounded-lg"><Zap className="text-blue-400" size={28} /></div>
          <h3 className="text-2xl font-semibold">Lightning Fast</h3>
          <p className="text-slate-400">Our expert system analyzes your parameters in milliseconds, providing an immediate decision.</p>
        </div>
        <div className="p-8 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-lg shadow-xl text-left space-y-4 transition hover:bg-white/10">
          <div className="p-3 bg-cyan-500/20 w-fit rounded-lg"><ShieldCheck className="text-cyan-400" size={28} /></div>
          <h3 className="text-2xl font-semibold">Fair & Transparent</h3>
          <p className="text-slate-400">Receive detailed reasoning for every decision, ensuring complete transparency in our automated process.</p>
        </div>
      </div>
    </div>
  );
}
