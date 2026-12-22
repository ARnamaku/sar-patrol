# Keamanan

## Melaporkan celah keamanan
Kalau kamu menemukan celah keamanan di SAR Patrol (situs web, aplikasi Windows/macOS/Linux, atau APK Android), **jangan** membuka *issue* publik.
Laporkan secara privat lewat **Security → Report a vulnerability** di repo ini. Sertakan langkah untuk mengulangi masalahnya dan versi yang kamu pakai.

## Versi yang didukung
Hanya versi terbaru yang mendapat perbaikan keamanan. Aplikasi memperbarui dirinya otomatis dari https://arnamaku.github.io/sar-patrol/.

## Memeriksa keaslian file unduhan
Setiap rilis menyertakan `SHA256SUMS.txt`. Bandingkan dengan hasil:
- Linux/macOS: `sha256sum NAMA_FILE` (macOS: `shasum -a 256 NAMA_FILE`)
- Windows (PowerShell): `Get-FileHash NAMA_FILE -Algorithm SHA256`

Unduh hanya dari halaman Releases repo ini.

## Yang sudah diterapkan
- Situs web memakai Content-Security-Policy: hanya memuat skrip dari dirinya sendiri, tanpa `eval`, tanpa plugin, tanpa form ke luar.
- Aplikasi desktop: halaman tanpa akses Node.js, *sandbox* aktif, navigasi dikunci ke alamat game, semua izin perangkat (kamera, mikrofon, lokasi, dll.) ditolak.
- Aplikasi Android: hanya boleh membuka alamat game, tanpa HTTP biasa, tanpa *debugging* WebView; APK rilis ditandatangani kunci tetap.
- Game tidak mengumpulkan data pribadi. Nama kapten, uang, dan progres hanya disimpan di perangkat pemain.
- Versi browser menghitung jumlah permainan lewat layanan pihak ketiga Abacus (`abacus.jasoncameron.dev`), satu kali per kunjungan saat misi dimulai. Game tidak menyertakan nama, progres, atau ID apa pun; seperti permintaan web lainnya, layanan itu dapat melihat alamat IP.
- Build otomatis memakai izin minimum, dependensi terkunci (`package-lock.json`), dan action pihak ketiga dikunci ke commit tertentu.
