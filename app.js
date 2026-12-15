// app.js: ilanlar.json dosyasını okur ve ilanları kart olarak sayfaya basar.
// Sayfayı Live Server ile açın. file:// ile açılan sayfada fetch çalışmaz.

const ADRES = "ilanlar.json";
const $ = (secici) => document.querySelector(secici);

const ALAN_ADI = { "on-yuz": "Ön yüz", "arka-uc": "Arka uç", veri: "Veri", sistem: "Sistem" };

let ilanlar = [];
let yuklendi = false; // veri başarıyla geldi mi? (süzgeç, hata/yükleniyor durumunu bozmasın)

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

  li.append(baslik, firma, bilgi, aciklama);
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

baslat();