//aA
import { validate_huruf } from "./utils/helpers.js";
import {
  hideMenuLanjutan,
  sembunyikanError,
  tampilkanError,
  tampilMenuLanjutan,
} from "./ui/render.js";
const namaInput = document.getElementById("nama-input");
const heading_judul = document.getElementById("judul");
const teksAwal = heading_judul.textContent;
const submitBtn = document.getElementById("submit-nama");
submitBtn.addEventListener("click", changetext);
namaInput.addEventListener("input", changetextnormal);

const adminBtn = document.getElementById;

//disable autorefresh kl enter
const form = document.querySelector("form");
if (form) {
  form.addEventListener("submit", (e) => {
    e.preventDefault();
  });
}

// ganti teks ke teks awal jika nama di hapus dr input
function changetextnormal(e) {
  const nilai = e.target.value.trim();

  if (nilai === "") {
    heading_judul.textContent = teksAwal;
    hideMenuLanjutan("menu-lanjutan");
  }
}
// gnti teks ke teks sapaan ketika di submit
function changetext() {
  const nilai = namaInput.value.trim();

  if (nilai === "") {
    sembunyikanError();
    heading_judul.textContent = teksAwal;
    hideMenuLanjutan("menu-lanjutan");
    return;
  }
  if (!validate_huruf(nilai)) {
    hideMenuLanjutan("menu-lanjutan");
    tampilkanError("Nama hanya Berisi Huruf!");
    return;
  }
  sembunyikanError();
  heading_judul.textContent = "Hi " + nilai + ", Nice To Meet You!";
  tampilMenuLanjutan("menu-lanjutan");
}
