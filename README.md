# Staj ve İş İlanı Panosu

**Ders:** ISE-201 Web Teknolojileri
**Öğrenci:** Osama Alhussein

Bu proje, staj ve iş ilanlarını kart olarak listeleyen, alana ve metne göre süzen, ilgilenilen ilanları tarayıcıda saklayan ve başvuru formu içeren tek sayfalık bir web uygulamasıdır. Yalnızca HTML, CSS ve JavaScript kullanılmıştır; dış kütüphane yoktur.

## Bağlantılar

- **GitHub deposu:** https://github.com/Osama-alhussein/webtek-ilan-panosu
- **GitHub Pages:** https://osama-alhussein.github.io/webtek-ilan-panosu/

## Ödev adımları

### Adım 0: Depo ve yayın
GitHub'da herkese açık `webtek-ilan-panosu` deposu oluşturuldu ve GitHub Pages ile bir yayın adresi açıldı. İlk commit yalnızca bir başlık içeren `index.html` dosyasıdır; sonraki her adım ayrı bir commit olarak eklendi.

### Adım 1: Anlamsal iskelet
`index.html` içinde `header`, `nav`, `main`, iki `section` (ilanlar ve başvuru) ve `footer` gibi anlamlı etiketler kullanıldı. Sayfa dili Türkçe (`lang="tr"`), karakter kodlaması UTF-8'dir; mobil görünüm için `viewport` etiketi vardır ve gezinme bağlantıları sayfadaki bölümlere gider.

### Adım 2: Başvuru formu
Formda ad soyad, e-posta, cep telefonu, GitHub ya da CV bağlantısı, ilgi alanı ve onay kutusu bulunur; her alanın bir `label` etiketi vardır ve hepsi zorunludur. Doğrulama tarayıcının kendi kurallarıyla yapılır (`type="email"`, `type="url"` ve telefon için `pattern="05[0-9]{9}"`). `form.js`, geçerli bir gönderimde sayfayı yenilemez, "Başvurunuz alındı." iletisini gösterir ve formu sıfırlar; veriler bir sunucuya gönderilmez.

### Adım 3: Tema
`stil.css` içindeki renkler `--ton: 214` değerinden türetilir; ana renk `--ana: hsl(var(--ton) 60% 35%)` olarak tanımlıdır. Diğer renkler, aralıklar ve yazı tipi de CSS değişkenleriyle verilmiştir. Klavye odağı belirgin yapıldı ve hareketi azaltmayı tercih eden kullanıcılar için yumuşak kaydırma kapatıldı.

### Adım 4: Duyarlı ilan ızgarası
İlan kartları, `repeat(auto-fit, minmax(min(100%, 17rem), 1fr))` kuralıyla bir CSS Grid içinde yerleşir; sütun sayısı ekran genişliğine göre kendiliğinden değişir. Tarayıcı testinde 1200 piksel genişlikte 3 sütun, 375 piksel genişlikte 1 sütun görüldü ve yatay kaydırma oluşmadı.

### Adım 5: İlanları veriden üretmek
10 ilan (kimlik 1–10) `ilanlar.json` dosyasında tutulur. `app.js` bu dosyayı `fetch` ile okur ve her ilan için kartı `createElement` ve `textContent` ile oluşturur. Sayfa dört durumu ayrı ayrı gösterir: yükleniyor, ilan yok, hata ve veri geldi; yanıt başarısızsa hata iletisinde durum kodu da yazar.

### Adım 6: Süzgeç ve arama
Alan listesi ve arama kutusu birlikte çalışır; bir ilan ikisine de uyuyorsa görünür. Arama pozisyon ve firma adında yapılır, büyük/küçük harf ayrımı yapmaz ve Türkçe i/ı farkını gözetir; örneğin "SISTEM" yazan kişi "Sistem" içeren ilanları da bulur.

### Adım 7: Başvuracaklarım
Her kartta "Listeme ekle" / "Listemden çıkar" düğmesi (`class="basvur"`) bulunur. Seçilen ilanların numaraları `localStorage` içinde `basvuracaklarim` anahtarıyla JSON dizisi olarak (örneğin `[2,7]`) saklanır, bu yüzden sayfa yenilense de liste korunur. İlanlar başlığının yanındaki `#liste-sayisi` alanı "Başvuracaklarım: 2" biçiminde sayıyı gösterir ve her ekleme ya da çıkarmada hemen güncellenir. Düğmeler için tek bir olay dinleyicisi `#ilanlar` üzerinde durur (olay delegasyonu), bu yüzden süzülmüş kartlarda da çalışır.

### Adım 8: Modüllere bölmek
Veri getirme işi `veri.js` dosyasındaki `ilanlariGetir(adres)` işlevine taşındı; yanıt başarısızsa bu işlev durum kodlu bir hata fırlatır. `app.js`, işlevi dosyanın ilk satırındaki `import { ilanlariGetir } from "./veri.js";` ile kullanır ve `index.html` içinde `app.js` betiği `type="module"` ile yüklenir.

## Dosyalar

| Dosya | Görevi |
| --- | --- |
| `index.html` | Sayfanın yapısı: ilan listesi, süzgeç ve başvuru formu |
| `stil.css` | Tema, duyarlı düzen ve bileşen stilleri |
| `app.js` | İlanları çizer, süzgeci ve "Başvuracaklarım" listesini yönetir (ES modülü) |
| `veri.js` | `ilanlariGetir(adres)`: ilan verisini getirir ve hataları bildirir |
| `form.js` | Başvuru formunun davranışı |
| `ilanlar.json` | İlan verileri |

## Çalıştırma

Sayfa `fetch` ve ES modülleri kullandığı için dosyaya çift tıklayarak (`file://`) açıldığında çalışmaz. Projeyi VS Code'da **Live Server** eklentisiyle ya da herhangi bir yerel sunucuyla açın; GitHub Pages üzerinde ayrıca bir ayar gerekmez.

## Doğrulama

Uygulama, yerel bir HTTP sunucusunda otomatik bir tarayıcı testiyle (başsız Chromium) denendi; testte depodaki son kodla aynı dosyalar kullanıldı (altbilgideki metin dışında). Bu testte şunlar kontrol edildi:

- 10 ilanın yüklenmesi ve dört durum: yükleniyor, ilan yok (boş liste), hata (404, bozuk JSON ve bağlantı hatası) ve veri geldi.
- Alan süzgeci, büyük/küçük harfe ve Türkçe i/ı farkına duyarlı olmayan arama ve ikisinin birlikte kullanımı.
- İlan ekleme ve çıkarma, düğme metinleri, sayacın anında güncellenmesi ve listenin sayfa yenilendikten sonra korunması.
- Formun geçerli verilerle gönderilmesi ve geçersiz verilerin (boş alan, hatalı e-posta, hatalı telefon, hatalı bağlantı, seçilmeyen alan, işaretlenmeyen onay) reddedilmesi.
- 1200 ve 375 piksel genişlikte düzen; sayfanın konsolunda hata ve başarısız ağ isteği çıkmaması; erişilebilirlik aracı axe-core'un ihlal bulmaması.

Şunlar denenmedi: Chromium dışındaki tarayıcılar, gerçek mobil cihazlar, ekran okuyucular, VS Code Live Server eklentisinin kendisi (eşdeğer bir yerel sunucu kullanıldı) ve GitHub Pages üzerindeki yayın sürümünün tarayıcıda çalışması.

## Yapay zekâ araçlarının kullanımı

Bu proje için **Claude** (Anthropic) kullanıldı. Bu bölüm yalnızca Claude'un yaptığı işleri anlatır.

- **Adım 7 ve Adım 8:** Claude, bu iki adımın kodunu yazdı: düğme, `localStorage` listesi, olay delegasyonu ve sayaç (Adım 7); `veri.js`, `import` satırı ve `type="module"` değişikliği (Adım 8). Ayrıca `localStorage`, `JSON.stringify`, `JSON.parse`, `Number(...)`, `export`, `import` ve modül kapsamı konularını açıkladı.
- **Adım 0–6:** Bu adımların kodu Claude'a hazır olarak verildi. Claude bu kodu değiştirmedi; yalnızca Adım 7 ve 8 için mevcut kodu inceledi ve üzerine ekleme yaptı.
- **Test ve denetim:** Claude, uygulamayı kendi ortamında otomatik tarayıcı testleriyle denedi; proje dosyalarını, README'yi ve Git geçmişini salt okunur olarak denetledi. Test betikleri depoya eklenmedi.
- **README:** Bu belgeyi Claude hazırladı.
- **Git:** Claude hiçbir commit ya da push yapmadı; depoya yükleme işlemlerini öğrenci yaptı.