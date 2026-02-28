# 🏃 Stick-Track: Stickman Motion & Face Tracker

Stick-Track adalah aplikasi pelacakan gerakan tubuh dan wajah berbasis web yang mengubah feed kamera menjadi karakter **stickman** secara real-time menggunakan MediaPipe Holistic.

![Stickman Demo](https://img.shields.io/badge/Status-Active-brightgreen)
![Tech](https://img.shields.io/badge/Tech-MediaPipe%20%7C%20JavaScript-blue)

## ✨ Fitur Utama

- **Real-time Tracking**: Menggunakan MediaPipe Holistic untuk pelacakan pose dan wajah yang sangat akurat.
- **Stickman Body**: Rangka tubuh lengkap (leher, bahu, tangan, kaki) yang mengikuti gerakan Anda.
- **Dynamic Face**:
  - **Mata**: Berkedip dan berubah tinggi ovalnya mengikuti kelopak mata asli.
  - **Mulut**: Bisa terbuka (vokal) atau tersenyum melengkung saat tertutup.
- **Auto-Snap Head**: Kepala selalu menempel di bahu agar tidak melayang, namun fitur wajah tetap bebas mengikuti gerakan kepala.
- **UI Kontrol**: Tombol Start/Stop kamera dan modal pengaturan warna background.

## 📂 Struktur Proyek (Modular)

Proyek ini menggunakan arsitektur modular ES6 untuk kemudahan pengembangan:

```text
stick-track/
├── main.js              # Entry point aplikasi
├── index.html           # Struktur UI & library MediaPipe
├── style.css            # Styling UI (Dark Mode)
└── src/
    ├── config.js        # Konfigurasi model, kamera, & gaya gambar
    ├── tracker.js       # Manajemen MediaPipe Holistic & Kamera
    ├── ui.js            # Logika tombol & modal pengaturan
    └── renderer/
        ├── index.js     # Orkestrator rendering utama
        ├── body.js      # Logika gambar rangka tubuh (Skeleton)
        └── face.js      # Logika gambar fitur wajah & kepala
```

## 🚀 Cara Menjalankan

Karena menggunakan ES Modules (`type="module"`), Anda perlu menjalankan aplikasi ini melalui web server:

1. **Menggunakan Live Server (VS Code Extension)**:
   - Klik kanan pada `index.html` -> `Open with Live Server`.
2. **Menggunakan Laragon / XAMPP**:
   - Letakkan folder di dalam `www` atau `htdocs`.
   - Akses melalui `localhost/stick-track`.
3. **Menggunakan Python**:
   - Jalankan `python -m http.server` di folder proyek.

## ⚙️ Kustomisasi

Anda dapat mengubah parameter gambar di [**`src/config.js`**](file:///c:/laragon/www/stick-track/src/config.js):

- `lineWidth`: Ketebalan garis spidol.
- `headRadiusFactor`: Ukuran kepala.
- `backgroundColor`: Warna background default.

---
Dibuat dengan ❤️ menggunakan MediaPipe.
