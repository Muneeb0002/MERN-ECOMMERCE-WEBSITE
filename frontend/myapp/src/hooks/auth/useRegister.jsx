import { useMutation } from "@tanstack/react-query";
import api from "../../api/axios.jsx";

const registerUser = async (userData) => {
  const { data } = await api.post("/auth/register", userData);
  return data;
};

export const useRegister = () => {
  return useMutation({
    mutationFn: registerUser,
  });
};
