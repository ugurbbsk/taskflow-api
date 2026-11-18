const GECERLI_ONCELIKLER = ['l', 'm', 'h'];
const GECERLI_DURUMLAR = ['pending', 'in-progress', 'completed'];

const { sonTeslimTarihi } = require('../utils/date');

/**
 * Yeni görev oluşturma (POST /tasks) isteği için doğrulama middleware'i.
 * Zorunlu alanlar: title, description, priority, assignee
 */
function gorevOlusturmaDogrula(req, res, next) {
  const { title, description, priority, assignee, status, dueDate } = req.body || {};
  const hatalar = [];

  if (!title || typeof title !== 'string' || title.trim().length < 3) {
    hatalar.push('title alanı zorunludur ve en az 3 karakterlik bir metin olmalıdır.');
  }

  if (!description || typeof description !== 'string' || description.trim().length < 5) {
    hatalar.push('description alanı zorunludur ve en az 5 karakterlik bir metin olmalıdır.');
  }

  if (!priority || typeof priority !== 'string' || !GECERLI_ONCELIKLER.includes(priority.toLowerCase())) {
    hatalar.push(`priority alanı zorunludur ve şu değerlerden biri olmalıdır: ${GECERLI_ONCELIKLER.join(', ')}`);
  }

  if (!assignee || typeof assignee !== 'string' || assignee.trim().length < 2) {
    hatalar.push('assignee alanı zorunludur ve en az 2 karakterlik bir çalışan adı olmalıdır.');
  }

  if (dueDate !== undefined && (typeof dueDate !== 'number' || dueDate < 0)) {
    hatalar.push('dueDate alanı zorunludur ve geçerli bir sayı olmalıdır (gün cinsinden).');
  }

  if (typeof dueDate === 'number') {
    const teslimTarihi = sonTeslimTarihi(dueDate);
    req.body.dueDate = teslimTarihi;
  }
  

  if (status !== undefined) {
    if (typeof status !== 'string' || !GECERLI_DURUMLAR.includes(status.toLowerCase())) {
      hatalar.push(`status alanı geçersiz. Geçerli değerler: ${GECERLI_DURUMLAR.join(', ')}`);
    }
  }

  if (hatalar.length > 0) {
    return res.status(400).json({
      basarili: false,
      mesaj: 'Doğrulama hatası: Eksik veya geçersiz veri gönderildi.',
      hatalar
    });
  }

  // Verileri temizle ve normalize et
  req.body.title = title.trim();
  req.body.description = description.trim();
  req.body.priority = priority.toLowerCase().trim();
  req.body.assignee = assignee.trim();
  if (status !== undefined) {
    req.body.status = status.toLowerCase().trim();
  }

  next();
}

/**
 * Görev güncelleme (PUT / PATCH /tasks/:id) isteği için doğrulama middleware'i.
 */
function gorevGuncellemeDogrula(req, res, next) {
  const body = req.body || {};
  const guncellenebilirAlanlar = ['title', 'description', 'priority', 'assignee', 'status'];
  const gonderilenAlanlar = Object.keys(body).filter((k) => guncellenebilirAlanlar.includes(k));

  if (gonderilenAlanlar.length === 0) {
    return res.status(400).json({
      basarili: false,
      mesaj: 'Doğrulama hatası: Güncellenecek en az bir geçerli alan (title, description, priority, assignee, status) gönderilmelidir.'
    });
  }

  const hatalar = [];

  if (body.title !== undefined) {
    if (typeof body.title !== 'string' || body.title.trim().length < 3) {
      hatalar.push('title alanı en az 3 karakterlik bir metin olmalıdır.');
    } else {
      req.body.title = body.title.trim();
    }
  }

  if (body.description !== undefined) {
    if (typeof body.description !== 'string' || body.description.trim().length < 5) {
      hatalar.push('description alanı en az 5 karakterlik bir metin olmalıdır.');
    } else {
      req.body.description = body.description.trim();
    }
  }

  if (body.priority !== undefined) {
    if (typeof body.priority !== 'string' || !GECERLI_ONCELIKLER.includes(body.priority.toLowerCase())) {
      hatalar.push(`priority alanı şu değerlerden biri olmalıdır: ${GECERLI_ONCELIKLER.join(', ')}`);
    } else {
      req.body.priority = body.priority.toLowerCase().trim();
    }
  }

  if (body.assignee !== undefined) {
    if (typeof body.assignee !== 'string' || body.assignee.trim().length < 2) {
      hatalar.push('assignee alanı en az 2 karakterlik bir metin olmalıdır.');
    } else {
      req.body.assignee = body.assignee.trim();
    }
  }

  if (body.status !== undefined) {
    if (typeof body.status !== 'string' || !GECERLI_DURUMLAR.includes(body.status.toLowerCase())) {
      hatalar.push(`status alanı şu değerlerden biri olmalıdır: ${GECERLI_DURUMLAR.join(', ')}`);
    } else {
      req.body.status = body.status.toLowerCase().trim();
    }
  }

  if (typeof dueDate === 'number') {
    const teslimTarihi = sonTeslimTarihi(dueDate);
    req.body.dueDate = teslimTarihi;
  }

  if (hatalar.length > 0) {
    return res.status(400).json({
      basarili: false,
      mesaj: 'Doğrulama hatası: Gönderilen veriler geçersiz.',
      hatalar
    });
  }

  next();
}

module.exports = {
  gorevOlusturmaDogrula,
  gorevGuncellemeDogrula,
  GECERLI_ONCELIKLER,
  GECERLI_DURUMLAR
};
