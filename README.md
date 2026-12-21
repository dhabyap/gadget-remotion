# Gadget Warrior - Base Project Remotion

## Mulai (butuh Node.js 18+ dan internet)
    npm install
    npm run dev

## Template
| ID         | Ukuran    | Durasi | Perintah render           |
|------------|-----------|--------|---------------------------|
| Opening3D  | 1920x1080 | 10 dtk | npm run render:opening (three.js) |
| Intro      | 1920x1080 | 4 dtk  | npm run render:intro      |
| Outro      | 1920x1080 | 15 dtk | npm run render:outro      |
| LowerThird | 1920x1080 | 5 dtk  | npm run render:lowerthird (MOV transparan) |
| ShortSpek  | 1080x1920 | 10 dtk | npm run render:short      |
| Thumbnail  | 1280x720  | gambar | npm run render:thumbnail  |

## Ubah konten
- Nama, warna, font: `src/brand.ts`
- Teks tiap video: panel Props di Studio, atau `defaultProps` di `src/Root.tsx`
- Foto produk: taruh di `public/`, lalu isi `image` dengan nama filenya (mis. `hp.png`)

Lisensi Remotion gratis untuk individu dan tim kecil; cek https://remotion.dev/license
