# Kampüs Etkinlikleri - Backend (Sprint 11: Full-Stack & CORS)

Express, Mongoose, bcryptjs ve JWT ile geliştirilmiş REST API sunucusu.

## Çalıştırma Komutları

Geliştirme ortamında çalıştırmak için:
```bash
npm install
npm run seed   # Veritabanındaki etkinlik ve kullanıcıları sıfırlar, seed kullanıcısı ile 6 etkinlik ekler
npm run dev    # Sunucuyu izleme modunda başlatır
```

Sunucu varsayılan olarak `http://localhost:3000` adresinde çalışır.

## Ortam Değişkenleri (Environment Variables)

`.env` dosyasında bulunması gereken ayarlar (bkz: `.env.example`):
- `PORT`: Dinlenecek port numarası (Varsayılan: `3000`)
- `MONGODB_URI`: MongoDB bağlantı adresi
- `JWT_SECRET`: Token imzalamak için uzun rastgele gizli anahtar (zorunlu; tanımlı değilse sunucu başlamaz)
- `JWT_EXPIRES_IN`: Token geçerlilik süresi (Varsayılan: `1h`)
- `CORS_ORIGIN`: İzin verilen frontend adresi (Varsayılan: `http://localhost:5173`)

> **Güvenlik Uyarısı:** `.env` dosyası ve gerçek gizli değerler kesinlikle git deposuna eklenmez.

## REST Sözleşmesi

### Kimlik Doğrulama (Auth)
| Method | Endpoint | Amaç | Başarılı | Hata |
|---|---|---|---|---|
| POST | `/auth/register` | Yeni kullanıcı kaydı (parola bcryptjs ile hashlenir) | 201 | 400, 409 |
| POST | `/auth/login` | Kullanıcı girişi ve JWT token üretimi (`{ token, user }`) | 200 | 400, 401 |
| GET | `/auth/me` | Bearer token sahibinin profil bilgisi (`requireAuth`) | 200 | 401 |

### Etkinlikler (Events)
| Method | Endpoint | Amaç | Yetki | Başarılı | Hata |
|---|---|---|---|---|---|
| GET | `/health` | Sunucu sağlık kontrolü (`student: "2416501029"`) | Herkes | 200 | — |
| GET | `/events?search=&category=` | Etkinlik listesi, arama ve kategori filtresi | Herkes | 200 | — |
| GET | `/events/upcoming` | Bugünden itibaren yaklaşan etkinlikler | Herkes | 200 | — |
| GET | `/events/:id` | Belirli bir etkinliğin detayı | Herkes | 200 | 404 |
| POST | `/events` | Yeni etkinlik oluşturma (`owner` token'dan alınır) | Token (`401`) | 201 | 400, 401 |
| PATCH | `/events/:id` | Etkinliği güncelleme (`owner` değiştirilemez) | Token + Sahip (`401`, `403`) | 200 | 400, 401, 403, 404 |
| DELETE | `/events/:id` | Etkinliği silme | Token + Sahip (`401`, `403`) | 204 | 401, 403, 404 |

## Postman / Newman Testi
Koleksiyon dosyası: `backend/requests/kampus-api.json`

Sunucu açıkken çalıştırmak için:
```bash
npm test
```

## Öğrenci Bilgileri
- **Öğrenci No:** 2416501029
- **Ad Soyad:** Ahmet Turhan Ertuğrul
