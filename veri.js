// veri.js: ilan verisini sunucudan getiren modül. Arayüze (DOM) dokunmaz.
// export: bu işlev başka dosyalardan import ile kullanılabilir.
export async function ilanlariGetir(adres) {
  const yanit = await fetch(adres);

  // Yanıt başarılı değilse (örneğin 404) hata fırlatılır; mesajda durum kodu yazar.
  if (!yanit.ok) {
    throw new Error("Sunucu yanıtı başarısız (durum kodu: " + yanit.status + ")");
  }

  return await yanit.json(); // Yanıtın gövdesi JSON olarak okunup döndürülür.
}