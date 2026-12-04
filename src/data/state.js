let User = [
  {
    id: 1,
    nama: "Daniel",
    Jurusan: "Computer Science",
    NIM: 3002737452,
    Umur: 17,
    email: "Daniel.christofer@binus.ac.id",
  },
  {
    id: 2,
    nama: "Udin",
    Jurusan: "cs",
    NIM: 3030303030,
    Umur: 111,
    email: "-",
  },
  {
    id: 3,
    nama: "Zulfikar",
    Jurusan: "cs",
    NIM: 3030303030,
    Umur: 21,
    email: "zulfi@email.email.com",
  },
  {
    id: 4,
    nama: "Daniel Hadianto",
    Jurusan: "cs",
    NIM: 3030303,
    Umur: 21,
    email: "zdani@email.email.com",
  },
];

export const getData = () => [...User];

export const findItem = (id) => User.find((item) => item.id === id);

export function addItem(dataBaru) {
  const maxId = User.reduce((max, item) => Math.max(max, item.id || 0), 0);

  const itemBaru = {
    id: maxId + 1,
    nama: (dataBaru.nama || "").trim(),
    Jurusan: (dataBaru.Jurusan || "").trim(),
    NIM: Number(dataBaru.NIM) || 0,
    Umur: Number(dataBaru.Umur) || 0,
    email: (dataBaru.email || "").trim(),
  };

  User.push(itemBaru);
  return itemBaru;
}

let admin = [
  {
    username: "Daniel",
    password: "@Binus",
  },
  {
    username: "Admin",
    password: "123456",
  },
];

export function validateAdmin(inputUsername, inputPassword) {
  return admin.some(
    (akun) =>
      akun.username === inputUsername && akun.password === inputPassword,
  );
}
