'use client';

import { useAuth } from '@/hooks/useAuth';
import { ImageUploader } from '@/components/ImageUploader';
import { useEffect } from 'react';
import Link from 'next/link';
import { Leaf, Zap, BarChart3, Shield } from 'lucide-react';

export default function Home() {
  const { user, isGuest } = useAuth();

  useEffect(() => {
    if (!user && !isGuest) {
      window.location.href = '/auth';
    }
  }, [user, isGuest]);

  if (!user && !isGuest) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      {/* Animated background elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 right-10 w-72 h-72 bg-green-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"></div>
        <div className="absolute bottom-20 left-10 w-72 h-72 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"></div>
      </div>

      <main className="max-w-5xl mx-auto px-4 sm:px-6 py-12 relative z-10">
        {/* Header */}
        <div className="text-center mb-12 animate-slide-in-up">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Leaf className="w-10 h-10 text-green-500" />
            <h1 className="text-5xl font-bold bg-gradient-to-r from-green-400 via-blue-400 to-green-500 bg-clip-text text-transparent">
              Buğday Teşhis
            </h1>
            <Leaf className="w-10 h-10 text-blue-400" />
          </div>
          <p className="text-lg text-slate-300">
            Yapay zeka ile bitki hastalıklarını anında tespit edin
          </p>
        </div>

        {/* Main Content Card */}
        <div className="glass rounded-3xl p-8 mb-12 animate-fade-in shadow-2xl border-b border-green-400/20">
          <h2 className="text-3xl font-bold text-white mb-2">Hastalık Teşhisi</h2>
          <p className="text-slate-300 mb-8">
            Buğday bitkisinin fotoğrafını yükleyin ve hastalık durumunu öğrenin
          </p>

          <ImageUploader />

          {/* Info Grid */}
          <div className="grid md:grid-cols-4 gap-4 mt-12">
            <div className="card-glass bg-gradient-to-br from-green-500/10 to-emerald-500/5 border-green-500/30">
              <Shield className="w-8 h-8 text-green-400 mb-3" />
              <h3 className="font-bold text-white mb-2">Güvenli</h3>
              <p className="text-sm text-slate-300">
                Verileriniz korunur
              </p>
            </div>

           <div className="card-glass bg-gradient-to-br from-blue-500/10 to-cyan-500/5 border-blue-500/30">
              <div className="text-4xl mb-2">⚡</div>
              <h3 className="font-bold text-white mb-2">Hızlı</h3>
              <p className="text-sm text-slate-300">
                Saniyeler içinde sonuç
              </p>
            </div>

            <div className="card-glass bg-gradient-to-br from-purple-500/10 to-pink-500/5 border-purple-500/30">
              <div className="text-4xl mb-2">📊</div>
              <h3 className="font-bold text-white mb-2">Doğru</h3>
              <p className="text-sm text-slate-300">
                Yüksek doğruluk oranı
              </p>
            </div>

            <div className="card-glass bg-gradient-to-br from-cyan-500/10 to-teal-500/5 border-cyan-500/30">
              <Leaf className="w-8 h-8 text-cyan-400 mb-3" />
              <h3 className="font-bold text-white mb-2">Etkili</h3>
              <p className="text-sm text-slate-300">
                Gerçek sonuçlar
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}