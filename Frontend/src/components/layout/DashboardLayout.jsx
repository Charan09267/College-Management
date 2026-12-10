
import { useState } from "react";
import { NavLink, Outlet } from "react-router-dom";
import { useSelector } from "react-redux";

import {
    LayoutDashboard,
    Video,
    Megaphone,
    UserCircle,
    Menu,
    UserPlus,
    X,
    GraduationCap,
} from "lucide-react";

import LogoutButton from "../common/LogoutButton";
import NotificationBell from "../../features/notifications/NotificationBell";

const navigation = {
    STUDENT: [
        { name: "Dashboard", path: "dashboard", icon: LayoutDashboard },
        { name: "Recordings", path: "recordings", icon: Video },
        { name: "Announcements", path: "announcements", icon: Megaphone },
        { name: "Profile", path: "profile", icon: UserCircle },
    ],

    TEACHER: [
        { name: "Dashboard", path: "dashboard", icon: LayoutDashboard },
        { name: "Recordings", path: "recordings", icon: Video },
        { name: "Announcements", path: "announcements", icon: Megaphone },
        {
            name: "Create Announcement",
            path: "announcements/create",
            icon: Megaphone,
        },
        { name: "Profile", path: "profile", icon: UserCircle },
    ],

    ADMIN: [
        { name: "Dashboard", path: "dashboard", icon: LayoutDashboard },
        { name: "Users", path: "users", icon: UserCircle },
        { name: "Create User", path: "users/create", icon: UserPlus },
        { name: "Announcements", path: "announcements", icon: Megaphone },
        {
            name: "Create Announcement",
            path: "announcements/create",
            icon: Megaphone,
        },
    ],
};

const DashboardLayout = () => {
    const { user } = useSelector((state) => state.auth);

    const [sidebarOpen, setSidebarOpen] = useState(false);

    const role = user?.role;
    const menuItems = navigation[role] || [];
    const basePath = `/${role?.toLowerCase()}`;

    return (
        <div className="min-h-screen bg-slate-50">

            {/* Mobile Overlay */}
            {sidebarOpen && (
                <button
                    aria-label="Close sidebar"
                    onClick={() => setSidebarOpen(false)}
                    className="fixed inset-0 z-40 bg-black/50 lg:hidden"
                />
            )}

            {/* Sidebar */}
            <aside
                className={`fixed inset-y-0 left-0 z-50 flex w-72 flex-col bg-slate-950 text-white transition-transform duration-300 lg:translate-x-0 ${
                    sidebarOpen ? "translate-x-0" : "-translate-x-full"
                }`}
            >
                {/* Logo */}
                <div className="flex h-20 items-center justify-between border-b border-slate-800 px-6">
                    <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600">
                            <GraduationCap size={24} />
                        </div>

                        <div>
                            <h1 className="text-lg font-bold tracking-wide">
                                LectureHub
                            </h1>
                            <p className="text-xs text-slate-400">
                                Learning Management
                            </p>
                        </div>
                    </div>

                    <button
                        onClick={() => setSidebarOpen(false)}
                        className="text-slate-400 hover:text-white lg:hidden"
                        aria-label="Close sidebar"
                    >
                        <X size={22} />
                    </button>
                </div>

                {/* Navigation */}
                <div className="px-5 pt-8 pb-3">
                    <p className="text-xs font-semibold uppercase tracking-widest text-slate-500">
                        Main Menu
                    </p>
                </div>

                <nav className="flex-1 space-y-2 overflow-y-auto px-4">
                    {menuItems.map((item) => {
                        const Icon = item.icon;

                        return (
                            <NavLink
                                key={item.path}
                                to={`${basePath}/${item.path}`}
                                end
                                onClick={() => setSidebarOpen(false)}
                                className={({ isActive }) =>
                                    `flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition-all ${
                                        isActive
                                            ? "bg-blue-600 text-white shadow-lg shadow-blue-950/30"
                                            : "text-slate-400 hover:bg-slate-800 hover:text-white"
                                    }`
                                }
                            >
                                <Icon size={19} />
                                <span>{item.name}</span>
                            </NavLink>
                        );
                    })}
                </nav>

                {/* User / Logout */}
                <div className="border-t border-slate-800 p-4">
                    <div className="mb-4 flex items-center gap-3 rounded-xl bg-slate-900 p-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-600/20 text-blue-400">
                            <UserCircle size={23} />
                        </div>

                        <div className="min-w-0">
                            <p className="truncate text-sm font-medium text-white">
                                {user?.email}
                            </p>
                            <p className="text-xs capitalize text-slate-400">
                                {role?.toLowerCase()} Account
                            </p>
                        </div>
                    </div>

                    <LogoutButton />
                </div>
            </aside>

            {/* Main Content */}
            <div className="min-h-screen lg:ml-72">

                {/* Header */}
                <header className="sticky top-0 z-30 flex h-20 items-center justify-between border-b border-slate-200 bg-white px-5 sm:px-8">

                    <div className="flex items-center gap-4">
                        <button
                            onClick={() => setSidebarOpen(true)}
                            className="rounded-lg p-2 text-slate-600 transition hover:bg-slate-100 lg:hidden"
                            aria-label="Open sidebar"
                        >
                            <Menu size={23} />
                        </button>

                        <div>
                            <p className="text-sm font-semibold text-slate-800">
                                Welcome back
                            </p>
                            <p className="text-xs text-slate-500">
                                Manage your academic activities
                            </p>
                        </div>
                    </div>

                    <div className="flex items-center gap-5">
                        <NotificationBell />

                        <div className="hidden h-9 border-l border-slate-200 sm:block" />

                        <div className="hidden text-right sm:block">
                            <p className="max-w-52 truncate text-sm font-semibold text-slate-800">
                                {user?.email}
                            </p>
                            <p className="text-xs font-medium text-blue-600">
                                {role}
                            </p>
                        </div>
                    </div>
                </header>

                {/* Page Content */}
                <main className="p-4 sm:p-6 lg:p-8">
                    <Outlet />
                </main>
            </div>
        </div>
    );
};

export default DashboardLayout;
