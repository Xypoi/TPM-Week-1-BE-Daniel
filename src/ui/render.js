export function tampilkanError(pesan, e) {
  const errorText = document.getElementById(e);
  errorText.textContent = pesan;
  errorText.classList.remove("hidden");
}

export function sembunyikanError(e) {
  const errorText = document.getElementById(e);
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
//render table
export function renderTabelUser(dataItems, idTbody = "tabel-user-body") {
  const tbody = document.getElementById(idTbody);
  if (!tbody) return;

  tbody.innerHTML = "";

  dataItems.forEach((item) => {
    const tr = document.createElement("tr");

    const kolom = [
      item.id,
      item.nama || "-",
      item.Jurusan || "-",
      item.NIM || "-",
      item.Umur || "-",
      item.email || "-",
    ];

    kolom.forEach((nilai) => {
      const td = document.createElement("td");
      td.textContent = nilai;
      tr.appendChild(td);
    });

    tbody.appendChild(tr);
  });
}
