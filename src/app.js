//aA
import { validate_huruf } from "./utils/helpers.js";
import {
  hideMenuLanjutan,
  renderTabelUser,
  sembunyikanError,
  tampilkanError,
  tampilMenuLanjutan,
} from "./ui/render.js";
import { getData, validateAdmin } from "./data/state.js";

const namaInput = document.getElementById("nama-input");
const heading_judul = document.getElementById("judul-user");
const teksAwal = heading_judul.textContent;
const submitBtnUser = document.getElementById("submit-user");
const submitBtnAdmin = document.getElementById("submit-Admin");

const adminBtn = document.getElementById("admin-btn");
const userBtn = document.getElementById("user-btn");

// adminBtn.addEventListener("click", showadminpage);
adminBtn.addEventListener("click", showadminpage);
userBtn.addEventListener("click", showuserpage);

submitBtnUser.addEventListener("click", changetext);
namaInput.addEventListener("input", changetextnormal);
//disable autorefresh kl enter
const form = document.querySelector("form");
if (form) {
  form.addEventListener("submit", (e) => {
    e.preventDefault();
  });
}

// Bagian admin ==========================================================================================
function showadminpage() {
  hideMenuLanjutan("admin-btn");
  hideMenuLanjutan("user-btn");
  tampilMenuLanjutan("menu-admin-login");
}

const usernameAdmin = document.getElementById("username-input");
const passwordAdmin = document.getElementById("password-input");

submitBtnAdmin.addEventListener("click", validate_data);

function validate_data() {
  if (validateAdmin(usernameAdmin.value, passwordAdmin.value)) {
    hideMenuLanjutan("menu-admin-login");
    tampilMenuLanjutan("menu-lanjutan-admin");
    renderTabelUser(getData(), "tabel-user-body-admin");
  } else {
    tampilkanError("Password / Username Salah", "error-password", admin);
  }
}

// bagian user =================================================================================
function showuserpage() {
  hideMenuLanjutan("admin-btn");
  hideMenuLanjutan("user-btn");
  tampilMenuLanjutan("menu-user");
}
// ganti teks ke teks awal jika nama di hapus dr input
function changetextnormal(e) {
  const nilai = e.target.value.trim();

  if (nilai === "") {
    heading_judul.textContent = teksAwal;
    hideMenuLanjutan("menu-lanjutan-user");
  }
}
// gnti teks ke teks sapaan ketika di submit
function changetext() {
  const nilai = namaInput.value.trim();

  if (nilai === "") {
    console.log("tes");

    sembunyikanError("error-nama");
    heading_judul.textContent = teksAwal;
    hideMenuLanjutan("menu-lanjutan-user");

    return;
  }
  if (!validate_huruf(nilai)) {
    hideMenuLanjutan("menu-lanjutan-user");

    tampilkanError("Nama hanya Berisi Huruf!", "error-nama");
    return;
  }
  sembunyikanError("error-nama");
  heading_judul.textContent =
    "Ini Adalah Data " + nilai + " Yang Dapat Anda Lihat";
  tampilMenuLanjutan("menu-lanjutan-user");
  renderTabelUser(getData().filter(nilai), "tabel-user-body");
}
