const express = require('express');
const router = express.Router();
const { verileriOku } = require('../utils/dosya');

/**
 * Tamamlanan Görev Sayısı ve Listesi
 * GET /reports/completed
 */
router.get('/completed', async (req, res, next) => {
  try {
    const gorevler = await verileriOku();
    const tamamlananlar = gorevler.filter((g) => g.status === 'completed');

    res.status(200).json({
      basarili: true,
      rapor: 'Tamamlanan Görevler Raporu',
      tamamlananGorevSayisi: tamamlananlar.length,
      veriler: tamamlananlar
    });
  } catch (err) {
    next(err);
  }
});

/**
 * Bekleyen Görev Sayısı ve Listesi
 * GET /reports/pending
 */
router.get('/pending', async (req, res, next) => {
  try {
    const gorevler = await verileriOku();
    const bekleyenler = gorevler.filter((g) => g.status === 'pending');

    res.status(200).json({
      basarili: true,
      rapor: 'Bekleyen Görevler Raporu',
      bekleyenGorevSayisi: bekleyenler.length,
      veriler: bekleyenler
    });
  } catch (err) {
    next(err);
  }
});

/**
 * Genel Sistem Özeti
 * GET /reports/summary
 */
router.get('/summary', async (req, res, next) => {
  try {
    const gorevler = await verileriOku();
    const toplamGorev = gorevler.length;

    const durumDagilimi = {
      pending: 0,
      'in-progress': 0,
      completed: 0
    };

    const oncelikDagilimi = {
      l: 0,
      m: 0,
      h: 0
    };

    const calisanBazliDagilim = {};

    for (const gorev of gorevler) {
      if (durumDagilimi[gorev.status] !== undefined) {
        durumDagilimi[gorev.status] += 1;
      }
      if (oncelikDagilimi[gorev.priority] !== undefined) {
        oncelikDagilimi[gorev.priority] += 1;
      }
      const kisi = gorev.assignee || 'atanmamis';
      calisanBazliDagilim[kisi] = (calisanBazliDagilim[kisi] || 0) + 1;
    }

    const tamamlanmaOrani = toplamGorev > 0
      ? `%${((durumDagilimi.completed / toplamGorev) * 100).toFixed(1)}`
      : '%0.0';

    res.status(200).json({
      basarili: true,
      rapor: 'Genel Sistem Özeti',
      olusturulmaZamani: new Date().toISOString(),
      ozet: {
        toplamGorev,
        tamamlanmaOrani,
        durumDagilimi,
        oncelikDagilimi,
        calisanBazliDagilim
      }
    });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
