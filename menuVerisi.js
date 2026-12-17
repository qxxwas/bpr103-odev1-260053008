/* menu.js - LUNARA Beach Cafe menu katalogu, filtreleme, arama ve sepet yonetimi */

export const menu = [
    /* 1. Sicak Kahveler */
    {
        id: 1,
        vejetaryen: true,
        yeni: false,
        ad: "Lunara Signature Espresso",
        kategori: "Sıcak Kahveler",
        fiyat: 95,
        gorsel: "gorseller/urun-lunara-espresso.jpg",
        aciklama: "Etiyopya ve Kolombiya çekirdeklerinden çift shot, yoğun ve kadifemsi krema."
    },
    {
        id: 2,
        vejetaryen: true,
        yeni: false,
        ad: "Altın Kakuleli Latte",
        kategori: "Sıcak Kahveler",
        fiyat: 145,
        gorsel: "gorseller/urun-altin-kakuleli-latte.jpg",
        aciklama: "Taze çekilmiş espresso, ipeksi sıcak süt ve hafif kakule ile zerdeçal dokunuşu."
    },
    {
        id: 3,
        vejetaryen: true,
        yeni: false,
        ad: "Akdeniz Cortado",
        kategori: "Sıcak Kahveler",
        fiyat: 120,
        gorsel: "gorseller/urun-akdeniz-cortado.jpg",
        aciklama: "Eşit oranda çift shot espresso ve buharla ısıtılmış pürüzsüz süt dengesi."
    },
    {
        id: 4,
        vejetaryen: true,
        yeni: false,
        ad: "Kumda Damla Sakızlı Türk Kahvesi",
        kategori: "Sıcak Kahveler",
        fiyat: 110,
        gorsel: "gorseller/urun-damla-sakizli-turk-kahvesi.jpg",
        aciklama: "Orta kavrum çekirdekten bakır cezvede hazırlanmış, gül lokumu eşliğinde."
    },

    /* 2. Soguk Kahveler */
    {
        id: 5,
        vejetaryen: true,
        yeni: false,
        ad: "Buzlu Americano",
        kategori: "Soğuk Kahveler",
        fiyat: 125,
        gorsel: "gorseller/urun-buzlu-americano.jpg",
        aciklama: "Kristal buz ve soğuk su üzerine taze çekilmiş çift shot özel harman espresso."
    },
    {
        id: 6,
        vejetaryen: true,
        yeni: true,
        ad: "Alanya Portakallı Cold Brew",
        kategori: "Soğuk Kahveler",
        fiyat: 165,
        gorsel: "gorseller/urun-portakalli-cold-brew.jpg",
        aciklama: "18 saat soğuk demlenen kahve ve taze sıkılmış Alanya portakal dilimleri."
    },
    {
        id: 7,
        vejetaryen: true,
        yeni: false,
        ad: "Buzlu Spanish Latte",
        kategori: "Soğuk Kahveler",
        fiyat: 160,
        gorsel: "gorseller/urun-buzlu-spanish-latte.jpg",
        aciklama: "Yoğun espresso, soğuk süt ve hafif karamelize edilmiş yoğunlaştırılmış süt."
    },
    {
        id: 8,
        vejetaryen: true,
        yeni: false,
        ad: "Biberiyeli Espresso Tonic",
        kategori: "Soğuk Kahveler",
        fiyat: 170,
        gorsel: "gorseller/urun-biberiyeli-espresso-tonic.jpg",
        aciklama: "Soğuk tonik, misket limonu kabuğu, taze biberiye dalı ve çift shot espresso."
    },

    /* 3. Kahvalti & Kruvasan */
    {
        id: 9,
        vejetaryen: true,
        yeni: true,
        ad: "Fransız Tereyağlı Kruvasan",
        kategori: "Kahvaltı & Kruvasan",
        fiyat: 135,
        gorsel: "gorseller/urun-fransiz-tereyagli-kruvasan.jpg",
        aciklama: "Her sabah taş fırından sıcak çıkan, kat kat çıtır el yapımı tereyağlı kruvasan."
    },
    {
        id: 10,
        vejetaryen: true,
        yeni: false,
        ad: "Poşe Yumurta & Avokado Tost",
        kategori: "Kahvaltı & Kruvasan",
        fiyat: 265,
        gorsel: "gorseller/urun-avokado-pose-tost.jpg",
        aciklama: "Ekşi maya ekmeği üzerinde ezilmiş avokado, poşe yumurta ve çörek otu."
    },
    {
        id: 11,
        vejetaryen: true,
        yeni: false,
        ad: "Lunara Sahil Kahvaltı Tabağı",
        kategori: "Kahvaltı & Kruvasan",
        fiyat: 390,
        gorsel: "gorseller/urun-lunara-sahil-kahvaltisi.jpg",
        aciklama: "Ezine peyniri, Akdeniz zeytinleri, bal-kaymak, çeri domates ve sıcak simit."
    },
    {
        id: 12,
        vejetaryen: true,
        yeni: false,
        ad: "Fırınlanmış Bademli Kruvasan",
        kategori: "Kahvaltı & Kruvasan",
        fiyat: 175,
        gorsel: "gorseller/urun-bademli-kruvasan.jpg",
        aciklama: "İçi badem kremasıyla doldurulmuş, üzeri kavrulmuş file bademli kruvasan."
    },

    /* 4. Tatlilar */
    {
        id: 13,
        vejetaryen: true,
        yeni: true,
        ad: "Orman Meyveli San Sebastian",
        kategori: "Tatlılar",
        fiyat: 230,
        gorsel: "gorseller/urun-orman-meyveli-san-sebastian.jpg",
        aciklama: "İçi akışkan yanık cheesecake, ev yapımı frambuaz ve böğürtlen sosuyla."
    },
    {
        id: 14,
        vejetaryen: true,
        yeni: false,
        ad: "Antep Fıstıklı Tiramisu",
        kategori: "Tatlılar",
        fiyat: 240,
        gorsel: "gorseller/urun-antep-fistikli-tiramisu.jpg",
        aciklama: "Mascarpone kreması, espresso ile ıslatılmış kedi dili ve kavrulmuş Antep fıstığı."
    },
    {
        id: 15,
        vejetaryen: true,
        yeni: false,
        ad: "Alanya Limonlu Mereng Tart",
        kategori: "Tatlılar",
        fiyat: 195,
        gorsel: "gorseller/urun-alanya-limonlu-tart.jpg",
        aciklama: "Kıtır badem hamuru içinde ferah limon kreması ve hafif karamelize mereng."
    },
    {
        id: 16,
        vejetaryen: true,
        yeni: false,
        ad: "Sıcak Bitter Çikolatalı Sufle",
        kategori: "Tatlılar",
        fiyat: 225,
        gorsel: "gorseller/urun-cikolatali-sufle.jpg",
        aciklama: "%70 Belçika bitter çikolatası ve yanında vanilya çubuklu dondurma ile."
    },

    /* 5. Serinleticiler & Mocktail */
    {
        id: 17,
        vejetaryen: true,
        yeni: false,
        ad: "Hibiskus & Nane Limonata",
        kategori: "Serinleticiler & Mocktail",
        fiyat: 135,
        gorsel: "gorseller/urun-hibiskus-nane-limonata.jpg",
        aciklama: "Soğuk demlenmiş hibiskus çiçeği, taze sıkılmış limon suyu ve bahçe nanesi."
    },
    {
        id: 18,
        vejetaryen: true,
        yeni: false,
        ad: "Akdeniz Nar Spritz (Alkolsüz)",
        kategori: "Serinleticiler & Mocktail",
        fiyat: 155,
        gorsel: "gorseller/urun-akdeniz-nar-spritz.jpg",
        aciklama: "Taze sıkılmış nar suyu, misket limonu, taze biberiye ve doğal maden suyu."
    },
    {
        id: 19,
        vejetaryen: true,
        yeni: false,
        ad: "Buzlu Hindistan Cevizli Matcha",
        kategori: "Serinleticiler & Mocktail",
        fiyat: 175,
        gorsel: "gorseller/urun-buzlu-hindistan-cevizli-matcha.jpg",
        aciklama: "Seremoni kalitesinde Japon matcha çayı ve soğutulmuş hindistan cevizi sütü."
    },
    {
        id: 20,
        vejetaryen: true,
        yeni: false,
        ad: "Ev Yapımı Şeftalili Soğuk Çay",
        kategori: "Serinleticiler & Mocktail",
        fiyat: 130,
        gorsel: "gorseller/urun-seftali-buzlu-cay.jpg",
        aciklama: "Beyaz çay demlemesi, taze şeftali püresi ve ince limon dilimleri."
    },

    /* 6. Sahil Atistirmaliklari */
    {
        id: 21,
        vejetaryen: false,
        yeni: false,
        ad: "Hindi & Burrata Bruschetta",
        kategori: "Sahil Atıştırmalıkları",
        fiyat: 280,
        gorsel: "gorseller/urun-burrata-bruschetta.jpg",
        aciklama: "Pişmiş hindi eti ile Kızarmış ekşi maya ekmeği üzerinde taze burrata, sızma zeytinyağı ve fesleğen."
    },
    {
        id: 22,
        vejetaryen: false,
        yeni: false,
        ad: "Tavuklu Hellim Kinoa Kasesi",
        kategori: "Sahil Atıştırmalıkları",
        fiyat: 310,
        gorsel: "gorseller/urun-izgara-hellim-kinoa.jpg",
        aciklama: "Pişmiş tavuk eti ile Üç renkli kinoa, ızgara hellim, çeri domates, avokado ve nar ekşili sos."
    },
    {
        id: 23,
        vejetaryen: false,
        yeni: false,
        ad: "Tavuklu Mozzarella Panini",
        kategori: "Sahil Atıştırmalıkları",
        fiyat: 255,
        gorsel: "gorseller/urun-pesto-mozzarella-panini.jpg",
        aciklama: "Pişmiş tavuk eti ile Sıcak basılmış ciabatta ekmeğinde taze mozzarella, domates ve fesleğen pesto."
    },
    {
        id: 24,
        vejetaryen: true,
        yeni: false,
        ad: "Akdeniz Mezze & Zeytin Tabağı",
        kategori: "Sahil Atıştırmalıkları",
        fiyat: 210,
        gorsel: "gorseller/urun-akdeniz-zeytin-tabagi.jpg",
        aciklama: "Kırma yeşil zeytin, kurutulmuş domates ezmesi, kekik yağı ve kıtır grissini."
    }
];
