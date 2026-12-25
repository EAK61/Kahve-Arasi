let aramaKutusu = document.getElementById("urunAra");

if (aramaKutusu) {
    let urunKartlari = document.querySelectorAll(".menu-card");
    let aramaSonucu = document.getElementById("aramaSonucu");

    aramaKutusu.addEventListener("keyup", function () {
        let arananKelime = aramaKutusu.value.toLowerCase();
        let gorunenUrun = 0;

        for (let i = 0; i < urunKartlari.length; i++) {
            let urunBilgisi = urunKartlari[i].innerText.toLowerCase();

            if (urunBilgisi.indexOf(arananKelime) !== -1) {
                urunKartlari[i].parentElement.style.display = "";
                gorunenUrun++;
            } else {
                urunKartlari[i].parentElement.style.display = "none";
            }
        }

        if (gorunenUrun > 0) {
            aramaSonucu.innerHTML = gorunenUrun + " ürün bulundu.";
        } else {
            aramaSonucu.innerHTML = "Aradığınız ürün bulunamadı.";
        }
    });
}

let iletisimFormu = document.getElementById("iletisimForm");

if (iletisimFormu) {
    iletisimFormu.addEventListener("submit", function (event) {
        event.preventDefault();

        let ad = document.getElementById("name").value.trim();
        let eposta = document.getElementById("email").value.trim();
        let mesaj = document.getElementById("message").value.trim();
        let formMesaji = document.getElementById("formMesaji");

        if (ad === "" || eposta === "" || mesaj === "") {
            formMesaji.innerHTML = "Lütfen bütün alanları doldurun.";
            formMesaji.style.color = "red";
        } else if (eposta.indexOf("@") === -1 || eposta.indexOf(".") === -1) {
            formMesaji.innerHTML = "Lütfen geçerli bir e-posta adresi yazın.";
            formMesaji.style.color = "red";
        } else {
            formMesaji.innerHTML = "Mesajınız kontrol edildi. Teşekkür ederiz, " + ad + "!";
            formMesaji.style.color = "green";
            iletisimFormu.reset();
        }
    });
}
