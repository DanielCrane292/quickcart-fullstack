import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import client from "../api/client";

// Get all products
export const useProducts = () =>
    useQuery({
        queryKey: ["products"],
        queryFn: async () => (await client.get("/products")).data,
    });

// Create product
export const useCreateProduct = () => {
    const qc = useQueryClient();
    return useMutation({
        mutationFn: (newProduct) =>
            client.post("/products", newProduct).then(res => res.data),
        onSuccess: () => qc.invalidateQueries(["products"]),
    });
};

// Update product
export const useUpdateProduct = () => {
    const qc = useQueryClient();
    return useMutation({
        mutationFn: ({ id, ...updates }) =>
            client.put(`/products/${id}`, updates).then(res => res.data), // use id directly
        onSuccess: () => qc.invalidateQueries(["products"]),
    });
};

// Delete product
export const useDeleteProduct = () => {
    const qc = useQueryClient();
    return useMutation({
        mutationFn: (id) => client.delete(`/products/${id}`), // use id directly
        onSuccess: () => qc.invalidateQueries(["products"]),
    });
};
