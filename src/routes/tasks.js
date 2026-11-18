const express = require('express');
const router = express.Router();
const { verileriOku, verileriYaz } = require('../utils/dosya');
const { gorevOlusturmaDogrula, gorevGuncellemeDogrula } = require('../middleware/dogrula');
const { anlikTarih } = require('../utils/date');
const { sonTeslimTarihi } = require('../utils/date');


/**
 * 1. Görev Arama 
 * GET /tasks/search?keyword=backend
 */
router.get('/search', async (req, res, next) => {
  try {
    const { keyword } = req.query;

    if (!keyword || !keyword.trim()) {
      return res.status(400).json({
        basarili: false,
        mesaj: 'Arama yapmak için "keyword" sorgu parametresi gereklidir. Örn: /tasks/search?keyword=proje'
      });
    }

    const aranan = keyword.trim().toLowerCase();
    const gorevler = await verileriOku();

    const sonuclar = gorevler.filter(
      (gorev) =>
        gorev.title.toLowerCase().includes(aranan) ||
        gorev.description.toLowerCase().includes(aranan)
    );

    res.status(200).json({
      basarili: true,
      arananKelime: keyword.trim(),
      adet: sonuclar.length,
      veriler: sonuclar
    });
  } catch (err) {
    next(err);
  }
});

/**
 * 2. Kullanıcı Bazlı Listeleme 
 * GET /tasks/assignee/:assignee (Örn: /tasks/assignee/uğur)
 */
router.get('/assignee/:assignee', async (req, res, next) => {
  try {
    const arananKisi = req.params.assignee.trim().toLowerCase();
    const gorevler = await verileriOku();

    const kullaniciGorevleri = gorevler.filter(
      (gorev) => gorev.assignee.toLowerCase() === arananKisi
    );

    res.status(200).json({
      basarili: true,
      atananKisi: req.params.assignee,
      adet: kullaniciGorevleri.length,
      veriler: kullaniciGorevleri
    });
  } catch (err) {
    next(err);
  }
});

/**
 * 3. Tüm Görevleri Listeleme + Filtreleme + Sıralama + Sayfalama
 * GET /tasks
 * Desteklenen Query Parametreleri:
 *  - status   (örn: ?status=completed)
 *  - priority (örn: ?priority=h)
 *  - assignee (örn: ?assignee=uğur)
 *  - sort     (örn: ?sort=createdAt veya ?sort=-createdAt)
 *  - page & limit (örn: ?page=1&limit=10)
 */
router.get('/', async (req, res, next) => {
  try {
    let gorevler = await verileriOku();
    const { status, priority, assignee, sort, page, limit } = req.query;

    // Duruma göre filtreleme
    if (status) {
      gorevler = gorevler.filter(
        (g) => g.status.toLowerCase() === status.trim().toLowerCase()
      );
    }

    // Önceliğe göre filtreleme
    if (priority) {
      gorevler = gorevler.filter(
        (g) => g.priority.toLowerCase() === priority.trim().toLowerCase()
      );
    }

    // Atanan kişiye göre filtreleme
    if (assignee) {
      gorevler = gorevler.filter(
        (g) => g.assignee.toLowerCase() === assignee.trim().toLowerCase()
      );
    }

    // Sıralama (?sort=createdAt veya ?sort=-createdAt)
    if (sort) {
      const azalanMi = sort.startsWith('-');
      const alan = azalanMi ? sort.slice(1) : sort;
      const oncelikSirasi = { l: 1, m: 2, h: 3 };

      gorevler.sort((a, b) => {
        let degerA = a[alan];
        let degerB = b[alan];

        if (alan === 'priority') {
          degerA = oncelikSirasi[a.priority] || 0;
          degerB = oncelikSirasi[b.priority] || 0;
        }

        if (degerA === undefined || degerB === undefined) return 0;
        if (degerA < degerB) return azalanMi ? 1 : -1;
        if (degerA > degerB) return azalanMi ? -1 : 1;
        return 0;
      });
    }

    const toplamKayit = gorevler.length;

    // Sayfalama (?page=1&limit=10)
    if (page !== undefined || limit !== undefined) {
      const sayfaNo = Math.max(1, parseInt(page, 10) || 1);
      const sayfaLimiti = Math.max(1, parseInt(limit, 10) || 10);
      const baslangic = (sayfaNo - 1) * sayfaLimiti;
      const sayfalanmisVeri = gorevler.slice(baslangic, baslangic + sayfaLimiti);

      return res.status(200).json({
        basarili: true,
        toplamKayit,
        sayfa: sayfaNo,
        limit: sayfaLimiti,
        toplamSayfa: Math.ceil(toplamKayit / sayfaLimiti),
        veriler: sayfalanmisVeri
      });
    }

    res.status(200).json({
      basarili: true,
      adet: toplamKayit,
      veriler: gorevler
    });
  } catch (err) {
    next(err);
  }
});

/**
 * 4. Belirli Bir Görevin Detayını Görüntüleme
 * GET /tasks/:id
 */
router.get('/:id', async (req, res, next) => {
  try {
    const gorevler = await verileriOku();
    const gorev = gorevler.find((g) => String(g.id) === String(req.params.id));

    if (!gorev) {
      return res.status(404).json({
        basarili: false,
        mesaj: `ID'si "${req.params.id}" olan görev bulunamadı.`
      });
    }

    res.status(200).json({
      basarili: true,
      veri: gorev
    });
  } catch (err) {
    next(err);
  }
});

/**
 * 5. Yeni Görev Ekleme
 * POST /tasks
 */
router.post('/', gorevOlusturmaDogrula, async (req, res, next) => {
  try {
    const gorevler = await verileriOku();
    const { title, description, priority, assignee, status,updated, dueDate } = req.body;


    const simdi = anlikTarih(); // utils/date.js'den alınan tarih fonksiyonu

    
    
    const yeniGorev = {
      id: gorevler.length + 1,
      title,
      description,
      status: status || 'pending',
      priority,
      assignee,
      created: simdi,
      updated: updated || '-',
      dueDate,
    };

    

    gorevler.push(yeniGorev);
    await verileriYaz(gorevler);

    res.status(201).json({
      basarili: true,
      mesaj: 'Yeni görev başarıyla oluşturuldu.',
      veri: yeniGorev
    });
  } catch (err) {
    next(err);
  }
});

/**
 * 6. Görev Güncelleme 
 * PUT /tasks/:id
 */
router.put('/:id', gorevGuncellemeDogrula, async (req, res, next) => {
  try {
    const gorevler = await verileriOku();
    const indeks = gorevler.findIndex((g) => String(g.id) === String(req.params.id));

    if (indeks === -1) {
      return res.status(404).json({
        basarili: false,
        mesaj: `ID'si "${req.params.id}" olan görev bulunamadı.`
      });
    }

    const mevcutGorev = gorevler[indeks];
    const { title, description, priority, assignee, status, updated,  } = req.body;

    const simdi = anlikTarih(); 


    const guncellenenGorev = {
      ...mevcutGorev,
      ...(title !== undefined && { title }),
      ...(description !== undefined && { description }),
      ...(priority !== undefined && { priority }),
      ...(assignee !== undefined && { assignee }),
      ...(status !== undefined && { status }),
      ...({ updated: simdi }),
    };

    gorevler[indeks] = guncellenenGorev;
    await verileriYaz(gorevler);

    res.status(200).json({
      basarili: true,
      mesaj: 'Görev başarıyla güncellendi.',
      veri: guncellenenGorev
    });
  } catch (err) {
    next(err);
  }
});


/**
 * 7. Görev Silme 
 * DELETE /tasks/:id
 */
router.delete('/:id', async (req, res, next) => {
  try {
    const gorevler = await verileriOku();
    const indeks = gorevler.findIndex((g) => String(g.id) === String(req.params.id));

    if (indeks === -1) {
      return res.status(404).json({
        basarili: false,
        mesaj: `ID'si "${req.params.id}" olan görev bulunamadı.`
      });
    }

    const [silinenGorev] = gorevler.splice(indeks, 1);
    await verileriYaz(gorevler);

    res.status(200).json({
      basarili: true,
      mesaj: 'Görev başarıyla silindi.',
      veri: silinenGorev
    });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
