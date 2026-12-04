export function validate_huruf(teks) {
  return /^[a-zA-Z\s]+$/.test(teks);
}
export const isValidEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
