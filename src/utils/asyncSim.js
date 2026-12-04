export const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
export const simulateSave = async (data) => {
  await delay(850);
  return data;
};
