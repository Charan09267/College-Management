import api from "../../services/api";

export const getStudentProfile = async () => {
    const response = await api.get("/api/v1/student/details");
    return response.data;
};

export const getTeacherProfile = async () => {
    const response = await api.get("/api/v1/teacher/details");
    return response.data;
};