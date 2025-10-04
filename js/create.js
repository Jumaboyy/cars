import { carForm } from "./html-elements.js";

carForm.addEventListener("submit", async (e) => {
  e.preventDefault();

  const car = {
    name: e.target.name.value,
    trim: e.target.trim.value,
    generation: e.target.generation.value,
    colorName: e.target.colorName.value,
    color: e.target.color.value,
    category: e.target.category.value,
    year: Number(e.target.year.value),
    maxSpeed: Number(e.target.maxSpeed.value),
    doorCount: Number(e.target.doorCount.value),
    seatCount: Number(e.target.seatCount.value),
    acceleration: e.target.acceleration.value,
    engine: e.target.engine.value,
    horsepower: Number(e.target.horsepower.value),
    fuelType: e.target.fuelType.value,
    country: e.target.country.value,
    description: e.target.description.value,
    fuelConsumption: {
      city: Number(e.target.fuelCity.value),
      highway: Number(e.target.fuelHighway.value),
      combined: Number(e.target.fuelCombined.value),
    },
  };

  try {
    const res = await fetch("https://json-api.uz/api/project/fn44/cars", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(car),
    });

    if (res.ok) {
      alert("✅ Mashina muvaffaqiyatli qo‘shildi!");
      window.location.href = "index.html";
    } else {
      alert("❌ Xatolik yuz berdi. Qayta urinib ko‘ring.");
    }
  } catch (error) {
    alert("⚠️ Server bilan aloqa yo‘q!");
  }
});
