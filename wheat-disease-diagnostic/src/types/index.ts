// Kullanıcı tipi
export interface User {
  id: string;
  email: string;
  name: string;
  createdAt: Date;
}

// Teşhis sonucu tipi
export interface DiagnosisResult {
  id: string;
  userId?: string;
  disease: string;
  confidence: number;
  recommendations: string;
  imageName: string;
  timestamp: Date;
}

// API Response tipi
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

// Hastalık türleri
export const DISEASES = {
  HEALTHY: 'Sağlıklı',
  SEPTORIA: 'Septoria Tritici Blotch',
  FUSARIUM: 'Fusarium Blight',
  RUST: 'Rust',
} as const;

export type DiseaseType = typeof DISEASES[keyof typeof DISEASES];