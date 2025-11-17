function blinkSection(id) {
    const section = document.getElementById(id);

    section.classList.remove("blink");
    void section.offsetWidth; //reset animasi
    section.classList.add("blink");
}

let toggleNama = true;

function namaMahasiswa(){
    const nama = document.getElementById("mahasiswa");

    const tampilanAwal = "Selamat Datang, Mahasiswa Universitas Royal";
    const tampilanAkhir = "Selamat Datang, Bambang Wijaya";

    if (toggleNama){
        nama.innerText = tampilanAkhir;
    } else {
        nama.innerText = tampilanAwal;
    }

    toggleNama = !toggleNama;
}

let toggleKelas = true;

function namaKelas(){
    const nama = document.getElementById("kelas");

    const tampilanAwal = "Kelas....";
    const tampilanAkhir = "Kelas SI-3H";

    if (toggleKelas){
        nama.innerText = tampilanAkhir;
    } else {
        nama.innerText = tampilanAwal;
    }

    toggleKelas = !toggleKelas;
}




