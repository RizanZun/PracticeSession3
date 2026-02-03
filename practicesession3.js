const prompt = require('prompt-sync')();

const nama = prompt('Masukkan nama Anda: ');
const umur = prompt('Masukkan umur Anda: ');
const status = prompt('Masukkan status Anda (pelajar/pekerja): ');

const tanggalLahir = prompt('Masukkan tanggal lahir Anda (YYYY-MM-DD): ');

const umurPensiun = 65;

let lamaSampaiPensiun = umurPensiun - parseInt(umur);
console.log(lamaSampaiPensiun)