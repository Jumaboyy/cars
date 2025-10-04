const BASE_URL = "https://json-api.uz/api/project/fn44/cars";

export async function getCars() {
  try {
    const response = await fetch(BASE_URL);
    const data = await response.json();
    return data.data;
  } catch (error) {
    console.log("Nimadur xato:", error);
    return [];
  }
}
