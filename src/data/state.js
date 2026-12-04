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
    nama: "",
    Jurusan: "",
    NIM: 3030303030,
    Umur: 111,
    email: "",
  },
];
export const getData = () => [...User];

export const findItem = (id) => user.find((item) => item.id === id);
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
