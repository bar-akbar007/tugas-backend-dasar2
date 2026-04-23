// File: sekolah.js

// Import fungsi dari database_siswa.js
const database = require('./database_siswa');

async function jalankanProgram() {
    console.log("Mengambil data siswa dari database...");

    // Await ambil data (tunggu 2 detik)
    const dataJSON = await database.ambilDataSiswa();

    console.log("Data diterima:", dataJSON);

    // Ubah JSON string menjadi Object
    const dataSiswa = JSON.parse(dataJSON);

    console.log("Nama:", dataSiswa.nama);
    console.log("Nilai:", dataSiswa.nilai);

    // Logika kelulusan
    if (dataSiswa.nilai > 75) {
        console.log("Status: LULUS 🎉");
    } else {
        console.log("Status: REMEDIAL 📚");
    }
}

// Jalankan program
jalankanProgram();