require('dotenv').config();
const app = require('./app');

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log('====================================================');
  console.log(`TASKFLOW API sunucusu ${PORT} portunda çalışıyor.`);
  console.log(`Adres: http://localhost:${PORT}`);
  console.log('====================================================');
});
