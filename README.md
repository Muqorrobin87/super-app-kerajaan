# Super-App Kerajaan — Proyek Video 3D Satir (1080x1920, 60 Detik)

Proyek Remotion + Three.js (`@remotion/three`) berdurasi penuh **60 detik (1.800 frames @ 30fps)** bergaya komedi satir 3D *low-poly*.

## Cara Menjalankan untuk Pemula

1. **Siapkan Node.js & FFmpeg:**
   - Pastikan **Node.js** (versi 18 atau 20) sudah terpasang di laptop/PC atau gunakan **GitHub Codespaces** (gratis di browser tanpa instal apa pun di HP/PC).
2. **Ekstrak & Masuk ke Folder Proyek:**
   ```bash
   unzip super-app-kerajaan-remotion.zip
   cd super-app-kerajaan-remotion
   ```
3. **Instal Semua Paket Otomatis:**
   ```bash
   npm install
   ```
4. **Lihat Preview Interaktif di Browser:**
   ```bash
   npm run studio
   ```
5. **Render Menjadi File Video MP4 Full 60 Detik:**
   ```bash
   npm run render
   ```
   Hasil video akan tersimpan otomatis di `out/super-app-kerajaan.mp4`.

## Cara Mengubah Teks, Warna, & Audio
- **Ganti Teks Subtitle:** Edit file `src/subtitles.ts`.
- **Ganti Tulisan Papan 3D & Stempel:** Edit `src/scenes/KingdomScenes.tsx` dan `src/SuperAppKingdomVideo.tsx`.
- **Tambahkan Suara Voiceover & Musik Latar:** Taruh file `voiceover.mp3` dan `bgm.mp3` ke dalam folder `public/`, lalu hapus tanda komentar `/* ... */` pada tag `<Audio />` di `src/SuperAppKingdomVideo.tsx`.
