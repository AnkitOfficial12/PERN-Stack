import { create } from 'zustand';
import axios from 'axios';
import toast from 'react-hot-toast';

// base url will be dynamic depending on the environment
const BASE_URL =import.meta.env.MODE === "development" ? "http://localhost:3000": ""

export const useProductStore = create((set, get) => ({
    products: [],
    loading: false,
    error: null,
    currentProduct: null,

    // form state 
    formData: {
        name: "",
        price: "",
        image: "",
    },

    setFormData: (formData) => set({ formData }),
    resetForm: () => set({ formData: { name: "", price: "", image: "" } }),

    addProduct: async (e) => {
        e.preventDefault();
        set({ loading: true });

        try {
            const { formData } = get()
            await axios.post(`${BASE_URL}/api/products`, formData);
            await get().fetchProducts();
            get().resetForm();
            toast.success("Product added successfully");
            document.getElementById("add_product_modal").close();
        } catch (error) {
            console.log("Error in addProduct function", error);
            toast.error("Something went wrong");

        } finally {
            set({ loading: false });
        }
    },

    fetchProducts: async () => {
        set({ loading: true, error: null });
        try {
            const response = await axios.get(`${BASE_URL}/api/products`);
            // console.log("API response:", response.data);
            // Assuming response.data.data is the array of products
            set({ products: response.data.data.rows, error: null });
        } catch (err) {
            // const status = err.response?.status;
            if (err.status == 429) set({ error: "Rate limit exceeded", products: [] });
            else set({ error: "Something went wrong", products: [] });

        } finally {
            set({ loading: false });
        }
    },

    deleteProduct: async (id) => {
        set({ loading: true });
        try {
            await axios.delete(`${BASE_URL}/api/products/${id}`);
            set((prev) => ({ products: prev.products.filter((product) => product.id !== id) }));
            toast.success("Product delete successfully");
        } catch (error) {
            console.log("Error in deleteProduct function", error);
            toast.error("Something went wrong")
        } finally {
            set({ loading: false })
        }
    },

    fetchProduct: async (id) => {
        set({ loading: true });
        try {
            const response = await axios.get(`${BASE_URL}/api/products/${id}`);
            const productData = response?.data?.data;

            if (!productData) {
                throw new Error("Invalid product data");
            }

            set({
                currentProduct: productData,
                formData: productData.rows, // prefill form with current product data
                error: null,
            });
        } catch (error) {
            console.error("Error in fetchProduct:", error.message || error);
            if (error.response) {
                console.error("Server responded with:", error.response.data);
            }

            let errorMessage = "Something went wrong";
            if (error.response?.data?.message) {
                errorMessage = error.response.data.message;
            } else if (error.message) {
                errorMessage = error.message;
            }

            set({ error: errorMessage, currentProduct: null });
        } finally {
            set({ loading: false });
        }
    },

    updateProduct: async (id) => {
        set({ loading: true });
        try {
            const { formData } = get();
            const response = await axios.put(`${BASE_URL}/api/products/${id}`, formData);
            console.log("Update response:", response.data);
            set({ currentProduct: response.data.data.rows });
            toast.success("Product update successfully");
        } catch (error) {
            toast.error("Something went wrong");
            console.log("Error in updateProduct function", error);

        } finally {
            set({ loading: false })
        }
    },
}));



