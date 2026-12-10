import api from "../../services/api";

export const getAllUsers = async () => {
    const response = await api.get("/api/v1/admin/users");
    return response.data;
};

export const createUser = async (request) => {
    const response = await api.post("/api/v1/admin/users", request);
    return response.data;
};

export const createStudentProfile = async (request) => {
    const response = await api.post("/api/v1/admin/users/student", request);
    return response.data;
};

export const createTeacherProfile = async (request) => {
    const response = await api.post("/api/v1/admin/users/teacher", request);
    return response.data;
};
export const getStudentUserById = async (id) => {
    const response = await api.get(`/api/v1/admin/users/student/${id}`);
    return response.data;
};
export const getTeacherUserById = async (id) => {
    const response = await api.get(`/api/v1/admin/users/teacher/${id}`);
    return response.data;
};