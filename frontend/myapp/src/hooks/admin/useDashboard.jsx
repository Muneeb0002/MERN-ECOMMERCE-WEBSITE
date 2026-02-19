import { useQuery } from "@tanstack/react-query";
import api from "../../api/axios.jsx";

const fetchDashboard = async () => {
  const { data } = await api.get("/dashboard/overview");
  return data?.stats || {
    totalUsers: 0,
    totalOrders: 0,
    totalRevenue: 0,
    monthlyOrders: [],
    recentOrders: [],
  };
};


export const useDashboard = () => {
  return useQuery({
    queryKey: ["overview"],
    queryFn: fetchDashboard,
    staleTime: 1000 * 60 * 5,
  });
};
