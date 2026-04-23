import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000/api",
});

// 🔐 ATTACH TOKEN
API.interceptors.request.use(
  (req) => {
    const user = JSON.parse(localStorage.getItem("patient"));

    if (user?.token) {
      req.headers.Authorization = `Bearer ${user.token}`;
    }

    return req;
  },
  (error) => Promise.reject(error)
);

// ⚠️ SAFE ERROR HANDLING
API.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {

      const isAuthPage =
        window.location.pathname.includes("login") ||
        window.location.pathname.includes("register");

      // ❌ login/register par logout mat karo
      if (!isAuthPage) {
        localStorage.removeItem("patient");
        window.location.href = "/";
      }
    }

    return Promise.reject(error);
  }
);

// 🔐 USER APIs
export const registerUser = (data) => API.post("/users/register", data);
export const loginUser = (data) => API.post("/users/login", data);

// 👤 PROFILE
export const getProfile = () => API.get("/users/profile");

// 🏥 DATA APIs
export const getHospitals = () => API.get("/hospitals");
export const getMedicines = () => API.get("/medicines");
export const getNGOs = () => API.get("/ngos");
export const getSchemes = () => API.get("/schemes");

// 📅 APPOINTMENTS
export const bookAppointment = (data) => API.post("/appointments", data);
export const getAppointments = () => API.get("/appointments/my");

export default API;