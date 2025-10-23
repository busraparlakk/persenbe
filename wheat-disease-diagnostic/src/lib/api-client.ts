import axios from 'axios';
import { ApiResponse, DiagnosisResult } from '@/types';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000/api';

// API istemcisini oluştur
const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Teşhis yap
export async function diagnoseImage(
  formData: FormData
): Promise<ApiResponse<DiagnosisResult>> {
  try {
    const response = await axios.post<ApiResponse<DiagnosisResult>>(
      `${API_BASE_URL}/diagnose`,
      formData,
      {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      }
    );
    return response.data;
  } catch (error) {
    console.error('Teşhis hatası:', error);
    throw error;
  }
}

// Kullanıcı giriş
export async function loginUser(email: string, password: string) {
  try {
    const response = await apiClient.post('/auth/login', { email, password });
    return response.data;
  } catch (error) {
    console.error('Giriş hatası:', error);
    throw error;
  }
}

// Kullanıcı kayıt
export async function registerUser(name: string, email: string, password: string) {
  try {
    const response = await apiClient.post('/auth/register', { name, email, password });
    return response.data;
  } catch (error) {
    console.error('Kayıt hatası:', error);
    throw error;
  }
}

// Geçmiş teşhisleri getir
export async function getDiagnoses(userId: string) {
  try {
    const response = await apiClient.get(`/diagnoses/${userId}`);
    return response.data;
  } catch (error) {
    console.error('Geçmiş alma hatası:', error);
    throw error;
  }
}

export default apiClient;