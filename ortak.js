/* ortak.js - Tum sayfalarda calisan ortak davranislar */

import { Depolama } from "./depolama.js";
export const Ortak = (() => {
    const IKONLAR = {
        AY: `<svg class="ikon" viewBox="0 0 24 24" aria-hidden="true"><path d="M21 12.8A8.5 8.5 0 1 1 11.2 3a6.8 6.8 0 0 0 9.8 9.8z"/></svg>`,
        GUNES: `<svg class="ikon" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32l1.41 1.41M2 12h2m16 0h2M4.93 19.07l1.41-1.41m11.32-11.32l1.41-1.41"/></svg>`
    };

    function kimlikSatiriniYazdir() {
        console.log(
            `BPR103 Ödev 1 | Sirac Kara | 260053008`
        );
    }

    function mobilMenuyuBaslat() {
        const menuDugmesi = document.querySelector(".menu-dugmesi");
        const gezinme = document.querySelector("header nav");
        if (!menuDugmesi || !gezinme) return;

        menuDugmesi.addEventListener("click", () => {
            const acikMi = gezinme.classList.toggle("acik");
            menuDugmesi.setAttribute("aria-expanded", String(acikMi));
        });
    }

    function temayiUygula(tema) {
        const kok = document.documentElement;
        const temaDugmesi = document.querySelector(".tema-dugmesi");

        kok.setAttribute("data-tema", tema);
        document.body.classList.toggle("koyu", tema === "koyu");

        if (temaDugmesi) {
            const koyuMu = tema === "koyu";
            temaDugmesi.innerHTML = (koyuMu ? IKONLAR.GUNES : IKONLAR.AY) + (koyuMu ? " Açık tema" : " Koyu tema");
            temaDugmesi.setAttribute("aria-pressed", String(koyuMu));
            temaDugmesi.setAttribute(
                "aria-label",
                koyuMu ? "Açık temaya geç" : "Koyu temaya geç"
            );
        }
    }

    function temayiBaslat() {
        const temaDugmesi = document.querySelector(".tema-dugmesi");
        const baslangicTemasi = Depolama.temaGetir();
        temayiUygula(baslangicTemasi);

        if (!temaDugmesi) return;

        temaDugmesi.addEventListener("click", () => {
            const mevcutTema = document.documentElement.getAttribute("data-tema");
            const yeniTema = mevcutTema === "koyu" ? "acik" : "koyu";
            temayiUygula(yeniTema);
            Depolama.temaKaydet(yeniTema);
        });
    }

    function sepetSayaciniGuncelle() {
        const sayacEl = document.getElementById("sepet-sayaci");
        if (!sayacEl) return;

        sayacEl.textContent = String(Depolama.sepetToplamAdet());
        document.querySelectorAll(".nav-sayac").forEach(el => el.textContent = sayacEl.textContent);
    }

    function baslat() {
        kimlikSatiriniYazdir();
        mobilMenuyuBaslat();
        temayiBaslat();
        sepetSayaciniGuncelle();

        window.addEventListener("storage", (olay) => {
            if (olay.key === Depolama.ANAHTARLAR.SEPET) {
                sepetSayaciniGuncelle();
            }
            if (olay.key === Depolama.ANAHTARLAR.TEMA) {
                temayiUygula(Depolama.temaGetir());
            }
        });
    }

    document.addEventListener("DOMContentLoaded", baslat);

    return {
        sepetSayaciniGuncelle
    };
})();
