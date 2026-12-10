import api from "../../services/api";

export const getAllUsers = async () => {
    const response = await api.get("/api/v1/admin/users");
    return response.data;
};