'use client';

import { AlertCircle, CheckCircle, Lightbulb } from 'lucide-react';
import { DiagnosisResult } from '@/types';

interface DiagnosisCardProps {
  diagnosis: DiagnosisResult;
}

export function DiagnosisCard({ diagnosis }: DiagnosisCardProps) {
  const isHealthy = diagnosis.disease === 'Sağlıklı';
  const confidencePercent = (diagnosis.confidence * 100).toFixed(0);

  return (
    <div className="glass rounded-3xl p-8 border border-slate-600/50 shadow-2xl">
      {/* Header */}
      <div className="flex items-center gap-4 mb-6">
        <div className={`p-4 rounded-full ${isHealthy ? 'bg-green-500/20' : 'bg-red-500/20'}`}>
          {isHealthy ? (
            <CheckCircle className="text-green-400" size={32} />
          ) : (
            <AlertCircle className="text-red-400" size={32} />
          )}
        </div>
        <div>
          <h3 className="text-2xl font-bold text-white">
            {isHealthy ? '✓ Sağlıklı Bitki' : '⚠ ' + diagnosis.disease}
          </h3>
          <p className="text-slate-400">Teşhis Sonucu</p>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 gap-4 mb-6">
        <div className="glass rounded-xl p-4 border border-slate-600/30">
          <p className="text-slate-400 text-sm mb-1">Güven Oranı</p>
          <div className="flex items-center gap-2">
            <span className="text-3xl font-bold bg-gradient-to-r from-green-400 to-blue-400 bg-clip-text text-transparent">
              {confidencePercent}%
            </span>
          </div>
          <div className="mt-2 w-full bg-slate-700/50 rounded-full h-2">
            <div
              className="bg-gradient-to-r from-green-500 to-blue-500 h-2 rounded-full"
              style={{ width: `${confidencePercent}%` }}
            ></div>
          </div>
        </div>

        <div className="glass rounded-xl p-4 border border-slate-600/30">
          <p className="text-slate-400 text-sm mb-1">Dosya Adı</p>
          <p className="text-white font-semibold truncate">
            {diagnosis.imageName}
          </p>
        </div>
      </div>

      {/* Öneriler */}
      <div className="bg-gradient-to-r from-blue-500/10 to-purple-500/10 rounded-2xl p-6 border border-slate-600/30">
        <div className="flex items-start gap-3">
          <Lightbulb className="text-yellow-400 mt-1" size={24} />
          <div>
            <h4 className="font-bold text-white mb-2">Öneriler</h4>
            <p className="text-slate-300 leading-relaxed">
              {diagnosis.recommendations}
            </p>
          </div>
        </div>
      </div>

      {/* Tarih */}
      <p className="text-slate-500 text-sm mt-6 text-right">
        {new Date(diagnosis.timestamp).toLocaleString('tr-TR')}
      </p>
    </div>
  );
}