// form.js: başvuru formunun davranışı (sayfa yenilenmez, sunucuya gönderilmez)
const form = document.querySelector("#basvuru");
const ileti = document.querySelector("#basvuru-ileti");

// "submit" olayı yalnızca tarayıcı doğrulaması geçilirse çalışır.
form.addEventListener("submit", (olay) => {
  olay.preventDefault();
  ileti.textContent = "Başvurunuz alındı.";
  form.reset();
});