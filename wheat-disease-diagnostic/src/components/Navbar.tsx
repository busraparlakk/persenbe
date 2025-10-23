'use client';

import Link from 'next/link';
import { LogOut, History, Settings } from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';

export function Navbar() {
  const { user, isGuest, logout } = useAuth();

  const handleLogout = () => {
    logout();
    window.location.href = '/';
  };

  return (
    <nav className="sticky top-0 z-50 glass border-b border-slate-700/50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4 flex justify-between items-center">
        <Link href="/" className="flex items-center gap-2 text-2xl font-bold bg-gradient-to-r from-green-400 to-blue-400 bg-clip-text text-transparent hover:opacity-80 transition">
          <span>🌾</span>
          <span>Buğday Teşhis</span>
        </Link>

        <div className="flex gap-3 items-center">
          {user && (
            <div className="flex items-center gap-3 px-4 py-2 rounded-lg bg-slate-700/30 border border-slate-600/50">
              <div className="w-8 h-8 rounded-full bg-gradient-to-r from-green-400 to-blue-400 flex items-center justify-center text-white text-sm font-bold">
                {user.name.charAt(0).toUpperCase()}
              </div>
              <span className="text-slate-200 font-medium">{user.name}</span>
            </div>
          )}

          {(user || isGuest) && (
            <>
              {user && (
                 <Link
                href="/history"
                className="flex items-center gap-2 btn-secondary"
              >
                <History size={20} /> Geçmiş
              </Link>
              )}
             <button
                onClick={handleLogout}
                className="flex items-center gap-2 btn-danger"
              >
                <LogOut size={20} /> Çıkış
              </button>
            </>
          )}

          {!user && !isGuest && (
            <Link
              href="/auth"
              className="btn-primary"
            >
              Giriş Yap
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
}