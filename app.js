// app.js: ilanlar.json dosyasını okur ve ilanları kart olarak sayfaya basar.
// Sayfayı Live Server ile açın. file:// ile açılan sayfada fetch çalışmaz.

const ADRES = "ilanlar.json";
const $ = (secici) => document.querySelector(secici);

const ANAHTAR = "basvuracaklarim"; // localStorage anahtarı (değiştirmeyin)

const ALAN_ADI = { "on-yuz": "Ön yüz", "arka-uc": "Arka uç", veri: "Veri", sistem: "Sistem" };

let ilanlar = [];
let yuklendi = false; // veri başarıyla geldi mi? (süzgeç, hata/yükleniyor durumunu bozmasın)

// ---------- Başvuracaklarım (Adım 7) ----------
// localStorage yalnızca metin saklar; bu yüzden sayı dizisi JSON metnine çevrilir.
function oku() {
  try {
    const ham = localStorage.getItem(ANAHTAR);            // örn. "[2,7]" ya da null
    const dizi = ham === null ? [] : JSON.parse(ham);     // metin -> dizi
    if (!Array.isArray(dizi)) return [];
    return dizi.map(Number).filter(Number.isFinite);      // yalnızca geçerli sayılar kalsın
  } catch {
    return []; // bozuk JSON ya da localStorage erişilemiyor: boş liste ile devam et
  }
}

function kaydet() {
  try {
    localStorage.setItem(ANAHTAR, JSON.stringify(secili)); // dizi -> metin, örn. "[2,7]"
  } catch {
    // Depolama dolu ya da kapalıysa sayfa çalışmaya devam eder (liste yalnızca bu oturumda tutulur).
  }
}

let secili = oku(); // kayıtlı ilan kimlikleri (sayı dizisi)

function dugmeMetni(id) {
  return secili.includes(id) ? "Listemden çıkar" : "Listeme ekle";
}

function sayacGuncelle() {
  $("#liste-sayisi").textContent = `Başvuracaklarım: ${secili.length}`;
}

// Dört durum tek yerden yönetilir: yukleniyor, bos, hata, veri.
function durum(tur, mesaj) {
  $("#durum").dataset.durum = tur;
  $("#durum").textContent = mesaj;
}

// Bir ilan nesnesinden bir kart (<li>) üretir.
function kart(ilan) {
  const li = document.createElement("li");
  li.className = "kart";
  li.dataset.id = ilan.id;

  const baslik = document.createElement("h3");
  baslik.textContent = ilan.pozisyon;

  const firma = document.createElement("p");
  firma.textContent = `${ilan.firma} · ${ilan.sehir}`;

  const bilgi = document.createElement("p");
  bilgi.textContent = `${ALAN_ADI[ilan.alan] ?? ilan.alan} · ` +
    `${ilan.tur === "staj" ? "Staj" : "İş"} · son başvuru ${ilan.sonBasvuru}`;

  const aciklama = document.createElement("p");
  aciklama.textContent = ilan.aciklama;

  const dugme = document.createElement("button");
  dugme.type = "button";
  dugme.className = "basvur";
  dugme.textContent = dugmeMetni(Number(ilan.id));
  dugme.setAttribute("aria-pressed", String(secili.includes(Number(ilan.id))));

  li.append(baslik, firma, bilgi, aciklama, dugme);
  return li;
}

// Verilen listeyi #ilanlar içine çizer ve durumu günceller.
function ciz(liste) {
  $("#ilanlar").replaceChildren(...liste.map(kart));
  if (liste.length === 0) durum("bos", "Gösterilecek ilan yok.");
  else durum("veri", `${liste.length} ilan`);
}

// Büyük/küçük harf farkını Türkçe kurallarıyla yok sayar. Her iki taraf da aynı
// işlemden geçer; "ı" ile "i" eşitlenir ki "SISTEM" yazan da "Sistem"i bulabilsin.
function kucult(metin) {
  return metin.toLocaleLowerCase("tr").replace(/ı/g, "i");
}

// Seçili alan VE arama metni birlikte uygulanır; ilan ikisine de uyuyorsa kalır.
function filtrele() {
  const alan = $("#alan").value;                    // "" = Tüm alanlar
  const aranan = kucult($("#arama").value.trim());  // "" her metinde bulunur

  return ilanlar.filter((ilan) => {
    const alanUygun = alan === "" || ilan.alan === alan;
    const metinUygun =
      kucult(ilan.pozisyon).includes(aranan) || kucult(ilan.firma).includes(aranan);
    return alanUygun && metinUygun;
  });
}

// Denetimler değişince çalışır. Veri gelmediyse (yükleniyor ya da hata) dokunmaz.
function suzgec() {
  if (!yuklendi) return;
  ciz(filtrele());
}

// Olay delegasyonu: tek dinleyici #ilanlar üzerinde durur. Süzgeç kartları yeniden
// çizse bile dinleyici kaybolmaz, bu yüzden görünen her kartın düğmesi çalışır.
function listeDegistir(olay) {
  const dugme = olay.target.closest(".basvur");
  if (!dugme) return;

  const id = Number(dugme.closest(".kart").dataset.id); // dataset değeri metindir -> sayıya çevir
  const konum = secili.indexOf(id);
  if (konum === -1) secili.push(id);
  else secili.splice(konum, 1);

  kaydet();
  dugme.textContent = dugmeMetni(id);
  dugme.setAttribute("aria-pressed", String(secili.includes(id)));
  sayacGuncelle();
}

async function baslat() {
  durum("yukleniyor", "İlanlar yükleniyor…");
  try {
    const yanit = await fetch(ADRES);

    // TAMAMLAYIN 1: Yanıt başarılı değilse (örneğin 404) bir hata fırlatın.
    // Hata mesajında yanıtın durum kodu yazsın.
    if (!yanit.ok) {
      throw new Error("Sunucu yanıtı başarısız (durum kodu: " + yanit.status + ")");
    }

    ilanlar = await yanit.json(); // TAMAMLAYIN 2: Yanıtın gövdesini JSON olarak okuyun.

    ciz(filtrele()); // 6. adım: ilanları doğrudan değil, süzgeçten geçirerek çiz
    yuklendi = true;
  } catch (hata) {
    durum("hata", "İlanlar yüklenemedi: " + hata.message);
  }
}

$("#alan").addEventListener("change", suzgec);
$("#arama").addEventListener("input", suzgec);
$("#ilanlar").addEventListener("click", listeDegistir);

sayacGuncelle();

baslat();