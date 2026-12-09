import React, { useState } from 'react';
import {
  Eye,
  EyeOff,
  FileSearch,
  Globe,
  KeyRound,
  Lock,
  User,
} from 'lucide-react';
import { AuthUser, Language } from '../types';
import { AccountCredential, authenticateUser } from '../data/accounts';

interface LoginPageProps {
  accounts: AccountCredential[];
  lang: Language;
  onLanguageChange: (lang: Language) => void;
  onLoginSuccess: (user: AuthUser) => void;
  onOpenSelfCheck: () => void;
}

export const LoginPage: React.FC<LoginPageProps> = ({
  accounts,
  lang,
  onLanguageChange,
  onLoginSuccess,
  onOpenSelfCheck,
}) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const isId = lang === 'id';

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const user = authenticateUser(username, password, accounts);
    if (!user) {
      setError(
        isId
          ? 'Username atau password salah. Silakan periksa kembali kredensial Anda.'
          : 'Invalid username or password. Please check your credentials and try again.'
      );
      return;
    }
    setError(null);
    onLoginSuccess(user);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50/40 to-indigo-50/50 flex flex-col">
      {/* Top Bar */}
      <header className="flex w-full items-center justify-between px-6 py-4">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 overflow-hidden rounded-xl shadow-sm shadow-blue-600/20">
            <img
              src="/logo.png"
              alt="LiteKai AR"
              className="h-full w-full scale-125 object-cover"
            />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-lg font-extrabold tracking-tight text-slate-900">
                LiteKai AR
              </span>
              <span className="rounded-md bg-blue-100 px-1.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-blue-800">
                AR System
              </span>
            </div>
            <p className="text-xs text-slate-500">
              {isId
                ? 'Sistem Manajemen Kredit & Piutang Usaha'
                : 'Credit & Accounts Receivable Management'}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={onOpenSelfCheck}
            className="inline-flex items-center gap-1.5 rounded-xl border border-blue-200 bg-white px-3.5 py-2 text-xs font-bold text-blue-700 shadow-sm transition-colors hover:bg-blue-50"
          >
            <FileSearch className="h-4 w-4" />
            <span>{isId ? 'Cek Tagihan Sendiri (Pelanggan)' : 'Check My Bill (Customer)'}</span>
          </button>

          <div
            className="inline-flex items-center rounded-lg border border-slate-200 bg-white p-0.5 shadow-sm"
            role="group"
            aria-label="Language switcher"
          >
            <Globe className="ml-2 mr-1 h-3.5 w-3.5 text-slate-400" />
            <button
              type="button"
              onClick={() => onLanguageChange('id')}
              className={`rounded-md px-2.5 py-1 text-xs font-bold transition-all ${
                lang === 'id'
                  ? 'bg-blue-600 text-white'
                  : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              ID
            </button>
            <button
              type="button"
              onClick={() => onLanguageChange('en')}
              className={`rounded-md px-2.5 py-1 text-xs font-bold transition-all ${
                lang === 'en'
                  ? 'bg-blue-600 text-white'
                  : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              EN
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="mx-auto flex w-full max-w-md flex-1 items-center justify-center px-4 py-8 sm:px-6">
        {/* Login Form Card */}
        <section className="w-full rounded-2xl border border-slate-200/90 bg-white p-7 shadow-lg shadow-slate-200/50">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 px-3 py-1 text-xs font-bold text-blue-700">
            <Lock className="h-3.5 w-3.5" />
            <span>{isId ? 'Portal Login Internal' : 'Internal Staff Login'}</span>
          </div>

          <h1 className="mt-3 text-2xl font-extrabold tracking-tight text-slate-900">
            {isId ? 'Masuk ke LiteKai AR' : 'Sign in to LiteKai AR'}
          </h1>
          <p className="mt-1 text-xs leading-relaxed text-slate-500">
            {isId
              ? 'Masuk sebagai Admin atau Manajer / Pemilik Usaha (Super Admin) untuk mengelola piutang, limit kredit, pembayaran, dan laporan.'
              : 'Sign in as an Admin or Manager / Business Owner (Super Admin) to manage receivables, credit limits, payments, and reports.'}
          </p>

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <div>
              <label className="text-xs font-bold text-slate-700">Username</label>
              <div className="relative mt-1.5">
                <User className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder={isId ? 'Masukkan username' : 'Enter username'}
                  className="w-full rounded-xl border border-slate-300 bg-white py-2.5 pl-10 pr-4 text-sm text-slate-900 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                  required
                  autoFocus
                />
              </div>
            </div>

            <div>
              <label className="text-xs font-bold text-slate-700">Password</label>
              <div className="relative mt-1.5">
                <KeyRound className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder={isId ? 'Masukkan password' : 'Enter password'}
                  className="w-full rounded-xl border border-slate-300 bg-white py-2.5 pl-10 pr-10 text-sm text-slate-900 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700"
                  aria-label="Toggle password visibility"
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            {error && (
              <div className="rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs font-semibold text-rose-700">
                {error}
              </div>
            )}

            <button
              type="submit"
              className="w-full rounded-xl bg-blue-600 py-3 text-sm font-bold text-white shadow-md shadow-blue-600/20 transition-colors hover:bg-blue-700"
            >
              {isId ? 'Masuk ke Dashboard' : 'Sign In to Dashboard'}
            </button>
          </form>

          {/* Customer Self-Check Link Box */}
          <div className="mt-6 rounded-xl border border-slate-200 bg-slate-50 p-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <div className="text-xs font-bold text-slate-800">
                  {isId ? 'Pelanggan Kredit?' : 'Credit Customer?'}
                </div>
                <p className="text-[11px] text-slate-500">
                  {isId
                    ? 'Cek sisa tagihan & unduh invoice tanpa login admin.'
                    : 'Check your remaining balance & download invoices without admin login.'}
                </p>
              </div>
              <button
                type="button"
                onClick={onOpenSelfCheck}
                className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-3 py-2 text-xs font-semibold text-white hover:bg-slate-800"
              >
                <FileSearch className="h-3.5 w-3.5" />
                <span>{isId ? 'Cek Tagihan' : 'Check Bill'}</span>
              </button>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};
