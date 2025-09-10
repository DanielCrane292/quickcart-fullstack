// src/hooks/useCustomers.js
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import client from "../api/client";

// Fetch all customers
export const useCustomers = () => {
    return useQuery({
        queryKey: ["customers"],
        queryFn: async () => {
            const { data } = await client.get("/customers");
            return data;
        },
    });
};

// Delete customer
export const useDeleteCustomer = () => {
    const qc = useQueryClient();
    return useMutation({
        mutationFn: async (id) => {
            await client.delete(`/customers/${id}`);
        },
        onSuccess: () => {
            qc.invalidateQueries(["customers"]);
        },
    });
};

// Create customer
export const useCreateCustomer = () => {
    const qc = useQueryClient();
    return useMutation({
        mutationFn: async (newCustomer) => {
            const { data } = await client.post("/customers", newCustomer);
            return data;
        },
        onSuccess: () => {
            qc.invalidateQueries(["customers"]);
        },
    });
};
