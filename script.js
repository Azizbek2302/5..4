let ism = prompt("Ismingizni kiriting");
let harf = prompt("Biror bir harf kiriting");

if (ism.includes(harf)) {
    alert(`${ism} ni ichida ${harf} harfi bor`);
} else {
    alert(`${ism} ni ichida ${harf} harfi yo'q`);
}
