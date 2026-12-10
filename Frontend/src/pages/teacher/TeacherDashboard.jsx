
import { Link } from "react-router-dom";
import {
    Video,
    Megaphone,
    PlusCircle,
    ArrowRight,
    Upload,
    ClipboardList,
    UserCircle,
    Clock,
} from "lucide-react";

const TeacherDashboard = () => {
    return (
        <div className="space-y-8">

            {/* Welcome Banner */}
            <section className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-indigo-700 to-violet-700 p-7 text-white shadow-lg sm:p-9">
                <div className="relative z-10 max-w-xl">
                    <p className="mb-2 text-sm font-medium text-indigo-100">
                        TEACHER PORTAL
                    </p>

                    <h1 className="text-2xl font-bold sm:text-3xl">
                        Welcome Back!
                    </h1>

                    <p className="mt-3 text-sm leading-6 text-indigo-100 sm:text-base">
                        Manage your class recordings, publish important
                        announcements, and keep your students informed.
                    </p>

                    <Link
                        to="/teacher/recordings"
                        className="mt-6 inline-flex items-center gap-2 rounded-lg bg-white px-5 py-3 text-sm font-semibold text-indigo-700 transition hover:bg-indigo-50"
                    >
                        Manage Classes
                        <ArrowRight size={17} />
                    </Link>
                </div>

                <div className="absolute -right-12 -top-16 h-64 w-64 rounded-full bg-white/10" />
                <div className="absolute -bottom-24 right-24 h-64 w-64 rounded-full bg-white/10" />

                <ClipboardList
                    size={150}
                    className="absolute bottom-5 right-10 hidden text-white/10 sm:block"
                />
            </section>

            {/* Quick Actions */}
            <section>
                <div className="mb-4">
                    <h2 className="text-lg font-bold text-slate-800">
                        Quick Actions
                    </h2>
                    <p className="mt-1 text-sm text-slate-500">
                        Access your teaching tools.
                    </p>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">

                    {/* Recordings */}
                    <Link
                        to="/teacher/recordings"
                        className="group rounded-xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-blue-300 hover:shadow-md"
                    >
                        <div className="mb-5 flex items-center justify-between">
                            <div className="rounded-xl bg-blue-50 p-3 text-blue-600">
                                <Video size={25} />
                            </div>

                            <ArrowRight
                                size={19}
                                className="text-slate-400 transition group-hover:translate-x-1 group-hover:text-blue-600"
                            />
                        </div>

                        <h3 className="font-bold text-slate-800">
                            Manage Recordings
                        </h3>

                        <p className="mt-2 text-sm leading-6 text-slate-500">
                            Upload class videos and manage your existing recordings.
                        </p>

                        <div className="mt-5 flex items-center gap-2 text-sm font-semibold text-blue-600">
                            <Upload size={16} />
                            Upload or view recordings
                        </div>
                    </Link>

                    {/* Announcements */}
                    <Link
                        to="/teacher/announcements"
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
                            Publish updates and manage announcements for students.
                        </p>

                        <div className="mt-5 flex items-center gap-2 text-sm font-semibold text-indigo-600">
                            <ClipboardList size={16} />
                            View announcements
                        </div>
                    </Link>

                </div>
            </section>

            {/* Create Announcement Shortcut */}
            <section className="flex flex-col gap-4 rounded-xl border border-slate-200 bg-white p-5 shadow-sm sm:flex-row sm:items-center sm:justify-between sm:p-6">
                <div className="flex items-center gap-4">
                    <div className="rounded-xl bg-emerald-50 p-3 text-emerald-600">
                        <PlusCircle size={25} />
                    </div>

                    <div>
                        <h3 className="font-bold text-slate-800">
                            Have an update for your students?
                        </h3>
                        <p className="mt-1 text-sm text-slate-500">
                            Create and publish a new announcement.
                        </p>
                    </div>
                </div>

                <Link
                    to="/teacher/announcements/create"
                    className="inline-flex items-center justify-center gap-2 rounded-lg bg-emerald-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-emerald-700"
                >
                    Create Announcement
                    <ArrowRight size={16} />
                </Link>
            </section>

            {/* Recent Activity */}
            <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">

                <div className="mb-6 flex items-center gap-3">
                    <div className="rounded-lg bg-slate-100 p-2.5 text-slate-600">
                        <Clock size={21} />
                    </div>

                    <div>
                        <h2 className="font-bold text-slate-800">
                            Recent Activity
                        </h2>
                        <p className="text-xs text-slate-500">
                            Your latest teaching activities
                        </p>
                    </div>
                </div>

                <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-slate-300 bg-slate-50 px-5 py-12 text-center">
                    <div className="mb-4 rounded-full bg-slate-200 p-4 text-slate-500">
                        <PlusCircle size={28} />
                    </div>

                    <h3 className="font-semibold text-slate-700">
                        No recent activity
                    </h3>

                    <p className="mt-2 max-w-sm text-sm text-slate-500">
                        Your recent uploads and announcements will be reflected here.
                    </p>
                </div>

            </section>

        </div>
    );
};

export default TeacherDashboard;
