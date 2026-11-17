# Yan Etkiler — Yayın Kontrol Listesi (4 Aralık 2026)

Bu dosya yalnızca yerel `feature/yan-etkiler-2026-12-04` branch'inde durur.
Yayın komutu yalnızca sanatçılar tarafından verilir.

## 0. Durum

| | |
|---|---|
| Yayınlanacak branch | `feature/yan-etkiler-2026-12-04` (yalnızca yerel, upstream yok) |
| Production | Cloudflare Pages → GitHub `origin/main` otomatik build |
| Push koruması | `.git/hooks/pre-push` (yerel): albüm branch'ini, albüm dosyası içeren push'ları ve albümden/parçalardan söz eden **her** yeni commit'i (merge dahil) engeller. `--no-verify` bu korumayı atlar; kullanma. |
| Master dosyalar | Depo kökündeki 4 MP3 + `KAPAK BU.png` — `.git/info/exclude` ile Git dışında, `public/` içine kopyalanmaz |
| Web dosyaları | `public/audio/yan-etkiler/*.m4a` (30 sn önizleme), `public/artwork/yan-etkiler*.jpg` |

Önizlemeleri ve kapağı yeniden üretmek için: `node scripts/make-album-assets.mjs` (ffmpeg gerekir).

## 1. Yayından önce (3 Aralık'a kadar)

**Yalnızca sizin yapabileceğiniz güvenlik ayarları (önerilir, hemen):**
- [ ] Cloudflare Pages → Settings → Builds → *Preview deployments*: **None** (ya da yalnızca belirli branch'ler).
- [ ] GitHub → `main` için branch protection / ruleset: force push yasak, değişiklik yalnızca PR ile.
- [ ] Bu makinede Firebase CLI oturumu açık ve `.firebaserc` canlı projeyi gösteriyor: yayına kadar `firebase logout` önerilir; en azından `firebase deploy` çalıştırmayın.

- [ ] **Parça adları:** 1. parça `Birbirimize Denk Geldik` olarak onaylandı. Kaynak dosyanın adı ve metadata'sı hâlâ `Yanlış Zamana Denk Geldik`; dağıtımcıdaki adla birebir aynı olduğunu kontrol et.
- [ ] **Parça sırası ve süreler** dağıtımcıdakiyle aynı mı? Sitedekiler: 2:36 · 5:12 · 3:07 · 2:30 (toplam 13:25), masterlardan ölçüldü.
- [ ] **Önizlemeleri dinle** (her biri 30 sn). Pencereler ses yüksekliği analizine göre seçildi; kulakla doğrula:
  `01` 0:49–1:19 · `02` 4:28–4:58 · `03` 0:51–1:21 · `04` 1:43–2:13.
  Değiştirmek için `scripts/make-album-assets.mjs` içindeki `startSeconds` değerlerini düzenleyip betiği çalıştır.
- [ ] **Metinleri onayla** (`data/releases/yan-etkiler.ts`): albüm açıklaması, iki `about` paragrafı, her parçanın imza dizesi, ana sayfadaki alıntı (`epigraph`). Basın biyografisi `app/press/page.tsx` içinde verilerden üretiliyor.
- [ ] **Sözler** `data/releases/yan-etkiler-lyrics.ts` dosyasında; masterların metadata'sından alındı, prodüksiyon notları ([köşeli parantez]) çıkarıldı. Son hâliyle karşılaştır.
- [ ] **Kapak çözünürlüğü:** sitedeki kapak 1254×1254 px (her kare ~627 px). Daha yüksek çözünürlüklü bir master varsa `KAPAK BU.png` ile değiştirip betiği yeniden çalıştır; basın kiti için önerilir.

## 2. Yayın günü (4 Aralık)

1. Platformlar albümü yayınladıktan sonra **gerçek bağlantıları topla ve aç**: Spotify, Apple Music, YouTube Music, YouTube, TIDAL (albüm ve isteğe bağlı olarak parça bağlantıları).
2. Bağlantıları ekle:
   - Albüm: `data/releases/yan-etkiler.ts` → `links: { spotify: '…', appleMusic: '…', … }`
   - Parça (isteğe bağlı): her parçanın `links` alanı. Boş bırakılırsa albüm bağlantıları kullanılır.
   - Henüz yayında olmayan bir platformu **ekleme**; site yalnızca mevcut bağlantıları gösterir.
3. Kontroller:
   ```sh
   git switch feature/yan-etkiler-2026-12-04
   git status            # temiz olmalı; masterlar listede görünmemeli
   npm run lint
   npx tsc --noEmit
   npm test              # bilinmeyen platform alan adı varsa test başarısız olur
   npm run build
   ```
4. Bağlantıları commit et (yalnızca ilgili dosya):
   ```sh
   git add data/releases/yan-etkiler.ts
   git commit -m "feat: add Yan Etkiler platform links"
   ```
5. `main`'e al ve **onaylı** push et:
   ```sh
   git switch main
   git pull --ff-only origin main
   git merge --no-ff feature/yan-etkiler-2026-12-04
   KS_ALBUM_RELEASE_APPROVED=1 git push origin main
   ```
   (PowerShell: `$env:KS_ALBUM_RELEASE_APPROVED='1'; git push origin main; Remove-Item Env:KS_ALBUM_RELEASE_APPROVED`)
6. Cloudflare Pages'te build'in bittiğini izle (önceki deploy ~75 sn sürdü).

## 3. Canlı doğrulama

- [ ] `/`, `/music`, `/releases/yan-etkiler` ve 4 parça sayfası açılıyor:
  `/releases/yan-etkiler/birbirimize-denk-geldik`, `/yildizlari-romantiklestirmeyin`, `/ateste-pistik`, `/cennet-sana`
- [ ] Eski single sayfası çalışıyor: `/releases/sinirlariastin` (sözler, notlar, 45 sn önizleme, platformlar)
- [ ] Önizleme oynatıcı: albümü önizle → 30 sn sonra sıradaki parçaya geçiyor; kapat butonu sesi durduruyor
- [ ] Platform bağlantıları doğru sayfaları açıyor
- [ ] Paylaşım görselleri `image/png` dönüyor:
  `curl -sI https://kayipserotonin.com.tr/releases/yan-etkiler/opengraph-image | grep -i content-type`
- [ ] `https://kayipserotonin.com.tr/sitemap.xml` albüm ve parça sayfalarını içeriyor
- [ ] `/social-impact` hâlâ ana sayfaya 301 veriyor
- [ ] Sosyal ağ önbellekleri: Facebook Sharing Debugger ve LinkedIn Post Inspector ile ana sayfa ve albüm adresini yeniden taratın.
- HTML `max-age=0, must-revalidate` ile sunuluyor; CDN'de ek önbellek temizliği gerekmez.

## 4. Geri alma

- **En hızlı:** Cloudflare Pages → Deployments → bir önceki production deploy → *Rollback*. Kod değişmez, site saniyeler içinde eski hâline döner.
- **Kod ile:** `git revert -m 1 <merge-commit>` ve onaylı push. Not: yayınlanmış önizleme dosyaları bir kez herkese açık olmuş olur.

## 5. Yayından önce yapılmaması gerekenler

- `feature/yan-etkiler-2026-12-04` branch'ini veya bir tag'i push etmek. Cloudflare'de preview deploy açıksa her branch push'u herkese açık bir önizleme adresi oluşturabilir.
- Bu makinede `firebase deploy` çalıştırmak: yerel `out/` klasörü albüm build'ini içerir.
- Master MP3/PNG dosyalarını `public/` içine kopyalamak veya `git add -f` ile eklemek.
