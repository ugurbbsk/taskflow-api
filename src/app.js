const express = require('express');
const tasksRouter = require('./routes/tasks');
const reportsRouter = require('./routes/reports');

const app = express();

// Yerleşik JSON ve URL-encoded body ayrıştırıcı middleware'ler
app.use(express.json());
app.use(express.urlencoded({ extended: true }));



// Ana karşılama ve sağlık kontrolü endpoint'i
app.get('/', (req, res) => {
  res.status(200).json({
    basarili: true,
    uygulama: 'TASKFLOW API',
    versiyon: '1.0.0',
    durum: 'Çalışıyor',
    endpointler: {
      gorevler: '/tasks',
      gorevArama: '/tasks/search?keyword=backend',
      kullaniciGorevleri: '/tasks/assignee/ugur',
      raporlar: {
        tamamlananlar: '/reports/completed',
        bekleyenler: '/reports/pending',
        genelOzet: '/reports/summary'
      }
    }
  });
});

// Kaynak bazlı yönlendirmeler (Routing)
app.use('/tasks', tasksRouter);
app.use('/reports', reportsRouter);

// Tanımsız rotalar için 404 Not Found middleware'i
app.use((req, res) => {
  res.status(404).json({
    basarili: false,
    mesaj: `İstenen endpoint bulunamadı: ${req.method} ${req.originalUrl}`
  });
});

// Merkezi Hata Yakalama Middleware'i
app.use((err, req, res, next) => {
  console.error('Sunucu Hatası:', err);
  res.status(err.status || 500).json({
    basarili: false,
    mesaj: 'Sunucu tarafında beklenmeyen bir hata oluştu.',
    hata: process.env.NODE_ENV === 'development' ? err.message : undefined
  });
});

module.exports = app;
