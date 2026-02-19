import { useMutation } from "@tanstack/react-query";
import api from "../../api/axios.jsx";

const loginUser = async (credentials) => {
  const { data } = await api.post("/auth/login", credentials);
  return data;
};

export const useLogin = () => {
  return useMutation({
    mutationFn: loginUser,
  });
};
