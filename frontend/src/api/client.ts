import axios from "axios";

export const TOKEN_STORAGE_KEY = "token";

export const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
});

apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem(TOKEN_STORAGE_KEY);
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export function getErrorMessage(err: unknown): string {
  if (axios.isAxiosError(err)) {
    if (!err.response) {
      return "Sunucuya ulaşılamadı.";
    }
    const status = err.response.status;
    if (status === 401) return "Giriş yapmalısınız.";
    if (status === 403) return "Bu etkinlik size ait değil.";
    if (status === 404) return "Kayıt bulunamadı.";

    const serverMsg = (err.response.data as { error?: { message?: string } } | undefined)?.error?.message;
    if (serverMsg) return serverMsg;
  }
  return err instanceof Error ? err.message : "Beklenmeyen bir hata oluştu.";
}
