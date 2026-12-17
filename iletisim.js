/* iletisim.js - Masa rezervasyon formu dogrulama ve istemci tarafli onay mesaji */

(() => {
    function bugunIso() {
        const simdi = new Date();
        const yil = simdi.getFullYear();
        const ay = String(simdi.getMonth() + 1).padStart(2, "0");
        const gun = String(simdi.getDate()).padStart(2, "0");
        return `${yil}-${ay}-${gun}`;
    }

    function hataGoster(alan, mesaj) {
        const hataEl = document.getElementById(`${alan.id}-hata`);
        alan.classList.add("gecersiz");
        alan.setAttribute("aria-invalid", "true");
        if (hataEl) {
            hataEl.textContent = mesaj;
        }
    }

    function hataTemizle(alan) {
        const hataEl = document.getElementById(`${alan.id}-hata`);
        alan.classList.remove("gecersiz");
        alan.removeAttribute("aria-invalid");
        if (hataEl) {
            hataEl.textContent = "";
        }
    }

    function formuDogrula(form) {
        const adSoyad = form.elements["adSoyad"];
        const eposta = form.elements["eposta"];
        const telefon = form.elements["telefon"];
        const tarih = form.elements["tarih"];
        const saat = form.elements["saat"];
        const kisiSayisi = form.elements["kisiSayisi"];
        const alan = form.elements["alan"];

        const alanlar = [adSoyad, eposta, telefon, tarih, saat, kisiSayisi, alan];
        alanlar.forEach(hataTemizle);

        let ilkHataliAlan = null;
        const isaretliHata = (el, mesaj) => {
            hataGoster(el, mesaj);
            if (!ilkHataliAlan) ilkHataliAlan = el;
        };

        if (adSoyad.value.trim().length < 3) {
            isaretliHata(adSoyad, "Lütfen en az 3 karakterli ad ve soyad girin.");
        }

        const epostaDeseni = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!epostaDeseni.test(eposta.value.trim())) {
            isaretliHata(eposta, "Lütfen geçerli bir e-posta adresi girin (ör. ad@alanadi.com).");
        }

        const rakamlar = telefon.value.replace(/\D/g, "");
        if (rakamlar.length < 10 || rakamlar.length > 13) {
            isaretliHata(telefon, "Lütfen 10–13 haneli geçerli bir telefon numarası girin.");
        }

        if (!tarih.value) {
            isaretliHata(tarih, "Lütfen bir rezervasyon tarihi seçin.");
        } else if (tarih.value < bugunIso()) {
            isaretliHata(tarih, "Geçmiş bir tarih için rezervasyon oluşturulamaz.");
        }

        if (!saat.value) {
            isaretliHata(saat, "Lütfen bir saat seçin.");
        } else if (saat.value < "08:30" || saat.value > "22:30") {
            isaretliHata(saat, "Rezervasyon saatleri 08:30 ile 22:30 arasındadır.");
        }

        const kisi = Number(kisiSayisi.value);
        if (!Number.isInteger(kisi) || kisi < 1 || kisi > 12) {
            isaretliHata(kisiSayisi, "Kişi sayısı 1 ile 12 arasında olmalıdır.");
        }

        if (!alan.value) {
            isaretliHata(alan, "Lütfen oturma alanı tercihinizi seçin.");
        }

        if (ilkHataliAlan) {
            ilkHataliAlan.focus();
            return false;
        }

        return true;
    }

    function baslat() {
        const form = document.getElementById("rezervasyon-formu");
        const sonucKutusu = document.getElementById("rezervasyon-sonuc");
        const tarihAlani = document.getElementById("tarih");
        if (!form) return;

        if (tarihAlani) {
            tarihAlani.min = bugunIso();
        }

        form.querySelectorAll("input, select, textarea").forEach((el) => {
            el.addEventListener("input", () => hataTemizle(el));
            el.addEventListener("change", () => hataTemizle(el));
        });

        form.addEventListener("submit", (olay) => {
            olay.preventDefault();

            if (!formuDogrula(form)) {
                if (sonucKutusu) {
                    sonucKutusu.hidden = true;
                }
                return;
            }

            const adSoyad = form.elements["adSoyad"].value.trim();
            const eposta = form.elements["eposta"].value.trim();
            const telefon = form.elements["telefon"].value.trim();
            const tarih = form.elements["tarih"].value;
            const saat = form.elements["saat"].value;
            const kisiSayisi = form.elements["kisiSayisi"].value;
            const alan = form.elements["alan"].value;
            const not = form.elements["not"].value.trim();

            if (sonucKutusu) {
                sonucKutusu.innerHTML = "";
                const baslik = document.createElement("h3");
                baslik.textContent = "Rezervasyon Ön Özeti Oluşturuldu";

                const bilgi = document.createElement("p");
                bilgi.textContent = `Sayın ${adSoyad}, ${tarih} tarihinde saat ${saat} için ${kisiSayisi} kişilik (${alan}) masa talebiniz doğrulandı.`;

                const detay = document.createElement("p");
                detay.className = "form-alt-bilgi";
                detay.textContent = `İletişim: ${telefon} | ${eposta}${not ? ` | Not: ${not}` : ""}`;

                const uyari = document.createElement("p");
                uyari.className = "sunucu-uyari";
                uyari.textContent =
                    "Önemli Not: Bu form gerçek bir sunucuya veya rezervasyon sistemine bağlı değildir; bilgileriniz sunucuya gönderilmemiştir.";

                sonucKutusu.append(baslik, bilgi, detay, uyari);
                sonucKutusu.hidden = false;
                sonucKutusu.scrollIntoView({ behavior: "smooth", block: "nearest" });
            }

            form.reset();
            if (tarihAlani) {
                tarihAlani.min = bugunIso();
            }
        });
    }

    document.addEventListener("DOMContentLoaded", baslat);
})();
