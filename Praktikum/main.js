function contohVariabel(){
    let nama = "Fauzan";
    const umur = 19;
    var aktif = true;
    alert(`Nama: ${nama}\nUmur: ${umur}\nAktif: ${aktif}`);
    console.log(nama, umur, aktif);
}

function cekNilai(){
    const nilai = prompt("Masukkan Nilai Anda: ");
    if (nilai > 75) alert ("GG, Anda lulus");
    else alert ("Coba lagi bang");
}

function tampilArray(){
    const buah = ["Nanas" , "Buah Naga", "Alpukat", "Apel"];
    alert("Daftar Buah: \n" + buah.join(" , "));
    console.log(buah);
}

function hitungTambah(){
    const a = parseInt(prompt("Masukkan Nilai Pertama: "));
    const b = parseInt(prompt("Masukkan Nilai Kedua: "));
    const hasil = a + b;
    alert(`Hasilnya: ${hasil}`);
}

const box = document.getElementById("kotak");
const btn = document.getElementById("gerak");
btn.addEventListener("click" , () => {
    box.classList.toggle("translate-x-40");
    box.classList.toggle("bg-pink-500");
});

let count = 0;
const tampil = document.getElementById("count");
document.getElementById("plus").onclick = () => tampil.innerText = ++count;
document.getElementById("minus").onclick = () => tampil.innerText = --count;