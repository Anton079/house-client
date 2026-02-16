let houses = [];

function attachData(list) {
  const tbody = document.querySelector("#houses-list");
  tbody.innerHTML = "";

  list.forEach((house) => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>${house.city}</td>
      <td>${house.area}</td>
      <td>${house.address}</td>
      <td>${house.houseSizeMp}</td>
      <td>${house.landMp}</td>
      <td>${formatPrice(house.price)}</td>
      <td class="actions">
        <button class="btn btn-ghost btn-sm edit-btn" data-id="${house.id}">Edit</button>
        <button class="btn btn-danger btn-sm delete-btn" data-id="${house.id}">Delete</button>
      </td>
    `;
    tbody.appendChild(tr);
  });
}

function formatPrice(price) {
  let n = Number(price);
  return n.toLocaleString("ro-RO");
}

function getHouseData() {
  const city = document.querySelector("#city");
  const area = document.querySelector("#area");
  const address = document.querySelector("#address");
  const houseSizeMp = document.querySelector("#houseSizeMp");
  const landMp = document.querySelector("#landMp");
  const price = document.querySelector("#price");

  const obj = {
    city: city.value.trim(),
    area: area.value.trim(),
    address: address.value.trim(),
    houseSizeMp: Number(houseSizeMp.value),
    landMp: Number(landMp.value),
    price: Number(price.value),
  };
  return obj;
}

function resetForm() {
  document.querySelector("#house-form").reset();
}

function openModal(mode) {
  const modal = document.querySelector("#modal-form");
  const title = document.querySelector("#modal-title");

  title.textContent = mode === "edit" ? "Edit house" : "Add house";
  modal.classList.add("open");
}

function closeModal() {
  const modal = document.querySelector("#modal-form");
  modal.classList.remove("open");
}

function getPositionById(itemId) {
  return houses.findIndex((item) => item.id === itemId);
}

function getHouseByIdLocal(itemId) {
  let poz = getPositionById(itemId);
  if (poz === -1) return null;
  return houses[poz];
}

function fillForm(house) {
  document.querySelector("#city").value = house.city || "";
  document.querySelector("#area").value = house.area || "";
  document.querySelector("#address").value = house.address || "";
  document.querySelector("#houseSizeMp").value = house.houseSizeMp || 0;
  document.querySelector("#landMp").value = house.landMp || 0;
  document.querySelector("#price").value = house.price || 0;
}

function updateHouseLocal(id, data) {
  let poz = getPositionById(id);
  if (poz === -1) return;

  houses[poz].city = data.city;
  houses[poz].area = data.area;
  houses[poz].address = data.address;
  houses[poz].houseSizeMp = data.houseSizeMp;
  houses[poz].landMp = data.landMp;
  houses[poz].price = data.price;
}

function deleteHouseLocal(id) {
  let poz = getPositionById(id);
  if (poz === -1) return;
  houses.splice(poz, 1);
}
