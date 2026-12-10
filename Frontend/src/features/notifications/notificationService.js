
import api from "../../services/api";

// Recipient notification APIs (Student / Teacher)
export const getNotifications = async (page = 0, size = 10) => {
    const response = await api.get("/api/v1/notifications", {
        params: { page, size },
    });
    return response.data;
};

export const getUnreadCount = async () => {
    const response = await api.get(
        "/api/v1/notifications/unread-count"
    );
    return response.data;
};

export const markNotificationAsRead = async (notificationId) => {
    const response = await api.patch(
        `/api/v1/notifications/${notificationId}/read`
    );
    return response.data;
};

export const markAllNotificationsAsRead = async () => {
    const response = await api.patch(
        "/api/v1/notifications/read-all"
    );
    return response.data;
};

// Recipient notification details
export const getNotificationById = async (notificationId) => {
    const response = await api.get(
        `/api/v1/notifications/${notificationId}`
    );
    return response.data;
};

// Delete managed notification
export const deleteNotification = async (notificationId) => {
    await api.delete(
        `/api/v1/notifications/manage/${notificationId}`
    );
};

// Download notification attachment
export const downloadNotificationAttachment = async (attachmentId) => {
    const response = await api.get(
        `/api/v1/notifications/attachments/${attachmentId}/download`,
        {
            responseType: "blob",
        }
    );

    return response.data;
};

// Admin notification creation
export const createAdminNotification = async (request, attachments = []) => {
    const formData = new FormData();

    formData.append(
        "request",
        new Blob([JSON.stringify(request)], {
            type: "application/json",
        })
    );

    attachments.forEach((file) => {
        formData.append("attachments", file);
    });

    const response = await api.post(
        "/api/v1/admin/notifications",
        formData
    );

    return response.data;
};

// Teacher notification creation
export const createTeacherNotification = async (request, attachments = []) => {
    const formData = new FormData();

    formData.append(
        "request",
        new Blob([JSON.stringify(request)], {
            type: "application/json",
        })
    );

    attachments.forEach((file) => {
        formData.append("attachments", file);
    });

    const response = await api.post(
        "/api/v1/teacher/notifications",
        formData
    );

    return response.data;
};
