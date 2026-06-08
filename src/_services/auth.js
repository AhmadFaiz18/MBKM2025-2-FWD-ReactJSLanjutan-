import { useJwt } from "react-jwt";
import { API } from "../_api";

export const login = async ({ email, password }) => {
  try {
    const { data } = await API.post("/login", { email, password });
    return data;
  } catch (error) {
    console.log(error);
    throw error;
  }
};

export const register = async ({ name, email, password }) => {
  try {
    const { data } = await API.post("/register", {
      name,
      email,
      password,
    });
    return data;
  } catch (error) {
    console.log(error.response?.data);
    throw error;
  }
};

export const useDecodeToken = (token) => {
  const { decodeToken, isExpired } = useJwt(token);

  if (!token) {
    return {
      succes: false,
      message: "No token",
      data: null,
    };
  }

  if (isExpired) {
    return {
      succes: false,
      message: "Token expired",
      data: null,
    };
  }

  return {
    succes: true,
    message: "token valid",
    data: decodeToken,
  };
};

export const logout = () => {
  localStorage.removeItem("accessToken");
  localStorage.removeItem("userInfo");
};