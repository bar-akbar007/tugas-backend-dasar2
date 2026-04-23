// File: database_siswa.js

function ambilDataSiswa() {
    return new Promise((resolve) => {
        setTimeout(() => {
            // Data dalam bentuk JSON STRING
            const data = '{"id": 1, "nama": "Siswa Teladan", "nilai": 90}';
            resolve(data);
        }, 2000); // delay 2 detik
    });
}

// Export agar bisa dipakai file lain
module.exports = {
    ambilDataSiswa
};