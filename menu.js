/* menu.js - LUNARA Beach Cafe menu katalogu, filtreleme, arama ve sepet yonetimi */

const MENU_URUNLERI = [
    /* 1. Sicak Kahveler */
    {
        id: "lunara-espresso",
        ad: "Lunara Signature Espresso",
        kategori: "Sıcak Kahveler",
        fiyat: 95,
        gorsel: "gorseller/urun-lunara-espresso.jpg",
        aciklama: "Etiyopya ve Kolombiya çekirdeklerinden çift shot, yoğun ve kadifemsi krema."
    },
    {
        id: "altin-kakuleli-latte",
        ad: "Altın Kakuleli Latte",
        kategori: "Sıcak Kahveler",
        fiyat: 145,
        gorsel: "gorseller/urun-altin-kakuleli-latte.jpg",
        aciklama: "Taze çekilmiş espresso, ipeksi sıcak süt ve hafif kakule ile zerdeçal dokunuşu."
    },
    {
        id: "akdeniz-cortado",
        ad: "Akdeniz Cortado",
        kategori: "Sıcak Kahveler",
        fiyat: 120,
        gorsel: "gorseller/urun-akdeniz-cortado.jpg",
        aciklama: "Eşit oranda çift shot espresso ve buharla ısıtılmış pürüzsüz süt dengesi."
    },
    {
        id: "damla-sakizli-turk-kahvesi",
        ad: "Kumda Damla Sakızlı Türk Kahvesi",
        kategori: "Sıcak Kahveler",
        fiyat: 110,
        gorsel: "gorseller/urun-damla-sakizli-turk-kahvesi.jpg",
        aciklama: "Orta kavrum çekirdekten bakır cezvede hazırlanmış, gül lokumu eşliğinde."
    },

    /* 2. Soguk Kahveler */
    {
        id: "buzlu-americano",
        ad: "Buzlu Americano",
        kategori: "Soğuk Kahveler",
        fiyat: 125,
        gorsel: "gorseller/urun-buzlu-americano.jpg",
        aciklama: "Kristal buz ve soğuk su üzerine taze çekilmiş çift shot özel harman espresso."
    },
    {
        id: "portakalli-cold-brew",
        ad: "Alanya Portakallı Cold Brew",
        kategori: "Soğuk Kahveler",
        fiyat: 165,
        gorsel: "gorseller/urun-portakalli-cold-brew.jpg",
        aciklama: "18 saat soğuk demlenen kahve ve taze sıkılmış Alanya portakal dilimleri."
    },
    {
        id: "buzlu-spanish-latte",
        ad: "Buzlu Spanish Latte",
        kategori: "Soğuk Kahveler",
        fiyat: 160,
        gorsel: "gorseller/urun-buzlu-spanish-latte.jpg",
        aciklama: "Yoğun espresso, soğuk süt ve hafif karamelize edilmiş yoğunlaştırılmış süt."
    },
    {
        id: "biberiyeli-espresso-tonic",
        ad: "Biberiyeli Espresso Tonic",
        kategori: "Soğuk Kahveler",
        fiyat: 170,
        gorsel: "gorseller/urun-biberiyeli-espresso-tonic.jpg",
        aciklama: "Soğuk tonik, misket limonu kabuğu, taze biberiye dalı ve çift shot espresso."
    },

    /* 3. Kahvalti & Kruvasan */
    {
        id: "fransiz-tereyagli-kruvasan",
        ad: "Fransız Tereyağlı Kruvasan",
        kategori: "Kahvaltı & Kruvasan",
        fiyat: 135,
        gorsel: "gorseller/urun-fransiz-tereyagli-kruvasan.jpg",
        aciklama: "Her sabah taş fırından sıcak çıkan, kat kat çıtır el yapımı tereyağlı kruvasan."
    },
    {
        id: "avokado-pose-tost",
        ad: "Poşe Yumurta & Avokado Tost",
        kategori: "Kahvaltı & Kruvasan",
        fiyat: 265,
        gorsel: "gorseller/urun-avokado-pose-tost.jpg",
        aciklama: "Ekşi maya ekmeği üzerinde ezilmiş avokado, poşe yumurta ve çörek otu."
    },
    {
        id: "lunara-sahil-kahvaltisi",
        ad: "Lunara Sahil Kahvaltı Tabağı",
        kategori: "Kahvaltı & Kruvasan",
        fiyat: 390,
        gorsel: "gorseller/urun-lunara-sahil-kahvaltisi.jpg",
        aciklama: "Ezine peyniri, Akdeniz zeytinleri, bal-kaymak, çeri domates ve sıcak simit."
    },
    {
        id: "bademli-kruvasan",
        ad: "Fırınlanmış Bademli Kruvasan",
        kategori: "Kahvaltı & Kruvasan",
        fiyat: 175,
        gorsel: "gorseller/urun-bademli-kruvasan.jpg",
        aciklama: "İçi badem kremasıyla doldurulmuş, üzeri kavrulmuş file bademli kruvasan."
    },

    /* 4. Tatlilar */
    {
        id: "orman-meyveli-san-sebastian",
        ad: "Orman Meyveli San Sebastian",
        kategori: "Tatlılar",
        fiyat: 230,
        gorsel: "gorseller/urun-orman-meyveli-san-sebastian.jpg",
        aciklama: "İçi akışkan yanık cheesecake, ev yapımı frambuaz ve böğürtlen sosuyla."
    },
    {
        id: "antep-fistikli-tiramisu",
        ad: "Antep Fıstıklı Tiramisu",
        kategori: "Tatlılar",
        fiyat: 240,
        gorsel: "gorseller/urun-antep-fistikli-tiramisu.jpg",
        aciklama: "Mascarpone kreması, espresso ile ıslatılmış kedi dili ve kavrulmuş Antep fıstığı."
    },
    {
        id: "alanya-limonlu-tart",
        ad: "Alanya Limonlu Mereng Tart",
        kategori: "Tatlılar",
        fiyat: 195,
        gorsel: "gorseller/urun-alanya-limonlu-tart.jpg",
        aciklama: "Kıtır badem hamuru içinde ferah limon kreması ve hafif karamelize mereng."
    },
    {
        id: "cikolatali-sufle",
        ad: "Sıcak Bitter Çikolatalı Sufle",
        kategori: "Tatlılar",
        fiyat: 225,
        gorsel: "gorseller/urun-cikolatali-sufle.jpg",
        aciklama: "%70 Belçika bitter çikolatası ve yanında vanilya çubuklu dondurma ile."
    },

    /* 5. Serinleticiler & Mocktail */
    {
        id: "hibiskus-nane-limonata",
        ad: "Hibiskus & Nane Limonata",
        kategori: "Serinleticiler & Mocktail",
        fiyat: 135,
        gorsel: "gorseller/urun-hibiskus-nane-limonata.jpg",
        aciklama: "Soğuk demlenmiş hibiskus çiçeği, taze sıkılmış limon suyu ve bahçe nanesi."
    },
    {
        id: "akdeniz-nar-spritz",
        ad: "Akdeniz Nar Spritz (Alkolsüz)",
        kategori: "Serinleticiler & Mocktail",
        fiyat: 155,
        gorsel: "gorseller/urun-akdeniz-nar-spritz.jpg",
        aciklama: "Taze sıkılmış nar suyu, misket limonu, taze biberiye ve doğal maden suyu."
    },
    {
        id: "buzlu-hindistan-cevizli-matcha",
        ad: "Buzlu Hindistan Cevizli Matcha",
        kategori: "Serinleticiler & Mocktail",
        fiyat: 175,
        gorsel: "gorseller/urun-buzlu-hindistan-cevizli-matcha.jpg",
        aciklama: "Seremoni kalitesinde Japon matcha çayı ve soğutulmuş hindistan cevizi sütü."
    },
    {
        id: "seftali-buzlu-cay",
        ad: "Ev Yapımı Şeftalili Soğuk Çay",
        kategori: "Serinleticiler & Mocktail",
        fiyat: 130,
        gorsel: "gorseller/urun-seftali-buzlu-cay.jpg",
        aciklama: "Beyaz çay demlemesi, taze şeftali püresi ve ince limon dilimleri."
    },

    /* 6. Sahil Atistirmaliklari */
    {
        id: "burrata-bruschetta",
        ad: "Burrata & Domates Bruschetta",
        kategori: "Sahil Atıştırmalıkları",
        fiyat: 280,
        gorsel: "gorseller/urun-burrata-bruschetta.jpg",
        aciklama: "Kızarmış ekşi maya ekmeği üzerinde taze burrata, sızma zeytinyağı ve fesleğen."
    },
    {
        id: "izgara-hellim-kinoa",
        ad: "Izgara Hellimli Kinoa Kasesi",
        kategori: "Sahil Atıştırmalıkları",
        fiyat: 310,
        gorsel: "gorseller/urun-izgara-hellim-kinoa.jpg",
        aciklama: "Üç renkli kinoa, ızgara hellim, çeri domates, avokado ve nar ekşili sos."
    },
    {
        id: "pesto-mozzarella-panini",
        ad: "Mozzarella & Pesto Panini",
        kategori: "Sahil Atıştırmalıkları",
        fiyat: 255,
        gorsel: "gorseller/urun-pesto-mozzarella-panini.jpg",
        aciklama: "Sıcak basılmış ciabatta ekmeğinde taze mozzarella, domates ve fesleğen pesto."
    },
    {
        id: "akdeniz-zeytin-tabagi",
        ad: "Akdeniz Mezze & Zeytin Tabağı",
        kategori: "Sahil Atıştırmalıkları",
        fiyat: 210,
        gorsel: "gorseller/urun-akdeniz-zeytin-tabagi.jpg",
        aciklama: "Kırma yeşil zeytin, kurutulmuş domates ezmesi, kekik yağı ve kıtır grissini."
    }
];

(() => {
    let seciliKategori = "Tümü";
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
            if (!kategoriUygun) return false;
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
            sonucBilgi.textContent = `${urunler.length} ürün listeleniyor`;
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
            kategoriEtiketi.textContent = urun.kategori;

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
            ekleDugmesi.className = "dugme dugme-kucuk";
            ekleDugmesi.textContent = "Sepete Ekle";
            ekleDugmesi.addEventListener("click", () => {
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
