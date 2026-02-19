import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import api from "../../api/axios.jsx";
import { message } from "antd"; // <--- Yeh line miss ho gayi thi

// Get all orders (Admin)
export const useOrders = () => {
  return useQuery({
    queryKey: ["orders"],
    queryFn: async () => {
      const { data } = await api.get("/admin/orders"); // Check karein aapka path yehi hai
      return data;
    },
  });
};

// Update Order Status
export const useUpdateOrderStatus = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({ id, status }) => {
      // API call: PUT http://localhost:5000/api/admin/orders/:id
      const { data } = await api.put(`/admin/orders/${id}`, { status });
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries(["orders"]); // Table refresh karega
      message.success("Order status updated in database!");
    },
    onError: (err) => {
      message.error(err.response?.data?.message || "Failed to update status");
    }
  });
};