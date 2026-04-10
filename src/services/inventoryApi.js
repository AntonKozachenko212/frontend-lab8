const BASE = "";

export const getInventory = () =>
  fetch(`${BASE}/inventory`).then((r) => {
    if (!r.ok) throw new Error("Failed to fetch inventory");
    return r.json();
  });

export const getInventoryItem = (id) =>
  fetch(`${BASE}/inventory/${id}`).then((r) => {
    if (!r.ok) throw new Error("Not found");
    return r.json();
  });

export const getPhotoUrl = (id) => `/inventory/${id}/photo`;
