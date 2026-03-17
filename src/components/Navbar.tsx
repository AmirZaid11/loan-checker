'use client';
import Link from 'next/link';
import { useAuth } from '@/context/AuthContext';
import { Activity, ShieldCheck, LayoutDashboard } from 'lucide-react';

export default function Navbar() {
  const { user, logout } = useAuth();

  return (
    <nav className="sticky top-0 z-50 w-full transition-all duration-300">
      <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-3xl border-b border-white/5 shadow-2xl"></div>
      
      {/* Top subtle glow */}
      <div className="absolute h-[1px] w-full top-0 bg-linear-to-r from-transparent via-blue-500/50 to-transparent"></div>

      <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
        <div className="flex h-24 items-center justify-between">
          
          {/* Logo Section */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="relative flex items-center justify-center w-12 h-12 rounded-2xl bg-linear-to-br from-blue-500 to-indigo-600 shadow-[0_0_20px_rgba(59,130,246,0.5)] transition-transform duration-300 group-hover:scale-105 group-hover:rotate-3">
              <ShieldCheck className="text-white relative z-10" size={24} />
              <div className="absolute inset-0 bg-white/20 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity"></div>
            </div>
            <div className="flex flex-col">
              <span className="text-2xl font-extrabold tracking-tight text-white flex items-center gap-1">
                Loan<span className="text-transparent bg-clip-text bg-linear-to-r from-blue-400 to-cyan-300">Expert</span>
              </span>
              <span className="text-xs font-semibold text-blue-400/80 tracking-widest uppercase">Intelligent System</span>
            </div>
          </Link>

          {/* Nav Links */}
          <div className="hidden md:flex items-center gap-8">
            {user ? (
              <>
                <Link href="/dashboard" className="text-sm font-bold text-slate-300 hover:text-white transition-colors flex items-center gap-2 group">
                  <LayoutDashboard size={18} className="group-hover:-translate-y-1 transition-transform text-blue-400" />
                  Dashboard
                </Link>
                <Link href="/apply" className="text-sm font-bold text-slate-300 hover:text-white transition-colors flex items-center gap-2 group">
                  <Activity size={18} className="group-hover:-translate-y-1 transition-transform text-cyan-400" />
                  Apply
                </Link>
                <div className="h-8 w-px bg-slate-700/50 mx-2"></div>
                <div className="flex items-center gap-4">
                  <span className="text-sm text-slate-400 hidden sm:block">Hello, {user.username}</span>
                  <button onClick={logout} className="px-5 py-2 text-sm font-semibold border border-red-500/50 text-red-400 hover:bg-red-500/10 rounded-full transition-all">
                    Sign Out
                  </button>
                </div>
              </>
            ) : (
              <>
                <Link href="/login" className="text-sm font-medium text-slate-300 hover:text-white transition-colors">
                  Sign In
                </Link>
                <Link href="/register" className="px-6 py-2.5 text-sm font-semibold bg-white text-slate-900 rounded-full hover:bg-slate-200 hover:scale-105 transition-all shadow-[0_0_20px_rgba(255,255,255,0.2)]">
                  Get Started
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
