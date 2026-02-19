import { useQuery } from "@tanstack/react-query";
import api from "../api/axios";


const fetchProductById = async (id) => {
  const { data } = await api.get(`/products/${id}`);
  return data;
};

const useProductById = (id) => {
  return useQuery({
    queryKey: ["product", id],
    queryFn: () => fetchProductById(id),
    enabled: !!id, // id hone par hi call kare
  });
};

export default useProductById;