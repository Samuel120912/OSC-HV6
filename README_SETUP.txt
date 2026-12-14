OPERATOR OBSERVATION HARVESTER — PAKET GITHUB GOOGLE SHEETS (URL SUDAH TERTANAM)

PAKET INI SIAP DIUPLOAD KE GITHUB. Tidak perlu mengedit HTML atau memasukkan URL Apps Script dari aplikasi.

ISI FOLDER
- index.html: aplikasi PWA, checklist, dashboard, formula, draft, Excel export, antrean offline, dan URL Apps Script yang sudah tertanam
- manifest.json: konfigurasi instalasi PWA
- service-worker.js: cache/offline (cache versi baru)
- icon.svg: ikon aplikasi
- Code.gs: backend Google Apps Script penerima data

A. PASTIKAN GOOGLE APPS SCRIPT SUDAH DEPLOY
1. Di Google Spreadsheet, buka Extensions > Apps Script.
2. Pastikan kode Code.gs dari paket ini sudah ada dan tersimpan.
3. Deploy sebagai Web app, Execute as: Me. Atur akses sesuai kebijakan organisasi dan kebutuhan keamanan data.
4. URL Web App harus sama dengan URL yang sudah tertanam di index.html, berakhiran /exec. Jika deploy menggunakan URL berbeda, paket ini perlu dibuat ulang dengan URL baru.

B. UPLOAD KE GITHUB
1. Buka repository GitHub Anda.
2. Upload seluruh isi folder paket ini ke root repository (index.html, manifest.json, service-worker.js, icon.svg, Code.gs, README_SETUP.txt).
3. Commit changes.
4. Buka Settings > Pages.
5. Pilih deploy from branch, branch main, folder /(root), lalu Save.
6. Buka URL GitHub Pages setelah publish.

C. TES PENGIRIMAN DATA
1. Buka aplikasi GitHub Pages dan isi data observasi percobaan.
2. Klik Kirim ke Spreadsheet.
3. Buka Google Spreadsheet dan periksa sheet bernama Operator Observation Data. Apps Script akan membuat sheet tersebut saat submit pertama jika kodenya sesuai.
4. Jika data belum terlihat, cek Apps Script > Executions, deployment aktif, izin akses, dan URL deployment.

CATATAN PENTING
- URL Apps Script sudah tertanam dalam aplikasi. Tidak ada tombol konfigurasi URL dan tidak perlu input URL di browser/perangkat.
- URL tertanam adalah URL yang diberikan pengguna: https://script.google.com/macros/s/AKfycbyGYJeNXH-U_MdQ4bVDi7Y9Kj6gfGgK3BqgPetP2eJe7hAUNnLRhQUn1kIRH_EhQ7xv/exec
- Data draft dan antrean offline tersimpan di browser/perangkat itu sendiri.
- Pengiriman memakai fetch no-cors, sehingga aplikasi tidak bisa membaca balasan server secara langsung. Periksa Spreadsheet untuk memastikan data masuk.
- Submission ID dipakai oleh Apps Script untuk membantu mencegah duplikasi saat pengiriman ulang.
- PWA offline service worker berjalan melalui HTTPS/GitHub Pages, bukan saat membuka HTML lokal.

Update UI: tombol Konfigurasi Google Sheets dan Reset Semua Pass tidak ditampilkan. URL Apps Script tetap tertanam di index.html.
