# VidDrop Web Portalı

Ücretsiz video indirme ve düzenleme araçları portalı.

## Dosya Yapısı

```
viddrop-portal/
├── index.html              ← Ana sayfa (indirme aracı)
├── editor.html             ← Video editörü
├── rehberler.html          ← Blog / rehber yazıları (AdSense için)
├── bagis.html              ← Bağış sayfası
├── hakkinda.html           ← Hakkında
├── iletisim.html           ← İletişim formu
├── gizlilik.html           ← Gizlilik politikası (zorunlu)
├── kullanim-sartlari.html  ← Kullanım şartları (zorunlu)
├── 404.html                ← Özel hata sayfası
├── robots.txt              ← Arama motoru tarama izinleri
├── sitemap.xml             ← Site haritası (güncelle: domain adın)
├── manifest.json           ← PWA manifest (güncelle: domain adın)
├── netlify.toml            ← Netlify ayarları (otomatik 404, cache)
├── css/shared.css          ← Ortak tasarım sistemi
├── js/shared.js            ← Ortak JS yardımcıları
└── assets/
    ├── icon.svg            ← Vektör ikon kaynağı
    ├── icon-192.png        ← PWA ikon (192×192)
    ├── icon-512.png        ← PWA ikon (512×512)
    ├── favicon.ico         ← Tarayıcı favikon
    ├── favicon-16.png
    └── favicon-32.png
```

---

## Netlify'a Deploy (Ücretsiz, ~5 dakika)

### 1. GitHub'a yükle
```bash
git init
git add .
git commit -m "VidDrop portal ilk sürüm"
git remote add origin https://github.com/KULLANICIN/viddrop-portal.git
git push -u origin main
```

### 2. Netlify'da site oluştur
1. netlify.com → Log in with GitHub
2. "Add new site" → "Import an existing project"
3. GitHub reposunu seç
4. Build command: (boş bırak)
5. Publish directory: `.` (nokta — mevcut klasör)
6. "Deploy site"

### 3. Domain bağla (isteğe bağlı)
- Netlify ücretsiz `.netlify.app` subdomain veriyor: `viddrop.netlify.app`
- Kendi domain'in varsa: Site settings → Domain management → Add custom domain

---

## Render'a Cobalt Deploy (Gerçek İndirme)

1. render.com → New → Web Service
2. "Deploy an existing image from a registry"
3. Image: `ghcr.io/imputnet/cobalt:10`
4. Region: Frankfurt
5. Instance Type: Free
6. Environment Variables:
   ```
   API_URL=https://SERVIS-ADIN.onrender.com/
   PORT=9000
   CORS_WILDCARD=1
   ```
7. Deploy et → URL'i kopyala

### Portalı gerçek API'ye bağla
`index.html` içindeki şu satırı güncelle:
```js
const COBALT_URL = localStorage.getItem('vd_cobalt_url') || 'https://api.cobalt.tools';
```
Şu şekilde değiştir:
```js
const COBALT_URL = localStorage.getItem('vd_cobalt_url') || 'https://SENIN-RENDER-URL.onrender.com';
```

Demo modunu kapat:
```js
const DEMO_MODE = localStorage.getItem('vd_demo') !== 'false'; // false yap
```

---

## AdSense Entegrasyonu

1. Google AdSense başvurusu yap (site canlıda olmalı, içerik yeterli olmalı)
2. Onaylandıktan sonra her HTML dosyasındaki şu satırı bul ve publisher ID'ni gir:
```html
<!-- <script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-XXXXXXXXXXXXXXXX" crossorigin="anonymous"></script> -->
```
Başındaki `<!--` ve sonundaki `-->` yorumu kaldır, `ca-pub-XXXXXXXXXXXXXXXX` yerine kendi ID'ni yaz.

3. `ad-slot` div'lerini gerçek AdSense reklam birimiyle değiştir:
```html
<!-- Önceki placeholder -->
<div class="ad-slot leaderboard">Reklam Alanı — 728×90</div>

<!-- Gerçek AdSense kodu -->
<ins class="adsbygoogle ad-slot leaderboard"
     style="display:block"
     data-ad-client="ca-pub-XXXXXXXXXXXXXXXX"
     data-ad-slot="YYYYYYYYYYYY"
     data-ad-format="auto"
     data-full-width-responsive="true"></ins>
<script>(adsbygoogle = window.adsbygoogle || []).push({});</script>
```

---

## Formspree (İletişim Formu)

1. formspree.io → Sign up (ücretsiz)
2. "New Form" oluştur → Form ID'ni kopyala
3. `iletisim.html` içindeki şunu bul:
```
action="https://formspree.io/f/FORM_ID_BURAYA"
```
`FORM_ID_BURAYA` yerine kendi Form ID'ni yaz.

---

## Bağış Hesapları

`bagis.html` içindeki placeholder linkleri kendi hesaplarınla değiştir:
- `https://buymeacoffee.com` → `https://buymeacoffee.com/KULLANICIN`
- `https://ko-fi.com` → `https://ko-fi.com/KULLANICIN`
- `https://patreon.com` → `https://patreon.com/KULLANICIN`

---

## sitemap.xml ve manifest.json

Domain adın netleşince `viddrop.app` yerine kendi domain adını yaz:
```bash
# Toplu değiştir (domain adın örn. viddropapp.netlify.app ise)
sed -i 's/viddrop.app/viddropapp.netlify.app/g' sitemap.xml manifest.json robots.txt
```
