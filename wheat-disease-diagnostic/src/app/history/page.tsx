'use client';

import { useAuth } from '@/hooks/useAuth';
import { History } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';

export default function HistoryPage() {
  const { user } = useAuth();
  const router = useRouter();
  const [diagnoses, setDiagnoses] = useState([]);

  useEffect(() => {
    if (!user) {
      router.push('/auth');
      return;
    }

    // Local storage'dan teşhisleri yükle
    const saved = localStorage.getItem(`wheat_diagnoses_${user.id}`);
    if (saved) {
      try {
        setDiagnoses(JSON.parse(saved));
      } catch (e) {
        console.error('Teşhis yükleme hatası:', e);
      }
    }
  }, [user, router]);

  if (!user) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50">
      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
        <h2 className="text-3xl font-bold text-gray-800 mb-8">Teşhis Geçmişi</h2>

        {diagnoses.length === 0 ? (
          <div className="bg-white rounded-lg shadow-lg p-12 text-center">
            <History size={48} className="mx-auto text-gray-400 mb-4" />
            <p className="text-gray-600 text-lg">Henüz teşhis yapılmamış</p>
          </div>
        ) : (
          <div className="grid gap-4">
            {diagnoses.map((diagnosis: any) => (
              <div
                key={diagnosis.id}
                className="bg-white rounded-lg shadow p-6 hover:shadow-lg transition"
              >
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <h3 className="text-lg font-bold text-gray-800 mb-2">
                      {diagnosis.disease === 'Sağlıklı'
                        ? '✓ Sağlıklı Bitki'
                        : '⚠ ' + diagnosis.disease}
                    </h3>
                    <p className="text-gray-600 mb-2">
                      <strong>Dosya:</strong> {diagnosis.imageName}
                    </p>
                    <p className="text-gray-600 mb-2">
                      <strong>Güven:</strong> {(diagnosis.confidence * 100).toFixed(0)}%
                    </p>
                    <p className="text-gray-600">
                      <strong>Tarih:</strong>{' '}
                      {new Date(diagnosis.timestamp).toLocaleString('tr-TR')}
                    </p>
                  </div>
                  <div
                    className={`px-4 py-2 rounded-lg font-semibold ${
                      diagnosis.disease === 'Sağlıklı'
                        ? 'bg-green-100 text-green-700'
                        : 'bg-red-100 text-red-700'
                    }`}
                  >
                    {diagnosis.disease === 'Sağlıklı' ? 'Sağlıklı' : 'Hasta'}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}