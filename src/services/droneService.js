import axios from "axios";

const API = "https://darhubbackend.onrender.com/admin";

export const createDrone = (data) => {

  const token = localStorage.getItem("token"); // login ke baad save hua hoga

  return axios.post(
    `${API}/drones`,
    data,
    {
      headers: {
        Authorization: `Bearer ${token}`
      }
    }
  );
};