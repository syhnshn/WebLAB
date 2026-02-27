# LAB-1 — Uygulama 5: Proje Oluşturma

## Adım 1: Node.js ve npm Kontrolü

```bash
node -v
npm -v
```

## Adım 2: Vite ile React + TypeScript Projesi Oluşturma

```bash
npm create vite@latest web-lab-hello -- --template react-ts
```

## Adım 3: Proje Dizinine Geçiş ve Bağımlılıkların Yüklenmesi

```bash
cd web-lab-hello
npm install
```

## Adım 4: Geliştirme Sunucusunu Başlatma

```bash
npm run dev
```

> Tarayıcıda `http://localhost:5173` adresine gidilerek proje çalıştırılır.

## Oluşturulan Proje Yapısı

```
web-lab-hello/
├── node_modules/
├── public/
│   └── vite.svg
├── src/
│   ├── assets/
│   │   └── react.svg
│   ├── App.css
│   ├── App.tsx          ← Ana bileşen
│   ├── index.css
│   ├── main.tsx         ← Giriş noktası
│   └── vite-env.d.ts
├── .gitignore
├── eslint.config.js
├── index.html           ← Tek sayfalık HTML
├── package.json
├── tsconfig.app.json
├── tsconfig.json
├── tsconfig.node.json
└── vite.config.ts
```
