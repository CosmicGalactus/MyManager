import axios from "axios";
import { BASE_URL } from "../constants";

const options = { withCredentials: true, timeout: 12000 };

export async function checkAuth(navigate) {
  try {
    await axios.get(BASE_URL + "/user/authcheck", options);
  } catch (error) {
    if (error.response?.status !== 401) return navigate("/");
    try {
      await axios.get(BASE_URL + "/user/refreshToken", options);
      await axios.get(BASE_URL + "/user/authcheck", options);
    } catch {
      return navigate("/");
    }
  }
  navigate("/dashboard");
}
