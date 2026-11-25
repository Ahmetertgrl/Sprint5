# Kampüs Etkinlikleri - Backend (Sprint 9: Tam CRUD - PATCH, DELETE ve Sorgular)

Express, Mongoose ve MongoDB Atlas ile geliştirilmiş tam teşekküllü REST API sunucusu.

## Çalıştırma Komutları

Geliştirme ortamında çalıştırmak için:
```bash
npm install
npm run seed   # Veritabanını 6 örnek etkinlik (2'si geçmiş tarihli) ile sıfırlayıp doldurur
npm run dev    # Sunucuyu izleme modunda başlatır
```

Sunucu varsayılan olarak `http://localhost:3000` adresinde çalışır.

Canlı modda çalıştırmak için:
```bash
npm start
```

## Ortam Değişkenleri (Environment Variables)

Sunucu yapılandırması `.env` dosyasından okunur:
- `PORT`: Dinlenecek port numarası (Varsayılan: `3000`)
- `MONGODB_URI`: MongoDB bağlantı adresi (Atlas veya yerel veritabanı)

Örnek `.env.example`:
```env
PORT=3000
MONGODB_URI=mongodb://127.0.0.1:27017/kampus
```

> **Güvenlik Uyarısı:** Gerçek MongoDB Atlas bağlantı adresi ve kullanıcı bilgileri asla git deposuna commit edilmez. Yalnızca yerel `.env` dosyasında saklanır.

## Tarih Biçimi (GG-AA-YYYY)
- API üzerinden gönderilen ve alınan tüm tarihler `"GG-AA-YYYY"` (örn: `"15-10-2026"`) biçimindedir.
- Veritabanında gerçek Mongoose `Date` tipi olarak saklanır; kronolojik sıralama ve `$gte` sorguları doğru çalışır.

## REST Sözleşmesi

| Method | Endpoint | Amaç | Başarılı | Hata | Durum |
|---|---|---|---|---|---|
| GET | `/health` | Sunucu sağlık kontrolü (`student: "2416501029"`) | 200 | — | çalışıyor |
| GET | `/events?search=&category=` | Etkinlik listesi, başlıkta arama (`?search=`) ve kategori filtresi (`?category=`) | 200 | — | çalışıyor |
| GET | `/events/upcoming` | Bugünden itibaren yaklaşan etkinlikler (tarihe göre sıralı) | 200 | — | çalışıyor |
| GET | `/events/:id` | Belirli bir etkinliğin detayı (Geçersiz veya bulunamayan id: 404) | 200 | 404 | çalışıyor |
| POST | `/events` | Yeni etkinlik oluşturma (Schema doğrulama veya geçersiz tarih: 400) | 201 | 400 | çalışıyor |
| PATCH | `/events/:id` | Etkinliği kısmi güncelleme (`_id` vb. korunan alanlar veya kural ihlali: 400, bulunamazsa: 404) | 200 | 400, 404 | çalışıyor |
| DELETE | `/events/:id` | Etkinliği silme (Bulunamazsa: 404) | 204 | 404 | çalışıyor |

### Durum Kodları (Status Codes)
- **200 OK:** İstek başarılı tamamlandı.
- **201 Created:** Yeni kayıt oluşturuldu.
- **204 No Content:** Kayıt silindi (yanıt gövdesi boştur).
- **400 Bad Request:** Doğrulama hatası (`ValidationError`, `CastError`, korunan alan değiştirme, boş gövde, geçersiz tarih).
- **404 Not Found:** Geçersiz/bulunamayan id veya eşleşmeyen rota (`Route not found` / `Event not found`).
- **500 Internal Server Error:** Sunucu içi hata (`Server error`).

### Hata Yanıt Formatı
```json
{
  "error": {
    "message": "Hata açıklaması"
  }
}
```

## Postman & Newman ile Otomatik Test
Test koleksiyonu `backend/requests/kampus-api.json` dosyası içerisindedir (18 istek, 45 test).

Backend açıkken terminalde testleri koşmak için:
```bash
newman run https://webdersi.vercel.app/test.json
```
Sonuçlar `backend/requests/run-results.json` dosyasında saklanır.

## Öğrenci Bilgileri
- **Öğrenci No:** 2416501029
- **Ad Soyad:** Ahmet Turhan Ertuğrul
