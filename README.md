# TASKFLOW — Görev ve Proje Yönetim Sistemi REST API

**TASKFLOW**, bir yazılım şirketinin ekip içerisindeki görevleri, projeleri ve çalışan sorumluluklarını takip edebilmesi için **Node.js** ve **Express.js** kullanılarak geliştirilmiş RESTful Backend API projesidir.

---

## Proje Klasör Yapısı

```text
taskflow-api/
├── src/                        # Tüm kaynak kodlar
│   ├── app.js                  # Express app tanımı ve middleware yapılandırması
│   ├── server.js               # Sunucuyu başlatır (PORT dinler)
│   ├── routes/                 # Kaynak bazlı yönlendirme dosyaları
│   │   ├── tasks.js            # /tasks CRUD, filtreleme, arama ve sayfalama endpoint'leri
│   │   └── reports.js          # /reports istatistik ve özet rapor endpoint'leri
│   ├── middleware/             # Ortak ara katman yazılımları
│   │   ├── logger.js           # HTTP isteklerini konsola ve log dosyasına kaydeder
│   │   └── dogrula.js          # Görev verileri için doğrulama (validation) kontrolü yapar
│   └── utils/                  # Yardımcı fonksiyonlar
│       └── dosya.js            # JSON dosyası (fs) okuma/yazma ve log işlemleri
        └── date.js             # Son teslim Tarihi ve Anlık Tarih hesaplama fonksiyonları.
├── data/                       # Kalıcı JSON veri dosyaları
│   └── tasks.json              # Görev verilerinin saklandığı JSON dosyası
├── docs/                       # Teslimat dokümanları ve Postman koleksiyonu
│   ├── PROJE_TANITIM_DOKUMANI.md
│   ├── API_DOKUMANTASYONU.md
│   ├── TEST_DOKUMANTASYONU.md
├── .env                        # Ortam değişkenleri (PORT vb.)
├── .env.example                # Örnek ortam değişkenleri şablonu
├── .gitignore                  # Git tarafından izlenmeyecek dosya/klasörler
├── package.json                # Proje bağımlılıkları ve çalıştırma betikleri
└── README.md                   # Proje kurulum ve kullanım rehberi
```

---

## Kurulum ve Çalıştırma (Adım Adım)

### 1. Gereksinimler
- **Node.js** (v18 veya üzeri önerilir)
- **npm** (Node.js ile birlikte gelir)

### 2. Projeyi İndirme ve Klasöre Girme
```bash
git clone <github-repo-linkiniz>
cd taskflow-api
```

### 3. Bağımlılıkları Yükleme
```bash
npm install
```

### 4. Ortam Değişkenlerini Ayarlama
Proje kök dizininde yer alan `.env` dosyasını kontrol edin (gerekirse `.env.example` dosyasından kopyalayabilirsiniz):
```env
PORT=3000
NODE_ENV=development
LOG_TO_FILE=true
```

### 5. Sunucuyu Başlatma
Normal modda başlatmak için:
```bash
npm start
```
Geliştirme modunda (dosya değişikliklerinde otomatik yeniden başlatma ile) çalıştırmak için:
```bash
npm run dev
```

Sunucu başarıyla başladığında konsolda şu mesaj görünür:
```text
====================================================
TASKFLOW REST API sunucusu 3000 portunda çalışıyor.
Adres: http://localhost:3000
====================================================
```

---

## Temel ve Gelişmiş API Endpoint'leri

### Görev Yönetimi (`/tasks`)
| Metot | Endpoint | Açıklama |
| :--- | :--- | :--- |
| `GET` | `/tasks` | Tüm görevleri listeler (`status`, `priority`, `assignee`, `sort`, `page`, `limit` destekler) |
| `GET` | `/tasks/:id` | Belirli bir ID'ye sahip görevin detayını getirir |
| `POST` | `/tasks` | Yeni görev oluşturur (`dogrula.js` doğrulamasından geçer) |
| `PUT` | `/tasks/:id` | Mevcut bir görevin bilgilerini günceller |
| `PATCH` | `/tasks/:id` | Mevcut bir görevi kısmi olarak günceller |
| `DELETE` | `/tasks/:id` | Belirli bir görevi siler |
| `GET` | `/tasks/search?keyword=backend` | Başlık ve açıklamada anahtar kelime arar |
| `GET` | `/tasks/assignee/:assignee` | Belirli bir çalışana atanan görevleri listeler |

### Raporlama Servisleri (`/reports`)
| Metot | Endpoint | Açıklama |
| :--- | :--- | :--- |
| `GET` | `/reports/completed` | Tamamlanan görev sayısını ve listesini döner |
| `GET` | `/reports/pending` | Bekleyen görev sayısını ve listesini döner |
| `GET` | `/reports/summary` | Durum, öncelik ve çalışan bazlı genel sistem özetini döner |

---

## Örnek İstekler

### Yeni Görev Oluşturma (`POST /tasks`)
```json
{
  "title": "Proje",
  "description": "Proje hazırlanması.",
  "priority": "h", //h (high) m (medium) l (low) 
  "assignee": "uğur",
  "dueDate": 9  // şu anki tarihten 9 gün sonrayı alır o görev teslim tarihi olur
}
```

### Görev Güncelleme (`PUT /tasks/1`)
```json
{
  "status": "completed",
  "priority": "medium"
}
```

---
