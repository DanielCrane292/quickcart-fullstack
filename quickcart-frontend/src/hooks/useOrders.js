// src/hooks/useOrders.js
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import client from "../api/client";

// Fetch all orders
export const useOrders = () =>
    useQuery({
        queryKey: ["orders"],
        queryFn: async () => {
            const token = localStorage.getItem("token");
            const { data } = await client.get("/orders", {
                headers: { Authorization: `Bearer ${token}` },
            });
            return data;
        },
    });

// Create new order
export const useCreateOrder = () => {
    const qc = useQueryClient();
    return useMutation({
        mutationFn: async (order) => {
            const token = localStorage.getItem("token");
            const { data } = await client.post("/orders", order, {
                headers: { Authorization: `Bearer ${token}` },
            });
            return data;
        },
        onSuccess: () => {
            qc.invalidateQueries({ queryKey: ["orders"] });
            qc.invalidateQueries({ queryKey: ["products"] }); // stock qty update
        },
    });
};

// Update order status (e.g. Pending → Shipped)
export const useUpdateOrder = () => {
    const qc = useQueryClient();
    return useMutation({
        mutationFn: async ({ id, status }) => {
            const token = localStorage.getItem("token");
            const { data } = await client.put(
                `/orders/${id}/status?status=${status}`,
                {},
                { headers: { Authorization: `Bearer ${token}` } }
            );
            return data;
        },
        onSuccess: () => qc.invalidateQueries({ queryKey: ["orders"] }),
    });
};

// Delete order
export const useDeleteOrder = () => {
    const qc = useQueryClient();
    return useMutation({
        mutationFn: async (id) => {
            const token = localStorage.getItem("token");
            await client.delete(`/orders/${id}`, {
                headers: { Authorization: `Bearer ${token}` },
            });
        },
        onSuccess: () => {
            qc.invalidateQueries({ queryKey: ["orders"] });
            qc.invalidateQueries({ queryKey: ["products"] });
        },
    });
};
