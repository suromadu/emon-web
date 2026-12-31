# EMON Cyberpunk Developer Hub — Next.js

Aplikasi EMON dibangun ulang sebagai aplikasi **Next.js App Router** untuk deploy mandiri ke Vercel.

## Stack

- Next.js **16.5.3** (stable pada saat paket disusun)
- Node.js **26 LTS** (`.nvmrc` dan `.node-version` mengarah ke major 26)
- React 19
- Firebase Web SDK 10.12.2
- Vercel

## Yang tersedia

- Dashboard cyberpunk responsive
- Direktori proyek: Mig33 2027, Miggy, PinKu, Orb Chatbot, Portofolio, Mig33 Orbit
- AI Lab prompt composer (coding, image, video, website; local-only prompt builder)
- Cyber Terminal command simulator
- 8 browser developer tools: word counter, password generator, QR generator, Base64, JSON formatter, color picker, unit converter, timestamp
- Developer notes dan halaman About
- Portfolio Builder dengan Google Authentication
- Public portfolio pada `nama.emon.web.id`, serta rute kompatibilitas `/u/nama`

## Firebase lama dipertahankan

Konfigurasi diarahkan ke project Firebase yang sama: **`mig33-chat`**.

Koleksi yang digunakan:
- `portfolios` — dokumen dengan ID berupa subdomain
- `portfolioOwners` — dokumen dengan ID UID Google/Firebase, berisi `{ sub }`

Field portfolio yang dipertahankan:
`owner`, `name`, `title`, `bio`, `skills`, `projects`, `contact`, `theme`, `updatedAt`.

Aplikasi tidak membuat project Firebase baru, tidak menghapus data, dan tidak melakukan migrasi. Isi `.env.local` dengan konfigurasi web app Firebase yang sama dari website lama. `NEXT_PUBLIC_FIREBASE_API_KEY` dan nilai web app di `.env.example` berasal dari konfigurasi frontend lama yang kamu berikan. Nilai tersebut adalah konfigurasi web publik Firebase, bukan kredensial Admin. Jangan pernah memasukkan service-account private key ke variabel `NEXT_PUBLIC_*`.

### Environment

Salin `.env.example` menjadi `.env.local`, lalu lengkapi nilainya dari konfigurasi Firebase lama:
- `NEXT_PUBLIC_FIREBASE_API_KEY`
- `NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN`
- `NEXT_PUBLIC_FIREBASE_PROJECT_ID` — harus `mig33-chat`
- `NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET`
- `NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID`
- `NEXT_PUBLIC_FIREBASE_APP_ID`
- `NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID`

## Jalankan lokal

Node.js 26 LTS diperlukan/ditargetkan.

```bash
nvm install 26
nvm use 26
cp .env.example .env.local
# Isi .env.local dengan nilai Firebase lama
npm install
npm run dev
```

Buka http://localhost:3000.

Sebelum deploy, jalankan:

```bash
npm run build
```

## Deploy ke Vercel

1. Buat repository Git baru atau upload source ini ke GitHub.
2. Import repository ke Vercel sebagai project Next.js.
3. Tambahkan semua variabel `NEXT_PUBLIC_FIREBASE_*` yang sama di Vercel Project Settings → Environment Variables (Production, Preview bila perlu).
4. `package.json` sudah mengunci runtime Vercel ke `26.x` melalui `engines.node`.
5. Deploy.

## Domain utama dan wildcard subdomain

Di Vercel Project → Settings → Domains, tambahkan:
- `emon.web.id`
- `www.emon.web.id` (opsional)
- `*.emon.web.id`

Ikuti instruksi DNS Vercel persis untuk domain `emon.web.id` pada registrar/DNS provider. Wildcard portfolio memakai `proxy.ts` untuk memetakan `nama.emon.web.id` ke halaman internal `/p/nama`.

## Firebase Authentication dan Firestore

1. Firebase Console → Authentication → Settings → Authorized domains: pastikan `emon.web.id` tercantum. Tambahkan domain hostname lain yang digunakan untuk login sesuai aturan Firebase (mis. `www.emon.web.id` dan domain preview Vercel bila perlu).
2. Periksa Firestore Security Rules sebelum publikasi. Pengguna hanya boleh menulis profil yang `owner`-nya UID mereka sendiri; pembacaan profil publik perlu diizinkan sesuai kebutuhan.
3. Jangan mengubah rules secara membabi buta pada project Firebase produksi yang juga dipakai aplikasi lain.
4. Firebase Console → Authentication → Sign-in method: pastikan Google provider tetap aktif.

**Penting:** aplikasi ini memakai Firebase client SDK dan mempertahankan struktur koleksi lama. Keamanan final tetap bergantung pada Firestore Security Rules di project `mig33-chat`. Review rules yang sedang aktif sebelum membuka pendaftaran publik.

## Catatan routing

- Main dashboard: `https://emon.web.id`
- Public portfolio: `https://nama.emon.web.id`
- Compatibility route: `https://emon.web.id/u/nama`

Reserved subdomains (`www`, `api`, `admin`, `mail`, `ftp`, `emon`, `portal`, `tools`, `blog`, `app`, `support`, `help`, `login`, `daftar`, `status`, `docs`) tidak dapat diklaim.

## Scope / hal yang belum dilakukan

Paket ini adalah source project siap diimpor dan dikonfigurasi untuk deploy. Belum di-push ke GitHub, belum di-deploy ke akun Vercel, belum mengubah DNS, dan belum mengubah Firebase Authorized Domains atau Firestore Rules. Build produksi harus dijalankan setelah dependency di-install dan environment Firebase dilengkapi.
