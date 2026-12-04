let ism = prompt("Ismingizni kiriting:");
let familiya = prompt("Familiyangizni kiriting:");
let yosh = prompt("Yoshingizni kiriting:");
let kasb = prompt("Kasbingizni kiriting:");

let foydalanuvchi = {
  ism: ism,
  familiya: familiya,
  yosh: yosh,
  kasb: kasb,
};

let karta = document.createElement("div");
let sarlavha = document.createElement("h2");
let ismMatni = document.createElement("p");
let yoshMatni = document.createElement("p");
let kasbMatni = document.createElement("p");

sarlavha.textContent = "Shaxsiy profil";
ismMatni.textContent = foydalanuvchi.ism + " " + foydalanuvchi.familiya;
yoshMatni.textContent = "Yoshi: " + foydalanuvchi.yosh;

if (foydalanuvchi.yosh > 20) {
  yoshMatni.style.color = "red";
} else {
  yoshMatni.style.color = "yellow";
}

kasbMatni.textContent = "Kasb: " + foydalanuvchi.kasb;

karta.style.width = "400px";
karta.style.borderRadius = "15px";
karta.style.backgroundColor = "#a56dd6";
karta.style.padding = "30px";


karta.appendChild(sarlavha);
karta.appendChild(ismMatni);
karta.appendChild(yoshMatni);
karta.appendChild(kasbMatni);

document.body.appendChild(karta);
