const API_URL = import.meta.env.VITE_BASE_URL_ADMIN;

export const adminApi = {
    getUsers: async () => {
        const res = await fetch(`${API_URL}/users`, {
            headers: {
                Authorization: `Bearer ${localStorage.getItem("token")}`
            }
        });

        if (!res.ok) throw new Error("Failed to fetch users");
        return res.json();
    },
    getAppointments: async () => {
        const res = await fetch(`${API_URL}/appointments`, {
            headers: {
                Authorization: `Bearer ${localStorage.getItem("token")}`,
            },
        });

        if (!res.ok) throw new Error("Failed to fetch appointments");
        return res.json();
    },

    getReviews: async () => {
        const res = await fetch(`${API_URL}/reviews`, {
            headers: {
                Authorization: `Bearer ${localStorage.getItem("token")}`,
            },
        });

        if (!res.ok) throw new Error("Failed to fetch reviews");
        return res.json();
    },

    createReview: async ({ serviceName, rating, review }) => {
        const res = await fetch(`${API_URL}/reviews`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${localStorage.getItem("token")}`,
            },
            body: JSON.stringify({ serviceName, rating, review }),
        });

        if (!res.ok) throw new Error("Failed to create review");
        return res.json();
    },

    updateReview: async (id, fields) => {
        const res = await fetch(`${API_URL}/reviews/${id}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${localStorage.getItem("token")}`,
            },
            body: JSON.stringify(fields),
        });

        if (!res.ok) throw new Error("Failed to update review");
        return res.json();
    },

    deleteReview: async (id) => {
        const res = await fetch(`${API_URL}/reviews/${id}`, {
            method: "DELETE",
            headers: {
                Authorization: `Bearer ${localStorage.getItem("token")}`,
            },
        });

        if (!res.ok) throw new Error("Failed to delete review");
        return res.json();
    },
};