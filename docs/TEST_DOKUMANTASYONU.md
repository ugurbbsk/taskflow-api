# TASKFLOW — API Test Dokümantasyonu

**Proje Adı:** TASKFLOW — Görev ve Proje Yönetim Sistemi REST API  
**Test Ortamı:** `http://localhost:3000` (Node.js & Express.js)  
**Test Aracı:** Postman  
**Test Tarihi:** 18.11.2026  

---

## 1. Test Özeti Tablosu

| Test ID | Test Senaryosu | HTTP Metodu ve Endpoint | Beklenen / Alınan Durum | Sonuç |
| :--- | :--- | :--- | :--- | :--- |
| **TC-01** | Tüm Görevleri Listeleme | `GET /tasks` | `200 OK` | Başarılı |
| **TC-02** | Yeni Görev Oluşturma | `POST /tasks` | `201 Created` | Başarılı |
| **TC-03** | Belirli Görev Detayını Getirme | `GET /tasks/6` | `200 OK` | Başarılı |
| **TC-04** | Görev Bilgilerini Güncelleme | `PUT /tasks/6` | `200 OK` | Başarılı |
| **TC-05** | Görev Silme | `DELETE /tasks/6` | `200 OK` | Başarılı |
| **TC-06** | Eksik Veri ile Doğrulama Testi | `POST /tasks` (Boş Body) | `400 Bad Request` | Başarılı |
| **TC-07** | Duruma Göre Filtreleme | `GET /tasks?status=pending` | `200 OK` | Başarılı |
| **TC-08** | Anahtar Kelime ile Görev Arama | `GET /tasks/search?keyword=proje` | `200 OK` | Başarılı |
| **TC-09** | Çalışan Bazlı Görev Listeleme | `GET /tasks/assignee/uğur` | `200 OK` | Başarılı |
| **TC-10** | Genel Sistem Özeti Raporu | `GET /reports/summary` | `200 OK` | Başarılı |

---

## 2. Detaylı Test Senaryoları ve Postman Ekran Görüntüleri

### TC-01: Tüm Görevleri Listeleme
* **Amaç:** Sistemde kayıtlı tüm görevlerin listelenmesini doğrulamak.
* **İstek:** `GET http://localhost:3000/tasks`
* **Durum Kodu:** `200 OK`
* **Gözlemlenen Sonuç:** `"basarili": true` ve `"adet": 9` bilgisiyle birlikte `tasks.json` içerisindeki tüm görev kayıtları (`id: 1`, `id: 2`, `id: 3` vb.) başarıyla listelenmiştir.

![TC-01 Tüm Görevleri Listeleme](./screenshots/gorevListeleme.png)

---

### TC-02: Yeni Görev Oluşturma (Create)
* **Amaç:** Geçerli görev verileri gönderildiğinde yeni görev kaydı oluşturulmasını ve son teslim tarihinin (`dueDate`) otomatik hesaplanmasını test etmek.
* **İstek:** `POST http://localhost:3000/tasks`
* **Gönderilen Veri (Request Body):**
```json
{
  "title": "Proje",
  "description": "Proje hazırlanması.",
  "status": "pending",
  "priority": "h",
  "assignee": "uğur",
  "dueDate": 4
}
```
* **Durum Kodu:** `201 Created`
* **Gözlemlenen Sonuç:** `"mesaj": "Yeni görev başarıyla oluşturuldu."` yanıtı alınmış; `"id": 10`, `"created": "18-11-2026-15:27"` ve `"dueDate": "22-11-2026-23:59"` alanlarıyla yeni kayıt oluşturulmuştur.

![TC-02 Yeni Görev Oluşturma](./screenshots/gorevOlusturma.png)

---

### TC-03: Belirli Görev Detayını Getirme (Read One)
* **Amaç:** ID parametresi (`6`) verilerek tekil görev detayının görüntülenmesini doğrulamak.
* **İstek:** `GET http://localhost:3000/tasks/6`
* **Durum Kodu:** `200 OK`
* **Gözlemlenen Sonuç:** `"basarili": true` ile `id: 6` numaralı görevin detayları (`"assignee": "haso"`, `"priority": "h"`, `"dueDate": "25-11-2026-23:59"`) döndürülmüştür.

![TC-03 Belirli Görev Detayı](./screenshots/idGorevDetay.png)

---

### TC-04: Görev Bilgilerini Güncelleme (Update)
* **Amaç:** Mevcut bir görevin öncelik (`priority`) ve atanan kişi (`assignee`) bilgilerinin güncellenmesini ve `updated` zaman damgasının yenilenmesini doğrulamak.
* **İstek:** `PUT http://localhost:3000/tasks/6`
* **Gönderilen Veri (Request Body):**
```json
{
  "title": "Proje",
  "description": "Proje hazırlanması.",
  "status": "pending",
  "priority": "l",
  "assignee": "uğur aydın"
}
```
* **Durum Kodu:** `200 OK`
* **Gözlemlenen Sonuç:** `"mesaj": "Görev başarıyla güncellendi."` mesajıyla birlikte görevin önceliği `"l"`, atanan kişi `"uğur aydın"` ve güncellenme tarihi `"18-11-2026-15:29"` olarak kaydedilmiştir.

![TC-04 Görev Güncelleme](./screenshots/gorevGuncelleme.png)

---

### TC-05: Görev Silme (Delete)
* **Amaç:** Belirtilen ID'ye (`6`) sahip görevin sistemden kalıcı olarak silinmesini doğrulamak.
* **İstek:** `DELETE http://localhost:3000/tasks/6`
* **Durum Kodu:** `200 OK`
* **Gözlemlenen Sonuç:** `"basarili": true` ve `"mesaj": "Görev başarıyla silindi."` yanıtı ile silinen `id: 6` numaralı kaydın bilgileri döndürülmüştür.

![TC-05 Görev Silme](./screenshots/gorevSilme.png)

---

### TC-06: Eksik Veri ile Doğrulama Testi (Validation Middleware)
* **Amaç:** Zorunlu alanlar (`title`, `description`, `priority`, `assignee`) gönderilmediğinde doğrulama katmanının isteği reddetmesini test etmek.
* **İstek:** `POST http://localhost:3000/tasks` (Boş JSON Body)
* **Durum Kodu:** `400 Bad Request`
* **Gözlemlenen Sonuç:** `"basarili": false`, `"mesaj": "Doğrulama hatası: Eksik veya geçersiz veri gönderildi."` yanıtı ve 4 zorunlu alana ait açıklayıcı hata listesi dönmüştür.

![TC-06 Validation Middleware Hata Testi](./screenshots/hataTesti.png)

---

### TC-07: Duruma Göre Filtreleme
* **Amaç:** Query parametresi (`status=pending`) ile görevlerin durum bilgisine göre filtrelenmesini test etmek.
* **İstek:** `GET http://localhost:3000/tasks?status=pending`
* **Durum Kodu:** `200 OK`
* **Gözlemlenen Sonuç:** Yalnızca `"status": "pending"` değerine sahip görevler (`id: 9`, `id: 10` vb.) filtrelenerek döndürülmüştür.

![TC-07 Duruma Göre Filtreleme](./screenshots/filtreleme.png)

---

### TC-08: Anahtar Kelime ile Görev Arama
* **Amaç:** `keyword` sorgu parametresiyle görev başlığı ve açıklamasında arama yapılmasını test etmek.
* **İstek:** `GET http://localhost:3000/tasks/search?keyword=proje`
* **Durum Kodu:** `200 OK`
* **Gözlemlenen Sonuç:** `"basarili": true`, `"arananKelime": "proje"` ve `"adet": 9` bilgisiyle eşleşen görevler listelenmiştir.

![TC-08 Anahtar Kelime Arama](./screenshots/keyword.png)

---

### TC-09: Çalışan Bazlı Görev Listeleme
* **Amaç:** Belirli bir çalışana (`uğur`) atanmış görevlerin listelenmesini doğrulamak.
* **İstek:** `GET http://localhost:3000/tasks/assignee/uğur`
* **Durum Kodu:** `200 OK`
* **Gözlemlenen Sonuç:** `"basarili": true`, `"atananKisi": "uğur"` ve `"adet": 1` bilgisiyle ilgili çalışana ait `id: 10` numaralı görev getirilmiştir.

![TC-09 Çalışan Bazlı Listeleme](./screenshots/calisanListeleme.png)

---

### TC-10: Genel Sistem Özeti Raporu
* **Amaç:** Sistemdeki toplam görev sayısını, tamamlanma oranını, durum, öncelik ve çalışan bazlı dağılım istatistiklerini doğrulamak.
* **İstek:** `GET http://localhost:3000/reports/summary`
* **Durum Kodu:** `200 OK`
* **Gözlemlenen Sonuç:** `"toplamGorev": 9`, `"tamamlanmaOrani": "%0.0"`, `durumDagilimi` (`pending: 9`), `oncelikDagilimi` (`h: 9`) ve `calisanBazliDagilim` (`haso: 1, mazlum: 4, kazo: 1, kemo: 1, vedo: 1, uğur: 1`) rapor verileri eksiksiz dönmüştür.

![TC-10 Genel Sistem Özeti Raporu](./screenshots/ozetRaporu.png)