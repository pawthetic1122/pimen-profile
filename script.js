// Fungsi untuk menampilkan Modal
function tampilkanPesan() {
    const modal = document.getElementById("modal");
    modal.style.display = "block";
}

// Menutup Modal
document.querySelector(".close").onclick = function() {
    document.getElementById("modal").style.display = "none";
}

// Fitur Ganti Warna Tema (Toggle Dark/Light Mode sederhana)
const btnTema = document.getElementById("changeColorBtn");
btnTema.addEventListener("click", function() {
    document.body.classList.toggle("light-mode");
    
    // Logika tambahan jika ingin mengubah warna spesifik
    if(document.body.classList.contains("light-mode")) {
        document.body.style.backgroundColor = "#f4f4f4";
        document.body.style.color = "#333";
        btnTema.innerText = "Mode Gelap";
    } else {
        document.body.style.backgroundColor = "#0f0f0f";
        document.body.style.color = "white";
        btnTema.innerText = "Ganti Tema";
    }
});

// Salam Berdasarkan Waktu
const jam = new Date().getHours();
const greeting = document.getElementById("greeting");

if (jam < 12) {
    greeting.innerText = "Selamat Pagi! Semangat Bertarung!";
} else if (jam < 18) {
    greeting.innerText = "Selamat Siang, Pimen!";
} else {
    greeting.innerText = "Selamat Malam, Sang Juara!";
}