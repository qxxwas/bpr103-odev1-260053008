import { menu as MENU_URUNLERI } from "./menuVerisi.js";
import { Depolama } from "./depolama.js";
import { Ortak } from "./ortak.js";
(() => {
    let seciliKategori = localStorage.getItem("lunara_kategori") || "Tümü";
    let vejetaryen = false;
    let aramaMetni = "";

    const fiyatBicimle = (tutar) => `${Number(tutar).toLocaleString("tr-TR")} TL`;

    function kategorileriOlustur() {
        const kapsayici = document.getElementById("kategori-filtreleri");
        if (!kapsayici) return;

        const kategoriler = ["Tümü", ...new Set(MENU_URUNLERI.map((u) => u.kategori))];
        kapsayici.innerHTML = "";

        kategoriler.forEach((kategori) => {
            const dugme = document.createElement("button");
            dugme.type = "button";
            dugme.className = "filtre-dugmesi";
            if (kategori === seciliKategori) {
                dugme.classList.add("aktif");
            }
            dugme.textContent = kategori;
            dugme.setAttribute("aria-pressed", String(kategori === seciliKategori));

            dugme.addEventListener("click", () => {
                seciliKategori = kategori;
                localStorage.setItem("lunara_kategori", kategori);
                kategorileriOlustur();
                urunleriCiz();
            });

            kapsayici.appendChild(dugme);
        });
    }

    function filtrelenmisUrunler() {
        const kucukArama = aramaMetni.trim().toLocaleLowerCase("tr-TR");
        return MENU_URUNLERI.filter((urun) => {
            const kategoriUygun = seciliKategori === "Tümü" || urun.kategori === seciliKategori;
            if (!kategoriUygun || (vejetaryen && !urun.vejetaryen)) return false;
            if (!kucukArama) return true;

            const icerik = `${urun.ad} ${urun.aciklama} ${urun.kategori}`.toLocaleLowerCase("tr-TR");
            return icerik.includes(kucukArama);
        });
    }

    function urunleriCiz() {
        const liste = document.getElementById("menu-listesi");
        const sonucBilgi = document.getElementById("menu-sonuc-bilgisi");
        if (!liste) return;

        const urunler = filtrelenmisUrunler();

        if (sonucBilgi) {
            sonucBilgi.textContent = `${urunler.length} ürün gösteriliyor`;
            if (urunler.length) { let ucuz = urunler[0]; for (const u of urunler) if (u.fiyat < ucuz.fiyat) ucuz = u; sonucBilgi.textContent += ` · En uygun: ${ucuz.ad} (${ucuz.fiyat} TL)`; };
        }

        liste.innerHTML = "";

        if (urunler.length === 0) {
            const bosMesaj = document.createElement("div");
            bosMesaj.className = "kart bos-durum";
            bosMesaj.innerHTML =
                "<p>Aramanıza veya seçtiğiniz kategoriye uygun ürün bulunamadı.</p>";
            liste.appendChild(bosMesaj);
            return;
        }

        urunler.forEach((urun) => {
            const kart = document.createElement("article");
            kart.className = "kart urun-karti";
            if (urun.yeni) { const etiket = document.createElement("span"); etiket.className = "yeni-etiket"; etiket.textContent = "Yeni"; kart.append(etiket); }

            const gorselKapsayici = document.createElement("div");
            gorselKapsayici.className = "urun-gorsel-kapsayici";

            const gorsel = document.createElement("img");
            gorsel.src = urun.gorsel;
            gorsel.alt = urun.ad;
            gorsel.loading = "lazy";
            gorsel.className = "urun-gorsel";
            gorselKapsayici.appendChild(gorsel);

            const icerik = document.createElement("div");
            icerik.className = "urun-icerik";

            const kategoriEtiketi = document.createElement("span");
            kategoriEtiketi.className = "kategori-etiketi";
            kategoriEtiketi.textContent = urun.kategori + (urun.vejetaryen ? " · Vejetaryen" : "");

            const baslik = document.createElement("h2");
            baslik.className = "urun-baslik";
            baslik.textContent = urun.ad;

            const aciklama = document.createElement("p");
            aciklama.className = "urun-aciklama";
            aciklama.textContent = urun.aciklama;

            const altSatir = document.createElement("div");
            altSatir.className = "urun-alt";

            const fiyat = document.createElement("span");
            fiyat.className = "urun-fiyat";
            fiyat.textContent = fiyatBicimle(urun.fiyat);

            const ekleDugmesi = document.createElement("button");
            ekleDugmesi.type = "button";
            ekleDugmesi.dataset.id = urun.id;
            ekleDugmesi.className = "dugme dugme-kucuk";
            ekleDugmesi.textContent = "Sepete Ekle";
            ekleDugmesi.addEventListener("click", () => {
                if (Depolama.sepetiGetir().some(k => k.id === urun.id && k.adet >= 10)) { document.querySelector(".sepet-uyari").textContent = "Bir üründen en fazla 10 adet ekleyebilirsiniz."; return; }
                document.querySelector(".sepet-uyari").textContent = "";
                Depolama.sepeteEkle(urun);
                Ortak.sepetSayaciniGuncelle();
                sepetiCiz();

                ekleDugmesi.textContent = "Eklendi ✓";
                setTimeout(() => {
                    ekleDugmesi.textContent = "Sepete Ekle";
                }, 900);
            });

            altSatir.append(fiyat, ekleDugmesi);
            icerik.append(kategoriEtiketi, baslik, aciklama, altSatir);
            kart.append(gorselKapsayici, icerik);
            liste.appendChild(kart);
        });
    }

    function sepetiCiz() {
        const sepetListesi = document.getElementById("sepet-listesi");
        const toplamAdetEl = document.getElementById("sepet-toplam-adet");
        const toplamFiyatEl = document.getElementById("sepet-toplam-fiyat");
        const temizleDugmesi = document.getElementById("sepet-temizle");
        if (!sepetListesi) return;

        const sepet = Depolama.sepetiGetir();
        sepetListesi.innerHTML = "";

        if (toplamAdetEl) {
            toplamAdetEl.textContent = String(Depolama.sepetToplamAdet());
        }
        if (toplamFiyatEl) {
            toplamFiyatEl.textContent = fiyatBicimle(Depolama.sepetToplamTutar());
        }
        if (temizleDugmesi) {
            temizleDugmesi.disabled = sepet.length === 0;
        }

        if (sepet.length === 0) {
            const bosEl = document.createElement("p");
            bosEl.className = "sepet-bos";
            bosEl.textContent = "Sepetiniz şu anda boş. Menüden ürün ekleyebilirsiniz.";
            sepetListesi.appendChild(bosEl);
            return;
        }

        sepet.forEach((kalem) => {
            const satir = document.createElement("div");
            satir.className = "sepet-satiri";

            const bilgi = document.createElement("div");
            bilgi.className = "sepet-urun-bilgi";

            const adEl = document.createElement("strong");
            adEl.textContent = kalem.ad;

            const birimEl = document.createElement("span");
            birimEl.className = "sepet-birim-fiyat";
            const satirTutar = (Number(kalem.fiyat) || 0) * (Number(kalem.adet) || 1);
            birimEl.textContent = `${fiyatBicimle(kalem.fiyat)} × ${kalem.adet} = ${fiyatBicimle(satirTutar)}`;

            bilgi.append(adEl, birimEl);

            const kontroller = document.createElement("div");
            kontroller.className = "sepet-kontroller";

            const azaltBtn = document.createElement("button");
            azaltBtn.type = "button";
            azaltBtn.className = "adet-dugmesi";
            azaltBtn.textContent = "−";
            azaltBtn.setAttribute("aria-label", `${kalem.ad} adedini azalt`);
            azaltBtn.addEventListener("click", () => {
                Depolama.sepetAdetGuncelle(kalem.id, (Number(kalem.adet) || 1) - 1);
                Ortak.sepetSayaciniGuncelle();
                sepetiCiz();
            });

            const adetEl = document.createElement("span");
            adetEl.className = "sepet-adet";
            adetEl.textContent = String(kalem.adet);

            const artirBtn = document.createElement("button");
            artirBtn.type = "button";
            artirBtn.className = "adet-dugmesi";
            artirBtn.textContent = "+";
            artirBtn.setAttribute("aria-label", `${kalem.ad} adedini artır`);
            artirBtn.addEventListener("click", () => {
                if (kalem.adet >= 10) { document.querySelector(".sepet-uyari").textContent = "Bir üründen en fazla 10 adet ekleyebilirsiniz."; return; }
                Depolama.sepetAdetGuncelle(kalem.id, (Number(kalem.adet) || 1) + 1);
                Ortak.sepetSayaciniGuncelle();
                sepetiCiz();
            });

            const silBtn = document.createElement("button");
            silBtn.type = "button";
            silBtn.className = "sil-dugmesi";
            silBtn.textContent = "Sil";
            silBtn.setAttribute("aria-label", `${kalem.ad} ürününü sepetten çıkar`);
            silBtn.addEventListener("click", () => {
                Depolama.sepettenCikar(kalem.id);
                Ortak.sepetSayaciniGuncelle();
                sepetiCiz();
            });

            kontroller.append(azaltBtn, adetEl, artirBtn, silBtn);
            satir.append(bilgi, kontroller);
            sepetListesi.appendChild(satir);
        });
    }

    function baslat() {
        const aramaKutusu = document.getElementById("urun-arama");
        const temizleDugmesi = document.getElementById("sepet-temizle");

        document.querySelector(".vejetaryen-filtre").addEventListener("click", e => { vejetaryen = !vejetaryen; e.target.classList.toggle("aktif", vejetaryen); e.target.setAttribute("aria-pressed", vejetaryen); urunleriCiz(); });
        kategorileriOlustur();
        urunleriCiz();
        sepetiCiz();

        if (aramaKutusu) {
            aramaKutusu.addEventListener("input", (olay) => {
                aramaMetni = olay.target.value;
                urunleriCiz();
            });
        }

        if (temizleDugmesi) {
            temizleDugmesi.addEventListener("click", () => {
                Depolama.sepetiTemizle();
                Ortak.sepetSayaciniGuncelle();
                sepetiCiz();
            });
        }

        window.addEventListener("storage", (olay) => {
            if (olay.key === Depolama.ANAHTARLAR.SEPET) {
                sepetiCiz();
            }
        });
    }

    document.addEventListener("DOMContentLoaded", baslat);
})();
