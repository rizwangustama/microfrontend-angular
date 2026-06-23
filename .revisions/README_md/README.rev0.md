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

### Diagram Arsitektur

```mermaid
%%{init: {'theme': 'base', 'themeVariables': { 'primaryColor': '#1a1a2e', 'primaryTextColor': '#fff', 'primaryBorderColor': '#7c3aed', 'lineColor': '#7c3aed', 'secondaryColor': '#16213e', 'tertiaryColor': '#0f3460'}}}%%
graph TB
    subgraph Browser["Browser"]
        U[User] -->|Navigates| S[Shell App :4200]
    end

    subgraph ShellApp["Shell (Host)"]
        MF[main.ts] -->|1. initFederation| FM[federation.manifest.json]
        MF -->|2. import| BS[bootstrap.ts]
        BS -->|3. bootstrap| APP[App Component]
        APP --> NAV[Navbar Component]
        APP --> RO[router-outlet]

        RT[app.routes.ts] -->|path: ''| HOME[Home Component]
        RT -->|path: 'products'| LPM[loadRemoteModule]
        RT -->|path: 'users'| LUM[loadRemoteModule]

        RO --> HOME
        RO --> LPM
        RO --> LUM
    end

    subgraph ProductMFE["Product MFE :4201"]
        PR[routes.ts] --> PRR[mfeRoutes]
        PRR --> PL[ProductList]
        PRR --> PD[ProductDetail]
    end

    subgraph UserMFE["User MFE :4202"]
        UR[routes.ts] --> URR[mfeRoutes]
        URR --> UL[UserList]
        URR --> UD[UserDetail]
    end

    subgraph SharedLib["Shared Library"]
        AB[AppButton]
        AC[AppCard]
    end

    LPM --> ProductMFE
    LUM --> UserMFE

    ShellApp --> SharedLib
    ProductMFE --> SharedLib
    UserMFE --> SharedLib

    subgraph SharedRuntime["Shared Singletons"]
        ANG[Angular Core]
        RX[RxJS]
        PRIME[PrimeNG]
    end

    ShellApp --- SharedRuntime
    ProductMFE --- SharedRuntime
    UserMFE --- SharedRuntime
```

```
┌────────────────────────────────────────────────────────────────┐
│                      BROWSER                                   │
│  User ──► http://localhost:4200 ──► SHELL APP                  │
└──────────────────────────┬─────────────────────────────────────┘
                           ▼
┌────────────────────────────────────────────────────────────────┐
│  SHELL APP (Host) :4200                                        │
│                                                                │
│  main.ts → initFederation('federation.manifest.json')         │
│               ↓                                                │
│  bootstrap.ts → AppComponent → navbar + router-outlet         │
│                                                                │
│  Routes:  '/' → Home                                           │
│           '/products' → loadRemoteModule('product','./Routes') │
│           '/users'    → loadRemoteModule('user',   './Routes') │
└──────────┬────────────────────────────┬────────────────────────┘
           │                            │
           ▼                            ▼
┌─────────────────────┐  ┌─────────────────────┐
│ PRODUCT MFE :4201   │  │ USER MFE :4202      │
│ exposes: './Routes' │  │ exposes: './Routes'  │
│                     │  │                     │
│ ''    → List        │  │ ''    → List        │
│ ':id' → Detail      │  │ ':id' → Detail      │
└─────────────────────┘  └─────────────────────┘
           │                            │
           └──────────┬─────────────────┘
                      ▼
┌────────────────────────────────────────────────────────────────┐
│  SHARED LIBRARY  (@rizwangustama/shared-lib)                  │
│  ┌──────────────┐  ┌──────────────┐                           │
│  │ AppButton    │  │ AppCard      │                           │
│  │ (PrimeNG)    │  │ (PrimeNG)    │                           │
│  └──────────────┘  └──────────────┘                           │
└────────────────────────────────────────────────────────────────┘

┌────────────────────────────────────────────────────────────────┐
│  SHARED SINGLETONS (Runtime via shareAll)                     │
│  ┌──────┐  ┌──────┐  ┌──────┐                                │
│  │Angular│  │RxJS  │  │PrimeNG│  (1 instance for all MFEs)    │
│  └──────┘  └──────┘  └──────┘                                │
└────────────────────────────────────────────────────────────────┘
```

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
