# Opselix Web (`opselix.com`)

Opselix Kurumsal & Holding ERP (24 entegre modül, Jarvis YZ, OCR, 7/24 Planlı E-posta, Konsolide Finans, AB CBAM, KVKK) resmi tanıtım sitesi.

## Yerel Önizleme

```bash
python3 -m http.server 8080 --bind 127.0.0.1 --directory /Users/murselalkan/claude/opselix-web
```

Tarayıcıda: `http://127.0.0.1:8080`

## Yayınlama (GitHub Pages + Natro DNS)

1. GitHub'da `opselix-web` deposu oluşturup bu klasörü pushlayın.
2. GitHub Repo **Settings → Pages → Build and deployment**: Branch `main` / `/ (root)` seçin ve Custom domain olarak `opselix.com` girin.
3. Natro DNS panelinde `opselix.com` için kayıtlar:
   - `A` (`@`) → `185.199.108.153`
   - `A` (`@`) → `185.199.109.153`
   - `A` (`@`) → `185.199.110.153`
   - `A` (`@`) → `185.199.111.153`
   - `CNAME` (`www`) → `<github-kullanici>.github.io.`
4. DNS yayılımından sonra GitHub Pages üzerinden **Enforce HTTPS** seçeneğini açın.
