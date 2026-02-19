import { useQuery } from "@tanstack/react-query";
import api from "../api/axios.jsx";

export const useUsers = () => {
  return useQuery({
    queryKey: ["users"],
    queryFn: async () => {
      const { data } = await api.get("/users"); // Backend route: /api/users
      return data;
    },
  });
};