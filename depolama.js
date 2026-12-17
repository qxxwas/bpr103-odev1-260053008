/* depolama.js - Tema ve sepet verilerini localStorage uzerinde yonetir */

import { menu } from "./menuVerisi.js";
export const Depolama = (() => {
    const ANAHTARLAR = {
        TEMA: "lunara_tema",
        SEPET: "lunara_sepet"
    };

    function temaGetir() {
        try {
            const kayitliTema = localStorage.getItem(ANAHTARLAR.TEMA);
            return kayitliTema === "koyu" ? "koyu" : "acik";
        } catch {
            return "acik";
        }
    }

    function temaKaydet(tema) {
        try {
            localStorage.setItem(ANAHTARLAR.TEMA, tema);
        } catch {
            /* Depolama erisimi engellendiginde sayfanin calismasini surdurur */
        }
    }

    function sepetiGetir() {
        try {
            const hamVeri = localStorage.getItem(ANAHTARLAR.SEPET);
            if (!hamVeri) return [];
            const cozumlenen = JSON.parse(hamVeri);
            return Array.isArray(cozumlenen) ? cozumlenen.map(k => { const u = menu.find(u => u.id === k.id || u.ad === k.ad); return u ? {...k, id:u.id, ad:u.ad, fiyat:u.fiyat} : null; }).filter(Boolean) : [];
        } catch {
            return [];
        }
    }

    function sepetiKaydet(sepet) {
        try {
            localStorage.setItem(ANAHTARLAR.SEPET, JSON.stringify(sepet));
        } catch {
            /* Depolama hatasini sessizce yoksay */
        }
    }

    function sepeteEkle(urun) {
        const sepet = sepetiGetir();
        const mevcut = sepet.find((kalem) => kalem.id === urun.id || kalem.ad === urun.ad);

        if (mevcut) {
            mevcut.adet = Math.min(10, (Number(mevcut.adet) || 1) + 1);
        } else {
            sepet.push({
                id: urun.id,
                ad: urun.ad,
                fiyat: Number(urun.fiyat) || 0,
                kategori: urun.kategori || "",
                adet: 1
            });
        }

        sepetiKaydet(sepet);
        return sepet;
    }

    function sepetAdetGuncelle(id, yeniAdet) {
        let sepet = sepetiGetir();
        const adetSayi = Math.min(10, Number(yeniAdet));

        if (adetSayi <= 0) {
            sepet = sepet.filter((kalem) => kalem.id !== id);
        } else {
            sepet = sepet.map((kalem) =>
                kalem.id === id ? { ...kalem, adet: adetSayi } : kalem
            );
        }

        sepetiKaydet(sepet);
        return sepet;
    }

    function sepettenCikar(id) {
        const sepet = sepetiGetir().filter((kalem) => kalem.id !== id);
        sepetiKaydet(sepet);
        return sepet;
    }

    function sepetiTemizle() {
        sepetiKaydet([]);
        return [];
    }

    function sepetToplamAdet() {
        const sepet = sepetiGetir();
        return sepet.reduce((toplam, urun) => {
            const adet = Number(urun.adet);
            return toplam + (adet > 0 ? adet : 1);
        }, 0);
    }

    function sepetToplamTutar() {
        const sepet = sepetiGetir();
        return sepet.reduce((toplam, urun) => {
            const adet = Number(urun.adet) > 0 ? Number(urun.adet) : 1;
            const fiyat = Number(urun.fiyat) || 0;
            return toplam + adet * fiyat;
        }, 0);
    }

    return {
        ANAHTARLAR,
        temaGetir,
        temaKaydet,
        sepetiGetir,
        sepetiKaydet,
        sepeteEkle,
        sepetAdetGuncelle,
        sepettenCikar,
        sepetiTemizle,
        sepetToplamAdet,
        sepetToplamTutar
    };
})();
