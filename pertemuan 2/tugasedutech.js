const filterButtons = document.querySelectorAll(".filter-btn");
const proyekItems   = document.querySelectorAll(".proyek-item");

filterButtons.forEach(function (button) {
    button.addEventListener("click", function () {

        filterButtons.forEach(function (btn) {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        var kategoriDipilih = button.getAttribute("data-kategori");

        proyekItems.forEach(function (item) {
            var kategoriProyek = item.getAttribute("data-kategori");

            if (kategoriDipilih === "semua" || kategoriProyek === kategoriDipilih) {
                item.classList.remove("hidden");
            } else {
                item.classList.add("hidden");
            }
        });
    });
});


var formKontak = document.getElementById("formKontak");
var inputNama  = document.getElementById("nama");
var inputPesan = document.getElementById("pesan");
var errorNama  = document.getElementById("errorNama");
var errorPesan = document.getElementById("errorPesan");
var successMsg = document.getElementById("successMsg");
var isiPesan   = document.getElementById("isiPesan");

formKontak.addEventListener("submit", function (event) {

    event.preventDefault();
    errorNama.textContent  = "";
    errorPesan.textContent = "";
    successMsg.textContent = "";

    var valid = true;

    if (inputNama.value.trim() === "") {
        errorNama.textContent = "Nama tidak boleh kosong!";
        valid = false;
    }

    if (inputPesan.value.trim() === "") {
        errorPesan.textContent = "Pesan tidak boleh kosong!";
        valid = false;
    }

    if (valid) {
        var nama  = inputNama.value.trim();
        var pesan = inputPesan.value.trim();

        var inisial = nama.charAt(0).toUpperCase();

        var sekarang = new Date();
        var waktu = sekarang.toLocaleDateString("id-ID") + " " + sekarang.toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit" });

        var komen = document.createElement("div");
        komen.classList.add("komen-item");
        komen.innerHTML =
            "<div class='komen-top'>" +
                "<div class='komen-avatar'>" + inisial + "</div>" +
                "<span class='komen-nama'>" + nama + "</span>" +
                "<span class='komen-waktu'>" + waktu + "</span>" +
            "</div>" +
            "<p class='komen-isi'>" + pesan + "</p>";

        isiPesan.insertBefore(komen, isiPesan.firstChild);

        formKontak.reset();
    }
});