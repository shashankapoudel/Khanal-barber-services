const BASE_URL =
  import.meta.env.MODE === "development"
    ? "http://localhost:8000/api"
    : "https://khanal-barber-services.onrender.com/api";

export default BASE_URL;
