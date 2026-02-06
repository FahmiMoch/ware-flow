import XLSX from 'xlsx';
import fs from 'fs';

// Nama file XLSX
const files = [
  'Consumables Report - Oct. 2022.xlsx',
  'Food Report - Oct. 2022.xlsx'
];

let combinedData = [];

for (const file of files) {
  const workbook = XLSX.readFile(file);
  const sheetName = workbook.SheetNames[0]; // pakai sheet pertama
  const sheet = workbook.Sheets[sheetName];

  let data = XLSX.utils.sheet_to_json(sheet);

  // Kalau belum ada kolom id, bikin otomatis
  data = data.map(item => ({
    id: combinedData.length + 1,
    name: item.name || item['Product Name'] || 'Unnamed Product',
    stock: item.stock || item['Stock'] || 0
  }));

  combinedData = combinedData.concat(data);
}

// Buat folder data kalau belum ada
if (!fs.existsSync('data')) fs.mkdirSync('data');

// Simpan JSON
fs.writeFileSync('data/products.json', JSON.stringify(combinedData, null, 2));

console.log('Berhasil convert 2 XLSX → 1 JSON!');
