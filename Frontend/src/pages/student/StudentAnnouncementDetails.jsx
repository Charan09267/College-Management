
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, Bell, Paperclip } from "lucide-react";
import {
    getNotificationById,
    downloadNotificationAttachment,
} from "../../features/notifications/notificationService";

const StudentAnnouncementDetails = () => {
    const { notificationId } = useParams();
    const navigate = useNavigate();

    const [notification, setNotification] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [downloadError, setDownloadError] = useState("");

    useEffect(() => {
        const fetchNotification = async () => {
            try {
                setLoading(true);
                setError("");

                const data = await getNotificationById(notificationId);
                setNotification(data);
            } catch (err) {
                setError(
                    err.response?.data?.message ||
                    "Unable to load announcement."
                );
            } finally {
                setLoading(false);
            }
        };

        fetchNotification();
    }, [notificationId]);

    const handleDownload = async (attachment) => {
        try {
            setDownloadError("");

            const file = await downloadNotificationAttachment(attachment.id);

            const blobUrl = window.URL.createObjectURL(file);
            const link = document.createElement("a");

            link.href = blobUrl;
            link.download = attachment.fileName || "attachment";

            document.body.appendChild(link);
            link.click();
            link.remove();

            window.URL.revokeObjectURL(blobUrl);
        } catch (error) {
            console.error("Attachment download failed:", error);
            setDownloadError(
                "Failed to download attachment. Please try again."
            );
        }
    };

    if (loading) {
        return <div className="p-6">Loading announcement...</div>;
    }

    if (error || !notification) {
        return (
            <div className="p-6">
                <p className="text-red-600">
                    {error || "Announcement not found."}
                </p>

                <button
                    onClick={() => navigate("/student/announcements")}
                    className="mt-4 text-blue-600"
                >
                    Back to announcements
                </button>
            </div>
        );
    }

    return (
        <div className="max-w-4xl mx-auto p-6">
            <button
                onClick={() => navigate("/student/announcements")}
                className="flex items-center gap-2 mb-6 text-gray-600 hover:text-blue-600"
            >
                <ArrowLeft size={18} />
                Back to announcements
            </button>

            <div className="bg-white rounded-xl shadow-sm border p-6">
                <div className="flex items-center gap-2 mb-4 text-blue-600">
                    <Bell size={20} />
                    <span className="font-medium">
                        {notification.category}
                    </span>
                </div>

                <div className="flex flex-wrap gap-2 mb-4">
                    <span
                        className={`px-3 py-1 rounded-full text-sm ${
                            notification.priority === "URGENT"
                                ? "bg-red-100 text-red-700"
                                : "bg-gray-100 text-gray-700"
                        }`}
                    >
                        {notification.priority}
                    </span>

                    <span className="px-3 py-1 rounded-full text-sm bg-gray-100 text-gray-700">
                        {notification.isRead ? "Read" : "Unread"}
                    </span>
                </div>

                <h1 className="text-2xl font-bold text-gray-900 mb-3">
                    {notification.title}
                </h1>

                <div className="text-sm text-gray-500 mb-6">
                    <p>Published by: {notification.createdByName}</p>
                    <p>
                        {notification.publishedAt
                            ? new Date(notification.publishedAt).toLocaleString()
                            : "Publication date unavailable"}
                    </p>
                </div>

                <div className="border-t pt-6">
                    <p className="text-gray-700 whitespace-pre-wrap leading-7">
                        {notification.message}
                    </p>
                </div>

                {notification.attachments?.length > 0 && (
                    <div className="border-t mt-6 pt-6">
                        <h2 className="font-semibold mb-4">
                            Attachments
                        </h2>

                        {downloadError && (
                            <p className="mb-3 text-sm text-red-600">
                                {downloadError}
                            </p>
                        )}

                        <div className="space-y-3">
                            {notification.attachments.map((attachment) => (
                                <div
                                    key={attachment.id}
                                    className="flex items-center justify-between gap-3 p-3 bg-gray-50 rounded-lg"
                                >
                                    <div className="flex items-center gap-3 min-w-0">
                                        <Paperclip size={18} />

                                        <div className="min-w-0">
                                            <p className="font-medium text-gray-800 truncate">
                                                {attachment.fileName}
                                            </p>

                                            <p className="text-sm text-gray-500">
                                                {attachment.contentType}
                                            </p>
                                        </div>
                                    </div>

                                    <button
                                        onClick={() => handleDownload(attachment)}
                                        className="text-sm font-medium text-blue-600 hover:text-blue-800 shrink-0"
                                    >
                                        Download
                                    </button>
                                </div>
                            ))}
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default StudentAnnouncementDetails;
