import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import api from "../api/axios.jsx";

// Fetch all products
export const useProducts = () => {
  return useQuery({
    queryKey: ["products"],
    queryFn: async () => {
      const { data } = await api.get("/products");
      return data;
    },
  });
};

// Add product
export const useAddProduct = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (product) => {
      const { data } = await api.post("/products", product); // token automatically attached
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries(["products"]);
    },
  });
};

// Delete product
export const useDeleteProduct = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (id) => {
      const { data } = await api.delete(`/products/${id}`);
      return data;
    },
    onSuccess: () => queryClient.invalidateQueries(["products"]),
  });
};

// useProducts.jsx ke andar add karein
export const useUpdateProduct = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({ id, formData }) => {
      // Backend route check karein: /api/products/:id
      const { data } = await api.put(`/products/${id}`, formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      return data;
    },
    onSuccess: () => queryClient.invalidateQueries(["products"]),
  });
};