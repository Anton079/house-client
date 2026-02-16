let editId = null;

const btnAdd = document.querySelector("#btn-add");
const btnSave = document.querySelector("#btn-save");
const btnCancel = document.querySelector("#btn-cancel");
const btnClose = document.querySelector("#btn-close");

const form = document.querySelector("#house-form");
const tbody = document.querySelector("#houses-list");
const modal = document.querySelector("#modal-form");

async function loadData() {
  let list = await getAllHouses();
  houses = list;
  attachData(houses);
}

loadData();

btnAdd.addEventListener("click", () => {
  editId = null;
  resetForm();
  openModal("add");
});

btnCancel.addEventListener("click", () => closeModal());
btnClose.addEventListener("click", () => closeModal());

modal.addEventListener("click", (e) => {
  if (e.target === modal) closeModal();
});

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const data = getHouseData();
  if (!data) return;

  if (editId === null) {
    await createHouse(data);
  } else {
    await updateHouse(editId, data);
  }

  await loadData();
  closeModal();
});

tbody.addEventListener("click", async (e) => {
  const obj = e.target;

  if (obj.classList.contains("delete-btn")) {
    const id = Number(obj.getAttribute("data-id"));
    if (!id) return;

    await deleteHouseById(id);
    await loadData();
  }

  if (obj.classList.contains("edit-btn")) {
    const id = Number(obj.getAttribute("data-id"));
    if (!id) return;

    const house = getHouseByIdLocal(id);
    if (!house) return;

    editId = id;
    fillForm(house);
    openModal("edit");
  }
});
