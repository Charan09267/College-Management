
import { Link } from "react-router-dom";
import {
    Users,
    Megaphone,
    UserPlus,
    ArrowRight,
    ShieldCheck,
    UserRoundPlus,
    ClipboardList,
    Settings,
} from "lucide-react";

const AdminDashboard = () => {
    return (
        <div className="space-y-8">

            {/* Welcome Banner */}
            <section className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-slate-800 to-slate-950 p-7 text-white shadow-lg sm:p-9">
                <div className="relative z-10 max-w-xl">
                    <p className="mb-2 text-sm font-medium text-slate-300">
                        ADMINISTRATION PORTAL
                    </p>

                    <h1 className="text-2xl font-bold sm:text-3xl">
                        Welcome Back, Admin!
                    </h1>

                    <p className="mt-3 text-sm leading-6 text-slate-300 sm:text-base">
                        Manage platform users, oversee college announcements,
                        and maintain your learning management system.
                    </p>

                    <Link
                        to="/admin/users"
                        className="mt-6 inline-flex items-center gap-2 rounded-lg bg-white px-5 py-3 text-sm font-semibold text-slate-900 transition hover:bg-slate-200"
                    >
                        Manage Platform
                        <ArrowRight size={17} />
                    </Link>
                </div>

                <div className="absolute -right-12 -top-16 h-64 w-64 rounded-full bg-white/5" />
                <div className="absolute -bottom-24 right-24 h-64 w-64 rounded-full bg-white/5" />

                <ShieldCheck
                    size={160}
                    className="absolute bottom-4 right-10 hidden text-white/10 sm:block"
                />
            </section>

            {/* Quick Actions */}
            <section>
                <div className="mb-4">
                    <h2 className="text-lg font-bold text-slate-800">
                        Quick Actions
                    </h2>
                    <p className="mt-1 text-sm text-slate-500">
                        Manage the core areas of your platform.
                    </p>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">

                    {/* Manage Users */}
                    <Link
                        to="/admin/users"
                        className="group rounded-xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-blue-300 hover:shadow-md"
                    >
                        <div className="mb-5 flex items-center justify-between">
                            <div className="rounded-xl bg-blue-50 p-3 text-blue-600">
                                <Users size={25} />
                            </div>

                            <ArrowRight
                                size={19}
                                className="text-slate-400 transition group-hover:translate-x-1 group-hover:text-blue-600"
                            />
                        </div>

                        <h3 className="font-bold text-slate-800">
                            Manage Users
                        </h3>

                        <p className="mt-2 text-sm leading-6 text-slate-500">
                            View student and teacher accounts and access their profiles.
                        </p>

                        <div className="mt-5 flex items-center gap-2 text-sm font-semibold text-blue-600">
                            <ClipboardList size={16} />
                            View all users
                        </div>
                    </Link>

                    {/* Manage Announcements */}
                    <Link
                        to="/admin/announcements"
                        className="group rounded-xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-indigo-300 hover:shadow-md"
                    >
                        <div className="mb-5 flex items-center justify-between">
                            <div className="rounded-xl bg-indigo-50 p-3 text-indigo-600">
                                <Megaphone size={25} />
                            </div>

                            <ArrowRight
                                size={19}
                                className="text-slate-400 transition group-hover:translate-x-1 group-hover:text-indigo-600"
                            />
                        </div>

                        <h3 className="font-bold text-slate-800">
                            Manage Announcements
                        </h3>

                        <p className="mt-2 text-sm leading-6 text-slate-500">
                            Publish important updates and manage existing announcements.
                        </p>

                        <div className="mt-5 flex items-center gap-2 text-sm font-semibold text-indigo-600">
                            <ClipboardList size={16} />
                            View announcements
                        </div>
                    </Link>

                </div>
            </section>

            {/* Create User Shortcut */}
            <section className="flex flex-col gap-4 rounded-xl border border-slate-200 bg-white p-5 shadow-sm sm:flex-row sm:items-center sm:justify-between sm:p-6">
                <div className="flex items-center gap-4">
                    <div className="rounded-xl bg-emerald-50 p-3 text-emerald-600">
                        <UserRoundPlus size={25} />
                    </div>

                    <div>
                        <h3 className="font-bold text-slate-800">
                            Add a New User
                        </h3>
                        <p className="mt-1 text-sm text-slate-500">
                            Create student or teacher accounts.
                        </p>
                    </div>
                </div>

                <Link
                    to="/admin/users/create"
                    className="inline-flex items-center justify-center gap-2 rounded-lg bg-emerald-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-emerald-700"
                >
                    Create User
                    <ArrowRight size={16} />
                </Link>
            </section>

            {/* Platform Overview */}
            <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">

                <div className="mb-6 flex items-center gap-3">
                    <div className="rounded-lg bg-slate-100 p-2.5 text-slate-600">
                        <Settings size={21} />
                    </div>

                    <div>
                        <h2 className="font-bold text-slate-800">
                            Platform Overview
                        </h2>
                        <p className="text-xs text-slate-500">
                            Platform management information
                        </p>
                    </div>
                </div>

                <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-slate-300 bg-slate-50 px-5 py-12 text-center">
                    <div className="mb-4 rounded-full bg-slate-200 p-4 text-slate-500">
                        <Users size={28} />
                    </div>

                    <h3 className="font-semibold text-slate-700">
                        Overview statistics unavailable
                    </h3>

                    <p className="mt-2 max-w-sm text-sm text-slate-500">
                        Platform statistics can be added when dashboard analytics are implemented.
                    </p>
                </div>

            </section>

        </div>
    );
};

export default AdminDashboard;
