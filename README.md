# Kampüs Etkinlikleri - Sprint 10 (Fullstack: Frontend & Backend)

## Proje Yapısı
- **`frontend/`**: React + Vite + TypeScript ile geliştirilmiş kullanıcı arayüzü.
  - Canlı Vercel Adresi: https://ahmetturhanertugrul-frontend.vercel.app/
- **`backend/`**: Node.js + Express + Mongoose + MongoDB + JWT REST API servisi (`http://localhost:3000`).

---

## Kurulum ve Çalıştırma

### 1. Backend (REST API)
```bash
cd backend
npm install
# .env.example dosyasını .env olarak kopyalayıp MONGODB_URI ve JWT_SECRET değerlerini doldurun
npm run seed   # Seed kullanıcısı (hashlenmiş parola) ve 6 örnek etkinlik oluşturur
npm run dev    # Sunucuyu başlatır
```

### 2. Frontend (Kullanıcı Arayüzü)
```bash
cd frontend
npm install
npm run dev
```

---

## Backend REST API Özeti (Sprint 10: Kayıt, Giriş, JWT & Sahiplik)
- `POST /auth/register` ➔ Yeni kullanıcı kaydı (201 / 400 / 409)
- `POST /auth/login` ➔ JWT token ve kullanıcı bilgisi (200 / 401)
- `GET /auth/me` ➔ Token ile mevcut kullanıcı bilgisi (200 / 401)
- `GET /health`, `GET /events`, `GET /events/upcoming`, `GET /events/:id` ➔ Herkese açık
- `POST /events` ➔ Token zorunlu (`owner` token'dan atanır)
- `PATCH /events/:id`, `DELETE /events/:id` ➔ Token ve sahiplik zorunlu (sahip değilse 403)

Postman/Newman Test Koleksiyonu: `backend/requests/kampus-api.json` (`npm test`)

---

## Öğrenci Bilgileri
- **Ad Soyad:** Ahmet Turhan Ertuğrul
- **Öğrenci No:** 2416501029
