# Keamanan

## Melaporkan celah keamanan
Kalau kamu menemukan celah keamanan di SAR Patrol (situs web, aplikasi Windows/macOS/Linux, atau APK Android), **jangan** membuka *issue* publik.
Laporkan secara privat lewat **Security → Report a vulnerability** di repo ini. Sertakan langkah untuk mengulangi masalahnya dan versi yang kamu pakai.

## Versi yang didukung
Hanya versi terbaru yang mendapat perbaikan keamanan. Versi terbaru selalu ada di https://sarpatrol.pages.dev/ dan di halaman Releases.

## Memeriksa keaslian file unduhan
Setiap rilis menyertakan `SHA256SUMS.txt`. Bandingkan dengan hasil:
- Linux/macOS: `sha256sum NAMA_FILE` (macOS: `shasum -a 256 NAMA_FILE`)
- Windows (PowerShell): `Get-FileHash NAMA_FILE -Algorithm SHA256`

Unduh hanya dari halaman Releases repo ini.

## Yang sudah diterapkan
- Situs web memakai Content-Security-Policy: hanya memuat skrip dari dirinya sendiri, tanpa `eval`, tanpa plugin, tanpa form ke luar.
- Aplikasi desktop: halaman tanpa akses Node.js, *sandbox* aktif, navigasi dikunci ke alamat game, semua izin perangkat (kamera, mikrofon, lokasi, dll.) ditolak.
- Aplikasi Android: memuat game dari berkas di dalam aplikasi, tanpa HTTP biasa, tanpa *debugging* WebView; APK rilis ditandatangani kunci tetap.
- Tanpa akun, nama kapten, uang, dan progres hanya disimpan di perangkat pemain. Bila pemain memilih menghubungkan akun Google, data game itu juga disimpan di server game (Cloudflare) dengan sidik ID akun; nama, email, dan foto Google tidak diambil. Data cloud bisa dihapus dari Pengaturan.
- Versi browser menghitung jumlah permainan lewat layanan pihak ketiga Abacus (`abacus.jasoncameron.dev`), satu kali per kunjungan saat misi dimulai. Game tidak menyertakan nama, progres, atau ID apa pun; seperti permintaan web lainnya, layanan itu dapat melihat alamat IP.
