import { useMutation, useQueryClient } from "@tanstack/react-query";
import axios from "axios";

const API_URL = "http://localhost:5000/api/orders";

export const useCreateOrder = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (orderData) => {
      const { data } = await axios.post(API_URL, orderData);
      return data;
    },
    onSuccess: () => {
      // Order hone ke baad agar koi order list hai toh wo refresh ho jaye
      queryClient.invalidateQueries(["orders"]);
    },
  });
};