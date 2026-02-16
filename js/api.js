async function getAllHouses() {
  const resp = await fetch("https://localhost:7044/api/v1/houses");
  let respAwait = await resp.json();
  return respAwait;
}

async function createHouse(data) {
  const resp = await fetch("https://localhost:7044/api/v1/houses", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(data),
  });

  return await resp.json();
}

async function updateHouse(id, data) {
  const resp = await fetch(`https://localhost:7044/api/v1/houses/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(data),
  });

  return await resp.json();
}

async function deleteHouseById(id) {
  const resp = await fetch(`https://localhost:7044/api/v1/houses/${id}`, {
    method: "DELETE"
  });

  return true;
}