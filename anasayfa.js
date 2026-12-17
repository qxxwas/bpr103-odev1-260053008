import "./ortak.js";
import { menu } from "./menuVerisi.js";
const acilis=8, kapanis=23;
const rozet=document.querySelector("#acik-rozet");
const saat=new Date().getHours();
const acik=saat>=acilis && saat<kapanis;
rozet.textContent=acik?"Şu an açığız":`Şu an kapalıyız · ${String(acilis).padStart(2,"0")}.00'de açılıyoruz`;
rozet.classList.add(acik?"rozet-acik":"rozet-kapali");
function kart(u){const a=document.createElement("article");a.className="kart urun-karti";const img=document.createElement("img");img.src=u.gorsel;img.alt=u.ad;img.className="urun-gorsel";const h=document.createElement("h3");h.textContent=u.ad;const p=document.createElement("p");p.textContent=u.aciklama;const f=document.createElement("strong");f.textContent=u.fiyat+" TL";a.append(img,h,p,f);return a;}
menu.filter(u=>u.yeni).forEach(u=>document.querySelector("#yeni-urunler").append(kart(u)));
let son=-1;function oner(){const secenek=menu.filter(u=>u.id!==son);const u=secenek[Math.floor(Math.random()*secenek.length)];son=u.id;document.querySelector("#gunun-onerisi").replaceChildren(kart(u));}oner();document.querySelector("#baska-oner").addEventListener("click",oner);
