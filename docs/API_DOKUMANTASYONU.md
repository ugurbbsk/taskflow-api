# TASKFLOW — API Dokümantasyonu

**Temel URL:** `http://localhost:3000`  
**İçerik Tipi:** `application/json`

---

## 1. Görev Endpoint'leri (`/tasks`)

### 1.1. Tüm Görevleri Listele
- **Metot ve URL:** `GET /tasks`
- **İsteğe Bağlı Query Parametreleri:**
  - `status`: `pending` | `in-progress` | `completed`
  - `priority`: `l` | `m` | `h`  l (low), m (medium), h (high)  kısaltma yaptım burada
  - `assignee`: Çalışan adı (örn. `musa`)
  - `sort`: `created` | `-created` | `priority` | `-priority`
  - `page` & `limit`: Sayfa numarası ve sayfa başı kayıt adedi (örn. `?page=1&limit=10`)
- **Başarılı Yanıt (`200 OK`):**
```json
{
  "basarili": true,
  "adet": 1,
  "veriler": [
     {
            "id": 9,
            "title": "Proje",
            "description": "Proje hazırlanması.",
            "status": "pending",
            "priority": "h",
            "assignee": "uğur",
            "created": "16-11-2026-14:34",
            "updated": "16-11-2026-14:34",
            "dueDate": "25-11-2026-23:59"
        }
  ]
}
```

### 1.2. Belirli Görevi Getir
- **Metot ve URL:** `GET /tasks/:id`
- **Başarılı Yanıt (`200 OK`):** Görev nesnesini döner.
- **Hata Yanıtı (`404 Not Found`):**
```json
{
  "basarili": false,
  "mesaj": "ID'si "99" olan görev bulunamadı."
}
```

### 1.3. Yeni Görev Oluştur
- **Metot ve URL:** `POST /tasks`
- **Request Body:**
```json
{
  "title": "API dokümantasyonunun yazılması",
  "description": "Tüm endpointler için örnek request ve response yapılarının hazırlanması.",
  "priority": "h",
  "assignee": "uğur",
  "dueDate": 5  // Şuanki zamandan 5 gün sonraki gün son teslim tarihini ifade eder.
}
```
- **Başarılı Yanıt (`201 Created`):** Oluşturulan görev nesnesini döner.
- **Doğrulama Hatası (`400 Bad Request`):**
```json
{
  "basarili": false,
  "mesaj": "Doğrulama hatası: Eksik veya geçersiz veri gönderildi.",
  "hatalar": [
    "title alanı zorunludur ve en az 3 karakterlik bir metin olmalıdır."
  ]
}
```

### 1.4. Görev Güncelle
- **Metot ve URL:** `PUT /tasks/:id` (veya kısmi güncelleme için `PATCH /tasks/:id`)
- **Request Body:**
```json
{
  "status": "completed",
  "priority": "m"
}
```
- **Başarılı Yanıt (`200 OK`):** Güncellenmiş görev nesnesini döner.

### 1.5. Görev Sil
- **Metot ve URL:** `DELETE /tasks/:id`
- **Başarılı Yanıt (`200 OK`):**
```json
{
  "basarili": true,
  "mesaj": "Görev başarıyla silindi.",
  "veri": { "id": "1", "..." : "..." }
}
```

### 1.6. Anahtar Kelime ile Arama
- **Metot ve URL:** `GET /tasks/search?keyword=backend`

### 1.7. Çalışana Göre Listeleme
- **Metot ve URL:** `GET /tasks/assignee/musa`

---

## 2. Rapor Endpoint'leri (`/reports`)

- `GET /reports/completed` — Tamamlanan görev sayısı ve listesi
- `GET /reports/pending` — Bekleyen görev sayısı ve listesi
- `GET /reports/summary` — Toplam görev, tamamlanma oranı, durum/öncelik/çalışan dağılımı
