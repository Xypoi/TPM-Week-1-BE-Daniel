const errorText = document.getElementById("error-nama");

export function tampilkanError(pesan) {
  errorText.textContent = pesan;
  errorText.classList.remove("hidden");
}

export function sembunyikanError() {
  errorText.textContent = "";
  errorText.classList.add("hidden");
}
export function tampilMenuLanjutan(e) {
  const menu_lanjutan = document.getElementById(e);

  menu_lanjutan.classList.remove("hidden");
}
export function hideMenuLanjutan(e) {
  const menu_lanjutan = document.getElementById(e);

  menu_lanjutan.classList.add("hidden");
}
