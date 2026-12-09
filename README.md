# Kampüs Etkinlikleri - Sprint 11 (Full-Stack: Frontend & Backend Bağlantısı)

## Proje Yapısı
- **`frontend/`**: React + Vite + TypeScript + Axios ile geliştirilmiş, backend REST API'ye bağlı kullanıcı arayüzü (`http://localhost:5173`).
  - Canlı Vercel Adresi: https://ahmetturhanertugrul-frontend.vercel.app/
- **`backend/`**: Node.js + Express + Mongoose + MongoDB + JWT REST API servisi (`http://localhost:3000`).

---

## Kurulum ve Çalıştırma

### 1. Backend (REST API)
```bash
cd backend
npm install
# .env.example dosyasını .env olarak kopyalayıp MONGODB_URI, JWT_SECRET ve CORS_ORIGIN değerlerini doldurun
npm run seed   # Seed kullanıcısı (hashlenmiş parola) ve 6 örnek etkinlik oluşturur
npm run dev    # Sunucuyu http://localhost:3000 adresinde başlatır
```

### 2. Frontend (Kullanıcı Arayüzü)
```bash
cd frontend
npm install
# .env.example dosyasını .env olarak kopyalayıp VITE_API_BASE_URL=http://localhost:3000 ayarını yapın
npm run dev    # Arayüzü http://localhost:5173 adresinde başlatır
```

---

## Sprint 11 Özellikleri (Full-Stack Entegrasyon)
- **Ortak Axios İstemcisi (`frontend/src/api/client.ts`)**: `VITE_API_BASE_URL` üzerinden API'ye bağlanır, interceptor ile `localStorage` içindeki JWT token'ı otomatik `Authorization: Bearer ...` başlığına ekler.
- **Gerçek API Veri Akışı**: Sahte veri (`src/data`) kaldırıldı; ana sayfa `/events/upcoming`, etkinlikler sayfası `/events?search=&category=`, detay sayfası `/events/:id` üzerinden beslenir.
- **Üç Durum Yönetimi**: Veri yüklenirken `"Yükleniyor..."`, liste boşken `"Henüz etkinlik yok."`, ağ/sunucu veya 404/403 hatalarında anlaşılır mesajlar gösterilir.
- **Oturum ve Korumalı Rotalar (`AuthContext`, `ProtectedRoute`)**: Kayıt, giriş, sayfa yenilemede `/auth/me` ile oturum koruma, menüde kullanıcı adı + Çıkış ve yalnızca etkinlik sahibine Düzenle/Sil yetkisi.
- **CORS Kısıtlaması**: Backend `CORS_ORIGIN` ortam değişkeni ile yalnızca tanımlı frontend adresine izin verir.

---

## Öğrenci Bilgileri
- **Ad Soyad:** Ahmet Turhan Ertuğrul
- **Öğrenci No:** 2416501029
