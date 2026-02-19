import axios from "axios"; // 👈 Yahan direct 'axios' import karo, 'api' nahi
import { useMutation } from "@tanstack/react-query";

export const useCreateOrder = () => {
  return useMutation({
    mutationFn: async (orderData) => {
      const token = localStorage.getItem("token"); // Token local storage se uthao

      // 🔥 Seedha axios call bina kisi interceptor ke chakkar ke
      const { data } = await axios.post("http://localhost:5000/api/orders", orderData, {
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}` // 🔥 Token direct ghusa diya
        }
      });
      return data;
    },
  });
};