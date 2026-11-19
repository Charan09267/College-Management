
import api from "../../services/api";

export const getStudentProfile = async () => {
    const response = await api.get("/api/v1/student/details");
    return response.data;
};
