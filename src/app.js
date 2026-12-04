import { isValidEmail, validate_huruf } from "./utils/helpers.js";
import {
  hideMenuLanjutan,
  renderTabelUser,
  sembunyikanError,
  tampilkanError,
  tampilMenuLanjutan,
} from "./ui/render.js";
import { addItem, getData, validateAdmin } from "./data/state.js";

const namaInput = document.getElementById("nama-input");
const heading_judul = document.getElementById("judul-user");
const teksAwal = heading_judul ? heading_judul.textContent : "";
const submitBtnUser = document.getElementById("submit-user");
const submitBtnAdmin = document.getElementById("submit-Admin");

const adminBtn = document.getElementById("admin-btn");
const userBtn = document.getElementById("user-btn");

if (adminBtn) {
  adminBtn.addEventListener("click", showadminpage);
}
if (userBtn) {
  userBtn.addEventListener("click", showuserpage);
}

if (submitBtnUser) {
  submitBtnUser.addEventListener("click", changetext);
}
if (namaInput) {
  namaInput.addEventListener("input", changetextnormal);
}

// Cegah auto-refresh saat enter pada form
document.querySelectorAll("form").forEach((form) => {
  form.addEventListener("submit", (e) => {
    e.preventDefault();
  });
});

// Bagian admin ==========================================================================================
function showadminpage() {
  hideMenuLanjutan("admin-btn");
  hideMenuLanjutan("user-btn");
  tampilMenuLanjutan("menu-admin-login");
}

const usernameAdmin = document.getElementById("username-input");
const passwordAdmin = document.getElementById("password-input");

if (submitBtnAdmin) {
  submitBtnAdmin.addEventListener("click", validate_data);
}

function validate_data() {
  const user = usernameAdmin ? usernameAdmin.value.trim() : "";
  const pass = passwordAdmin ? passwordAdmin.value : "";

  if (validateAdmin(user, pass)) {
    sembunyikanError("error-password");
    hideMenuLanjutan("menu-admin-login");
    tampilMenuLanjutan("menu-lanjutan-admin");
    renderTabelUser(getData(), "tabel-user-body-admin");
  } else {
    tampilkanError("Password / Username Salah", "error-password");
  }
}

// Tambah user ===========================================================================================
const formTambahUser = document.getElementById("form-tambah-user");
const inputTambahNama = document.getElementById("tambah-nama");
const inputTambahJurusan = document.getElementById("tambah-jurusan");
const inputTambahNim = document.getElementById("tambah-nim");
const inputTambahUmur = document.getElementById("tambah-umur");
const inputTambahEmail = document.getElementById("tambah-email");

if (formTambahUser) {
  formTambahUser.addEventListener("submit", (e) => {
    e.preventDefault();
    tambahUser();
  });
}

function tambahUser() {
  const nama = inputTambahNama ? inputTambahNama.value.trim() : "";
  const jurusan = inputTambahJurusan ? inputTambahJurusan.value.trim() : "";
  const nim = inputTambahNim ? inputTambahNim.value.trim() : "";
  const umur = inputTambahUmur ? inputTambahUmur.value.trim() : "";
  const email = inputTambahEmail ? inputTambahEmail.value.trim() : "";

  if (!nama || !jurusan || !nim || !umur || !email) {
    tampilkanError("Semua field wajib diisi!", "error-tambah-user");
    return;
  }
  if (!validate_huruf(nama)) {
    tampilkanError("Nama hanya Berupa Huruf", "error-tambah-user");
    return;
  }
  if (!isValidEmail(email)) {
    tampilkanError("Format Email Salah", "error-tambah-user");
    return;
  }
  if (Number(umur) < 0) {
    tampilkanError("Umur Tidak Boleh < 0", "error-tambah-user");
    return;
  }

  sembunyikanError("error-tambah-user");

  addItem({
    nama,
    Jurusan: jurusan,
    NIM: nim,
    Umur: umur,
    email,
  });

  renderTabelUser(getData(), "tabel-user-body-admin");
  formTambahUser.reset();
}

// Bagian user ===========================================================================================
function showuserpage() {
  hideMenuLanjutan("admin-btn");
  hideMenuLanjutan("user-btn");
  tampilMenuLanjutan("menu-user");
}

// Ganti teks ke teks awal jika nama di hapus dr input
function changetextnormal(e) {
  const nilai = e.target.value.trim();

  if (nilai === "") {
    if (heading_judul) heading_judul.textContent = teksAwal;
    hideMenuLanjutan("menu-lanjutan-user");
  }
}

// Ganti teks ke teks sapaan ketika di submit
function changetext() {
  const nilai = namaInput ? namaInput.value.trim() : "";

  if (nilai === "") {
    sembunyikanError("error-nama");
    if (heading_judul) heading_judul.textContent = teksAwal;
    hideMenuLanjutan("menu-lanjutan-user");
    return;
  }
  if (!validate_huruf(nilai)) {
    hideMenuLanjutan("menu-lanjutan-user");
    tampilkanError("Nama hanya Berisi Huruf!", "error-nama");
    return;
  }

  sembunyikanError("error-nama");

  if (heading_judul) {
    const kuat = document.createElement("strong");
    kuat.textContent = nilai;
    heading_judul.replaceChildren(
      "Ini Adalah Data Dengan Nama ",
      kuat,
      " Yang Dapat Anda Lihat",
    );
  }

  tampilMenuLanjutan("menu-lanjutan-user");
  renderTabelUser(
    getData().filter((item) =>
      item.nama.toLowerCase().includes(nilai.toLowerCase()),
    ),
    "tabel-user-body",
  );
}
