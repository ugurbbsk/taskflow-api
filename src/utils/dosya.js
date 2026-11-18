const fs = require('fs').promises;
const fsSync = require('fs');
const path = require('path');

const DATA_DIR = path.join(__dirname, '..', '..', 'data');
const TASKS_FILE = path.join(DATA_DIR, 'tasks.json');

/**
 * Veri klasörü ve JSON dosyasının var olduğundan emin olur.
 */
function veriDosyasiniHazirla() {
  if (!fsSync.existsSync(DATA_DIR)) {
    fsSync.mkdirSync(DATA_DIR, { recursive: true });
  }
  if (!fsSync.existsSync(TASKS_FILE)) {
    fsSync.writeFileSync(TASKS_FILE, '[]', 'utf-8');
  }
}

/**
 * data/tasks.json dosyasından tüm görevleri okur.
 * @returns {Promise<Array>} Görev listesi
 */
async function verileriOku() {
  veriDosyasiniHazirla();
  const hamVeri = await fs.readFile(TASKS_FILE, 'utf-8');
  if (!hamVeri.trim()) {
    return [];
  }
  return JSON.parse(hamVeri);
}

/**
 * Güncel görev listesini data/tasks.json dosyasına yazar.
 * @param {Array} gorevler - Kaydedilecek görev dizisi
 * @returns {Promise<void>}
 */
async function verileriYaz(gorevler) {
  veriDosyasiniHazirla();
  const jsonVeri = JSON.stringify(gorevler, null, 2);
  await fs.writeFile(TASKS_FILE, jsonVeri, 'utf-8');
}



module.exports = {
  verileriOku,
  verileriYaz
};
