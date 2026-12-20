# Staj ve İş İlanı Panosu

**Ders:** ISE-201 Web Teknolojileri  
**Öğrenci:** Osama Alhussein

Staj ve iş ilanlarını kart olarak listeleyen, alana ve metne göre süzen, ilgilenilen ilanları tarayıcıda saklayan ve başvuru formu olan tek sayfalık bir sitedir. Yalnızca HTML, CSS ve JavaScript kullanıldı; sunucu ve dış kütüphane yoktur.

## Bağlantılar

- **GitHub deposu:** https://github.com/Osama-alhussein/webtek-ilan-panosu
- **GitHub Pages:** https://osama-alhussein.github.io/webtek-ilan-panosu/

## Adımlar

**Adım 0:** GitHub'da herkese açık `webtek-ilan-panosu` deposunu açtım ve ilk commit olarak yalnızca bir başlık içeren `index.html` gönderdim. Pages'ten main dalını ve kök dizini seçerek siteyi yayına aldım.

**Adım 1:** `header`, `nav`, `main`, iki `section` ve `footer` ile anlamsal bir iskelet kurdum; `lang="tr"`, `charset` ve `viewport` etiketlerini ekledim. İlanlar bölümüne `#durum` ve `#ilanlar` öğelerini koydum.

**Adım 2:** Altı zorunlu alanı olan `#basvuru` formunu yaptım; doğrulamayı `required`, `type="email"`, `type="url"` ve telefon için `pattern="05[0-9]{9}"` ile tarayıcıya bıraktım. `form.js`, geçerli gönderimde sayfayı yenilemeden "Başvurunuz alındı." yazar ve formu temizler.

**Adım 3:** `stil.css` içine `--ton: 214` yazdım ve ana rengi `--ana: hsl(var(--ton) 60% 35%)` ile bu tondan türettim. Başlıklar, bağlantılar ve düğmeler `--ana` rengini kullanır.

**Adım 4:** `#ilanlar` listesine `repeat(auto-fit, minmax(...))` ile CSS Grid verdim. Telefon genişliğinde tek sütun, geniş ekranda birden çok sütun olur.

**Adım 5:** `app.js` içindeki iki boşluğu doldurdum (`response.ok` denetimi ve `await response.json()`) ve `ilanlar.json` dosyasına 9 ve 10 numaralı iki hayali ilan ekledim. `response.ok` ile isteğin başarılı olup olmadığını kontrol ettim; başarısız olduğunda hata durumu gösterilir. Sayfa `data-durum` ile yükleniyor, bos, hata ve veri durumlarını gösterir.

**Adım 6:** İlanların üstüne `#alan` seçim kutusu ve `#arama` arama kutusu ekledim. İkisi birlikte, pozisyon ve firma adında büyük/küçük harf fark etmeden süzer; sonuç yoksa durum `bos` olur.

**Adım 7:** Her karta `.basvur` düğmesi ekledim; seçilen ilan numaraları `localStorage` içinde `basvuracaklarim` anahtarıyla bir dizi olarak saklanır (örneğin `[2,7]`). `#liste-sayisi` seçilen ilan sayısını gösterir ve düğmeler için `#ilanlar` üzerinde tek bir olay dinleyicisi vardır.

**Adım 8:** Veri getirme kodunu `veri.js` içindeki `ilanlariGetir` işlevine taşıdım ve `app.js` başında `import` ile kullandım. `index.html` içinde `app.js` betiğini `type="module"` ile yükledim.

## Dosyalar

`index.html` (sayfa yapısı), `stil.css` (tema ve düzen), `app.js` (ilanları çizer, süzgeç ve liste), `veri.js` (ilan verisini getirir), `form.js` (başvuru formu), `ilanlar.json` (ilan verileri).

Sayfa `fetch` ve ES modülleri kullandığı için çift tıklayarak (`file://`) açılınca çalışmaz; VS Code'da Live Server ile açın.

## Yapay zekâ kullanımı

Bu projede ChatGPT (OpenAI) ve Claude (Anthropic) araçlarından yararlandım.

- **ChatGPT:** Ödev gereksinimlerini anlamak, adımları planlamak ve HTML, CSS ve JavaScript kodlarının hazırlanması konusunda yardım almak için kullandım.
- **Claude:** Proje kodlarını incelemek, olası hataları kontrol etmek ve otomatik tarayıcı testleri yapmak için kullandım.
- **Test:** Claude tarafından yapılan otomatik tarayıcı testlerinde Chromium kullanıldı. Diğer tarayıcılar bu test kapsamında denenmedi.
- **README:** Bu belgenin hazırlanmasında yapay zekâ araçlarından yararlandım.
- **Git:** Commit ve push işlemlerini ben yaptım.