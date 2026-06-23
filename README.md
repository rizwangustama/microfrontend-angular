# Microfrontend Angular — Native Federation

Microfrontend Angular menggunakan `@angular-architects/native-federation`. Bukan monorepo — setiap project berdiri sendiri di folder terpisah.

## Architecture

| Project   | Port | Role                                    |
|-----------|------|-----------------------------------------|
| **shell** | 4200 | Host app — navbar, routing, lazy-load MFE |
| **product** | 4201 | MFE — daftar produk & detail produk       |
| **user**  | 4202 | MFE — daftar user & detail user           |

- **Integrasi**: Native Federation via `loadRemoteModule`
- **Angular**: Standalone Components, Angular 22
- **Build**: esbuild (Vite)

## Prerequisites

- Node.js >= 18
- Angular CLI 22 (`npm install -g @angular/cli`)

## Menjalankan

Jalankan **3 terminal terpisah** secara berurutan:

```bash
# Terminal 1 — Shell (Host)
cd shell
npm install
ng serve
# → http://localhost:4200

# Terminal 2 — Product MFE
cd product
npm install
ng serve
# → http://localhost:4201

# Terminal 3 — User MFE
cd user
npm install
ng serve
# → http://localhost:4202
```

Buka `http://localhost:4200`, navigasi **Products** atau **Users** untuk melihat MFE di-load.

> Pastikan product (4201) dan user (4202) jalan lebih dulu sebelum shell mengaksesnya.

## Build

```bash
cd <project>
ng build
# Output: dist/<project>/
```

## Struktur Folder

```
microfrontend/
├── shell/      # Host application
├── product/    # MFE product
├── user/       # MFE user
├── plan/       # Log perubahan
└── README.md
```

## Cara Kerja

1. **Shell** membaca `public/federation.manifest.json` untuk tahu alamat remote MFE
2. Routing shell lazy-load MFE via `loadRemoteModule('product', './Routes')`
3. Setiap MFE mengekspos `Routes` di `federation.config.js`
4. MFE juga bisa jalan standalone (`localhost:4201/products`)
