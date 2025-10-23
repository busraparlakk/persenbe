'use client';

import { ChangeEvent, useState } from 'react';
import { Upload, Loader, CheckCircle, AlertCircle, Image as ImageIcon } from 'lucide-react';
import { diagnoseImage } from '@/lib/api-client';
import { DiagnosisResult } from '@/types';
import { DiagnosisCard } from './DiagnosisCard';

export function ImageUploader() {
  const [selectedImage, setSelectedImage] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [diagnosing, setDiagnosing] = useState(false);
  const [lastDiagnosis, setLastDiagnosis] = useState<DiagnosisResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleImageSelect = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file && file.size <= 5 * 1024 * 1024) {
      setSelectedImage(file);
      setError(null);
      const reader = new FileReader();
      reader.onload = (event) => setImagePreview(event.target?.result as string);
      reader.readAsDataURL(file);
    } else {
      setError('Dosya çok büyük (max 5MB)');
    }
  };

  const handleDiagnosis = async () => {
    if (!selectedImage) return;

    setDiagnosing(true);
    setError(null);

    try {
      const formData = new FormData();
      formData.append('file', selectedImage);

      const response = await diagnoseImage(formData);

      if (response.success && response.data) {
        setLastDiagnosis(response.data);
        setSelectedImage(null);
        setImagePreview(null);
      } else {
        setError(response.error || 'Teşhis başarısız oldu');
      }
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Teşhis hatası';
      setError(message);
    } finally {
      setDiagnosing(false);
    }
  };

  return (
    <div className="space-y-8">
      <div className="grid md:grid-cols-2 gap-8">
        {/* Upload Alanı */}
        <div className="animate-fade-in">
          <label className="block text-lg font-semibold text-slate-100 mb-4">
            Fotoğraf Yükleyin
          </label>
         <div className="card-glass border-2 border-dashed border-green-400/50 hover:border-green-400/70 bg-gradient-to-br from-green-500/5 to-emerald-500/5">
            <input
              type="file"
              accept="image/*"
              onChange={handleImageSelect}
              className="hidden"
              id="image-input"
            />
            <label htmlFor="image-input" className="cursor-pointer block">
              <Upload className="mx-auto text-green-400 mb-3" size={48} />
              <p className="text-slate-100 font-semibold text-lg">Fotoğraf seçin</p>
              <p className="text-slate-400 text-sm mt-1">PNG, JPG, GIF (max 5MB)</p>
            </label>
          </div>
        </div>

        {/* Önizleme */}
        <div className="animate-fade-in">
          <label className="block text-lg font-semibold text-slate-100 mb-4">
            Önizleme
          </label>
          {imagePreview ? (
            <div className="w-full h-64 rounded-2xl overflow-hidden border-2 border-green-400/30 glass shadow-lg">
              <img
                src={imagePreview}
                alt="Önizleme"
                className="w-full h-full object-cover"
              />
            </div>
          ) : (
            <div className="w-full h-64 glass rounded-2xl flex items-center justify-center border-2 border-dashed border-slate-500/50">
              <div className="text-center">
                <ImageIcon className="mx-auto text-slate-500 mb-2" size={40} />
                <p className="text-slate-400">Görüntü henüz seçilmedi</p>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Hata Mesajı */}
      {error && (
        <div className="glass rounded-2xl p-4 border-l-4 border-red-500 bg-red-500/10 animate-slide-in-up">
          <div className="flex items-center gap-3">
            <AlertCircle className="text-red-400" size={24} />
            <p className="text-red-300">{error}</p>
          </div>
        </div>
      )}

      {/* Teşhis Butonu */}
      <button
        onClick={handleDiagnosis}
        disabled={!imagePreview || diagnosing}
        className={`w-full py-4 font-bold text-lg flex items-center justify-center gap-2 transition-all duration-300 ${
          !imagePreview || diagnosing
            ? 'btn-disabled bg-slate-600 text-slate-300'
            : 'btn-primary'
        }`}
      >
        {diagnosing ? (
          <>
            <Loader size={24} className="animate-spin" /> Analiz Ediliyor...
          </>
        ) : (
          'Teşhis Yap'
        )}
      </button>

      {/* Sonuç */}
      {lastDiagnosis && (
        <div className="animate-slide-in-up">
          <DiagnosisCard diagnosis={lastDiagnosis} />
        </div>
      )}
    </div>
  );
}