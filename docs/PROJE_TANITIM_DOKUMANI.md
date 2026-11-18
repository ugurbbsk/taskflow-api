# TASKFLOW — Proje Tanıtım Dokümanı

## 1. Projenin Amacı
**TASKFLOW**, modern yazılım geliştirme ekiplerinin günlük iş akışlarını, proje görevlerini ve ekip üyelerinin sorumluluklarını merkezi bir REST API üzerinden yönetebilmesini amaçlayan bir backend sistemidir. Proje kapsamında Node.js ve Express.js ekosistemi kullanılarak sürdürülebilir, modüler ve genişletilebilir bir RESTful servis mimarisi tasarlanmıştır.

## 2. Proje Senaryosu
Bir yazılım şirketinde yöneticiler ve ekip üyeleri; yeni görevlerin tanımlanması, görevlerin ilgili geliştiricilere atanması, öncelik derecelerinin (`l`, `m`, `h`) belirlenmesi ve görev durumlarının (`pending`, `in-progress`, `completed`) anlık olarak takip edilmesi ihtiyacına sahiptir. Ayrıca gelen tüm API trafiğinin kayıt altına alınması ve hatalı veri girişlerinin engellenmesi sistem güvenilirliği açısından kritik öneme sahiptir.

## 3. Mimari Yapı ve Teknoloji Yığını
- **Çalışma Ortamı:** Node.js
- **Web Çatısı:** Express.js
- **Veri Depolama:** JSON dosya tabanlı kalıcı veri yönetimi
- **Katmanlı Yapı:**
  - `src/server.js`: Ortam değişkenlerinin yüklenmesi ve HTTP sunucusunun başlatılması.
  - `src/app.js`: Express uygulama yapılandırması, yerleşik ve özel ara yazılımların (middleware) bağlanması.
  - `src/routes/`: Kaynak bazlı yönlendirme modülleri (`tasks.js` ve `reports.js`).
  - `src/middleware/`:  giriş verisi doğrulama (`dogrula.js`) katmanları.
  - `src/utils/dosya.js`: Dosya sistemi okuma/yazma soyutlama katmanı.
  - `src/utils/date.js`: Son teslim Tarihi ve Anlık Tarih hesaplama fonksiyonları.

## 4. Veri Modeli 
Her görev kaydı standart bir JSON nesnesi olarak saklanır:
```json
 {
    "id": 3,
    "title": "Proje",
    "description": "Proje hazırlanması.",
    "status": "pending",
    "priority": "h",
    "assignee": "mazlum",
    "created": "16-11-2026-14:22",
    "updated": "16-11-2026-14:26",
    "dueDate": 4
  }
```

## 5. Sunulan Özellikler
1. **Tam Kapsamlı CRUD Operasyonları:** Görev ekleme (`POST`), tüm görevleri listeleme (`GET`), tekil görev detayı görüntüleme (`GET /:id`), görev güncelleme (`PUT` / `PATCH`) ve görev silme (`DELETE`).
2. **Validation Middleware:** Eksik veya geçersiz alanlarla gönderilen istekleri iş mantığına ulaşmadan yakalar ve `400 Bad Request` koduyla açıklayıcı hata listesi döner.
3. **Sorgulama:** Duruma göre filtreleme, önceliğe göre filtreleme, çalışan bazlı görev listeleme, anahtar kelime araması, dinamik sıralama ve sayfalama desteği.
4. **Raporlama Servisleri:** Tamamlanan görevler, bekleyen görevler ve genel sistem istatistiklerini sunan analiz uçları.
