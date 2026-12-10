
import { useEffect, useState } from "react";
import { Bell } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import {
    getNotifications,
    getUnreadCount,
    markNotificationAsRead,
    markAllNotificationsAsRead,
} from "./notificationService";

const NotificationBell = () => {
    const [unreadCount, setUnreadCount] = useState(0);
    const [notifications, setNotifications] = useState([]);
    const [isOpen, setIsOpen] = useState(false);

    const navigate = useNavigate();
    const { user } = useSelector((state) => state.auth);

    const basePath = `/${user?.role?.toLowerCase()}`;

    const fetchUnreadCount = async () => {
        try {
            const response = await getUnreadCount();
            setUnreadCount(
                typeof response === "number"
                    ? response
                    : response.unreadCount ?? 0
            );
        } catch (error) {
            console.error(error);
        }
    };

    const fetchNotifications = async () => {
        try {
            const response = await getNotifications(0, 5);
            setNotifications(
                Array.isArray(response) ? response : response.content ?? []
            );
        } catch (error) {
            console.error("Failed to fetch notifications:", error);
        }
    };

    useEffect(() => {
        fetchUnreadCount();

        const interval = setInterval(fetchUnreadCount, 30000);
        return () => clearInterval(interval);
    }, []);

    const handleBellClick = async () => {
        const opening = !isOpen;
        setIsOpen(opening);

        if (opening) {
            await fetchNotifications();
        }
    };

    const handleNotificationClick = async (notification) => {
        try {
            if (!notification.isRead) {
                await markNotificationAsRead(notification.notificationId);
                await fetchUnreadCount();
            }

            setIsOpen(false);
            navigate(`${basePath}/announcements`);
        } catch (error) {
            console.error("Failed to mark notification as read:", error);
        }
    };

    const handleMarkAllRead = async () => {
        try {
            await markAllNotificationsAsRead();
            setNotifications((previous) =>
                previous.map((notification) => ({
                    ...notification,
                    isRead: true,
                }))
            );
            await fetchUnreadCount();
        } catch (error) {
            console.error("Failed to mark all as read:", error);
        }
    };

    return (
        <div className="relative">
            <button
                onClick={handleBellClick}
                className="relative text-gray-600 hover:text-blue-600"
            >
                <Bell size={22} />

                {unreadCount > 0 && (
                    <span className="absolute -top-2 -right-2 min-w-5 h-5 px-1 flex items-center justify-center rounded-full bg-red-600 text-white text-xs font-semibold">
                        {unreadCount > 99 ? "99+" : unreadCount}
                    </span>
                )}
            </button>

            {isOpen && (
                <div className="absolute right-0 top-10 z-50 w-80 bg-white rounded-lg shadow-xl border border-gray-200">
                    <div className="flex items-center justify-between p-4 border-b">
                        <h3 className="font-semibold text-gray-800">
                            Notifications
                        </h3>

                        {unreadCount > 0 && (
                            <button
                                onClick={handleMarkAllRead}
                                className="text-xs text-blue-600 hover:underline"
                            >
                                Mark all as read
                            </button>
                        )}
                    </div>

                    <div className="max-h-96 overflow-y-auto">
                        {notifications.length === 0 ? (
                            <p className="p-5 text-center text-sm text-gray-500">
                                No notifications available.
                            </p>
                        ) : (
                            notifications.map((notification) => (
                                <button
                                    key={notification.notificationId}
                                    onClick={() =>
                                        handleNotificationClick(notification)
                                    }
                                    className={`w-full text-left p-4 border-b hover:bg-gray-50 ${
                                        !notification.isRead
                                            ? "bg-blue-50"
                                            : ""
                                    }`}
                                >
                                    <div className="flex justify-between gap-2">
                                        <p className="text-sm font-medium text-gray-800">
                                            {notification.title}
                                        </p>

                                        {!notification.isRead && (
                                            <span className="w-2 h-2 mt-1.5 rounded-full bg-blue-600 shrink-0" />
                                        )}
                                    </div>

                                    <p className="text-xs text-gray-500 mt-1 line-clamp-2">
                                        {notification.message}
                                    </p>

                                    <p className="text-xs text-gray-400 mt-2">
                                        {notification.createdByName}
                                    </p>
                                </button>
                            ))
                        )}
                    </div>

                    <button
                        onClick={() => {
                            setIsOpen(false);
                            navigate(`${basePath}/announcements`);
                        }}
                        className="w-full p-3 text-sm text-blue-600 font-medium hover:bg-gray-50"
                    >
                        View all announcements
                    </button>
                </div>
            )}
        </div>
    );
};

export default NotificationBell;
