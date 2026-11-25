# Kampüs Etkinlikleri - Sprint 9 (Fullstack: Frontend & Backend)

## Proje Yapısı
- **`frontend/`**: React + Vite + TypeScript ile geliştirilmiş kullanıcı arayüzü.
  - Canlı Vercel Adresi: https://ahmetturhanertugrul-frontend.vercel.app/
- **`backend/`**: Node.js + Express + Mongoose + MongoDB REST API servisi (`http://localhost:3000`).

---

## Kurulum ve Çalıştırma

### 1. Backend (REST API)
```bash
cd backend
npm install
npm run seed   # Veritabanını 6 örnek etkinlik (2'si geçmiş tarihli) ile sıfırlayıp doldurur
npm run dev    # Sunucuyu izleme modunda başlatır
```
Sunucu `http://localhost:3000` adresinde dinlemeye başlar.

### 2. Frontend (Kullanıcı Arayüzü)
```bash
cd frontend
npm install
npm run dev
```

---

## Backend REST API Özeti (Sprint 9: Tam CRUD)
- `GET /health` ➔ Sağlık kontrolü (Öğrenci No: `2416501029`)
- `GET /events?search=&category=` ➔ Etkinlik listesi, arama ve filtreleme
- `GET /events/upcoming` ➔ Yaklaşan etkinlikler (tarihe göre sıralı)
- `GET /events/:id` ➔ Tekil etkinlik detayı (404)
- `POST /events` ➔ Yeni etkinlik kaydı (201 / 400)
- `PATCH /events/:id` ➔ Kısmi güncelleme (200 / 400, 404)
- `DELETE /events/:id` ➔ Etkinlik silme (204 / 404)
- `npm run seed` ➔ 6 etkinlik ekler (GG-AA-YYYY tarih formatında)

Masada Kontrol:
```bash
newman run https://webdersi.vercel.app/test.json
```

---

## Öğrenci Bilgileri
- **Ad Soyad:** Ahmet Turhan Ertuğrul
- **Öğrenci No:** 2416501029
