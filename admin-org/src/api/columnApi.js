const BASE_URL = "http://localhost:5678"; // change if needed

const getToken = () => localStorage.getItem("token");

export const columnApi = {
  create: async (data) => {
    const res = await fetch(`${BASE_URL}/createCol`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${getToken()}`
      },
      body: JSON.stringify(data)
    });
    return res.json();
  },

  getAll: async (module) => {
    const url = module
      ? `${BASE_URL}/getCol?module=${module}`
      : `${BASE_URL}/getCol`;

    const res = await fetch(url);
    return res.json();
  },

  update: async (id, data) => {
    const res = await fetch(`${BASE_URL}/updateCol/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${getToken()}`
      },
      body: JSON.stringify(data)
    });
    return res.json();
  },

  delete: async (id) => {
    const res = await fetch(`${BASE_URL}/deleteCol/${id}`, {
      method: "DELETE"
    });
    return res.json();
  }
};
