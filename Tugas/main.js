function validasiFormulir() {
    const nama = document.getElementById("nama_id").value.trim();
    const email = document.getElementById("email_id").value.trim();
    const password = document.getElementById("password_id").value.trim();

    if (nama === "" || email === "" || password === "") {
        alert("Kolom tidak boleh kosong. Harap isi semua kolom terlebih dahulu.");
        return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
        alert("Format email tidak valid! Gunakan format nama@domain.com");
        return;
    }

    if (password.length < 8) {
        alert("Password minimal 8 karakter!");
        return;
    }

    alert("Formulir berhasil dikirim");
}
