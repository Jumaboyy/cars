import { getCars } from "./getData.js";
import { carsTemplate, carsList, loaderEl } from "./html-elements.js";

function ui(cars) {
  carsList.innerHTML = "";

  cars.forEach((car) => {
    const clone = carsTemplate.content.cloneNode(true);

    clone.querySelector(".car-name").innerText = car.name;
    clone.querySelector(".car-year").innerText = "Year: " + car.year;
    clone.querySelector(".car-speed").innerText = "MaxSpeed: " + car.maxSpeed;
    clone.querySelector(".car-trim").innerText = "Trim: " + car.trim;
    clone.querySelector(".car-generation").innerText = "Generation: " + car.generation;
    clone.querySelector(".car-category").innerText = "Category: " + car.category;
    clone.querySelector(".color-circle").style.backgroundColor = car.color;
    clone.querySelector(".color-name").innerText = car.colorName;
    clone.querySelector(".car-doorCount").innerText = "DoorCount: " + car.doorCount;
    clone.querySelector(".car-seatCount").innerText = "SeatCount: " + car.seatCount;
    clone.querySelector(".car-acceleration").innerText = "Acceleration: " + car.acceleration;
    clone.querySelector(".car-engine").innerText = "Engine: " + car.engine;
    clone.querySelector(".car-horsepower").innerText = "Horsepower: " + car.horsepower;
    clone.querySelector(".car-fuelType").innerText = "FuelType: " + car.fuelType;
    clone.querySelector(".car-country").innerText = "Country: " + car.country;
    clone.querySelector(".car-description").innerText = "Description: " + car.description;
    clone.querySelector(".car-city").innerText = "City: " + car.fuelConsumption.city;
    clone.querySelector(".car-highway").innerText = "Highway: " + car.fuelConsumption.highway;
    clone.querySelector(".car-combined").innerText = "Combined: " + car.fuelConsumption.combined;

    clone.querySelector(".delete-btn").dataset.id = car.id;
    carsList.appendChild(clone);
  });
}

async function init() {
  loaderEl.classList.remove("hidden");
  try {
    const data = await getCars();
    ui(data);
  } catch (error) {
    alert("❌ Xatolik yuz berdi!");
  } finally {
    loaderEl.classList.add("hidden");
  }
}

async function deleteCar(id) {
  try {
    const res = await fetch(`https://json-api.uz/api/project/fn44/cars/${id}`, {
      method: "DELETE",
    });

    const text = await res.text();
    alert(text || "✅ Muvaffaqiyatli o‘chirildi!");
    await init();
  } catch (error) {
    alert("⚠️ O‘chirishda xatolik yuz berdi!");
  }
}

carsList.addEventListener("click", (evt) => {
  if (evt.target.classList.contains("delete-btn")) {
    if (confirm("Rostdan ham o‘chirmoqchimisiz?")) {
      evt.target.innerText = "O‘chirilmoqda...";
      deleteCar(evt.target.dataset.id);
    }
  }
});

init();
