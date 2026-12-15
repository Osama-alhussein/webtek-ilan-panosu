# Staj ve İş İlanı Panosu

**Ders:** ISE-201 Web Teknolojileri
**Öğrenci:** Osama Alhussein

Bu proje, staj ve iş ilanlarını kart olarak listeleyen, alana ve metne göre süzen, ilgilenilen ilanları tarayıcıda saklayan ve başvuru formu içeren tek sayfalık bir web uygulamasıdır. Yalnızca HTML, CSS ve JavaScript kullanılmıştır; dış kütüphane yoktur.

## Bağlantılar

- **GitHub deposu:** https://github.com/Osama-alhussein/webtek-ilan-panosu
- **GitHub Pages:** https://osama-alhussein.github.io/webtek-ilan-panosu/

## Ödev adımları

- **Adım 0 – Proje ve yayın hazırlığı:** Proje GitHub'da bir depo olarak açıldı ve GitHub Pages ile yayımlanacak şekilde ayarlandı.
- **Adım 1 – Sayfa iskeleti:** `index.html` içinde `header`, `nav`, `main`, `section` ve `footer` gibi anlamlı etiketler kullanıldı; sayfa dili Türkçe (`lang="tr"`) olarak belirtildi ve mobil görünüm için `viewport` etiketi eklendi.
- **Adım 2 – Stil dosyası:** `stil.css` içinde renkler tek bir ton değerinden türetilen CSS değişkenleriyle tanımlandı; klavye odağı belirgin yapıldı ve hareketi azaltmayı tercih eden kullanıcılar için yumuşak kaydırma kapatıldı.
- **Adım 3 – Başvuru formu:** Formda ad soyad, e-posta, cep telefonu, bağlantı, ilgi alanı ve onay kutusu alanları bulunur; doğrulama tarayıcının kendi kurallarıyla (`required`, `type="email"`, `pattern`, `type="url"`) yapılır. `form.js` gönderimde sayfayı yenilemez, "Başvurunuz alındı." iletisini gösterir ve formu sıfırlar.
- **Adım 4 – İlan kartları ve ızgara:** İlanlar `ilanlar.json` dosyasından `fetch` ile okunur ve her ilan için JavaScript ile bir kart oluşturulur. Kartlar CSS Grid ile yerleştirilir; sütun sayısı ekran genişliğine göre kendiliğinden değişir.
- **Adım 5 – Durum iletileri:** Sayfa dört durumu ayrı ayrı gösterir: yükleniyor, ilan yok, hata ve ilanlar yüklendi. Sunucu yanıtı başarısız olursa hata iletisinde durum kodu da yazar.
- **Adım 6 – Süzgeç ve arama:** Kullanıcı alana göre süzebilir ve pozisyon ya da firma adında arama yapabilir; ikisi birlikte uygulanır. Arama Türkçe büyük/küçük harf kurallarını dikkate alır, yani "SISTEM" yazan kişi "Sistem" içeren ilanları da bulur.
- **Adım 7 – Başvuracaklarım:** Her kartta "Listeme ekle" / "Listemden çıkar" düğmesi (`class="basvur"`) bulunur. Seçilen ilanların numaraları `localStorage` içinde `basvuracaklarim` anahtarıyla JSON dizisi olarak (örneğin `[2,7]`) saklanır; sayfa yenilense de liste korunur ve ilanlar başlığının yanındaki `#liste-sayisi` alanında "Başvuracaklarım: 2" biçiminde sayı gösterilir. Düğmeler için tek bir olay dinleyicisi `#ilanlar` üzerinde durur (olay delegasyonu).
- **Adım 8 – ES modüllerine bölmek:** Veri getirme işi `veri.js` dosyasındaki `ilanlariGetir(adres)` işlevine taşındı ve `app.js` bu işlevi `import { ilanlariGetir } from "./veri.js";` satırıyla kullanır. Bunun için `index.html` içinde `app.js` betiği `type="module"` ile yüklenir.

## Dosyalar

| Dosya | Görevi |
| --- | --- |
| `index.html` | Sayfanın yapısı: ilan listesi, süzgeç ve başvuru formu |
| `stil.css` | Tüm görünüm ve duyarlı (mobil uyumlu) düzen |
| `app.js` | İlanları çizer, süzgeci ve "Başvuracaklarım" listesini yönetir (ES modülü) |
| `veri.js` | `ilanlariGetir(adres)`: ilan verisini getirir ve hataları bildirir |
| `form.js` | Başvuru formunun davranışı |
| `ilanlar.json` | İlan verileri |

## Çalıştırma

Sayfa `fetch` ve ES modülleri kullandığı için dosyaya çift tıklayarak (`file://`) açıldığında çalışmaz. Projeyi VS Code'da **Live Server** eklentisiyle ya da herhangi bir yerel sunucuyla açın; GitHub Pages üzerinde ayrıca bir ayar gerekmez.

## Doğrulama

Adım 7 ve Adım 8 sonrasında uygulama, yerel bir HTTP sunucusunda otomatik bir tarayıcı testiyle (başsız Chromium) denendi. Bu testte şunlar kontrol edildi: 10 ilanın yüklenmesi, `ilanlariGetir` işlevinin veriyi döndürmesi ve 404'te durum kodlu hata vermesi, alan süzgeci ile aramanın çalışması, ilan ekleme/çıkarmanın ve sayacın doğru güncellenmesi, listenin sayfa yenilendikten sonra korunması, başvuru formunun geçerli verilerle gönderilmesi, dar ekranda tek sütun düzeni ve hata durumunun (404 ve bozuk JSON) gösterilmesi.

Şunlar denenmedi: Chromium dışındaki tarayıcılar, gerçek mobil cihazlar, ekran okuyucular, formun geçersiz verilerle verdiği uyarılar ve GitHub Pages üzerindeki yayın sürümü.

## Yapay zekâ araçlarının kullanımı

- **Kullanılan araç:** Claude (Anthropic).
- **Adım 7 (Başvuracaklarım):** Claude, mevcut `app.js`, `index.html` ve `stil.css` dosyalarına düğmeyi, `localStorage` işlemlerini, olay delegasyonunu ve sayacı ekledi; `localStorage`, `JSON.stringify`, `JSON.parse` ve `Number(...)` konularını açıkladı.
- **Adım 8 (ES modülleri):** Claude, `veri.js` dosyasını oluşturdu, veri getirme kodunu `app.js` içinden buraya taşıdı, `index.html` içindeki betik etiketini güncelledi ve `export`, `import`, modül kapsamı ile `type="module"` gereksinimini açıkladı.
- **Testler:** Yukarıdaki "Doğrulama" bölümündeki testleri Claude yazdı ve kendi ortamında çalıştırdı. Testler teslim edilen dosyalara dâhil değildir.
- **Dokümantasyon:** Bu README taslağını Claude hazırladı.
- **Diğer adımlar:** [Öğrenci dolduracak: Adım 0–6'da yapay zekâ kullanıldıysa nerede ve nasıl kullanıldığını, kullanılmadıysa "kullanılmadı" olarak yazın.]
- **Öğrencinin payı:** [Öğrenci dolduracak: Claude'un ürettiği kodu nasıl incelediğinizi ve kendi yaptığınız işleri yazın.]