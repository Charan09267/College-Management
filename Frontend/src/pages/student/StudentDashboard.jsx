
import { Link } from "react-router-dom";
import {
    AlertTriangle,
    Megaphone,
    Video,
    ArrowRight,
    BookOpen,
    UserCircle,
    Clock,
} from "lucide-react";

const StudentDashboard = () => {
    return (
        <div className="space-y-8">

            {/* Welcome Section */}
            <section className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-blue-700 to-indigo-700 p-7 text-white shadow-lg sm:p-9">
                <div className="relative z-10 max-w-xl">
                    <p className="mb-2 text-sm font-medium text-blue-100">
                        STUDENT PORTAL
                    </p>

                    <h1 className="text-2xl font-bold sm:text-3xl">
                        Your Learning Space
                    </h1>

                    <p className="mt-3 text-sm leading-6 text-blue-100 sm:text-base">
                        Access your class recordings, stay updated with
                        announcements, and keep track of your academic activities.
                    </p>

                    <Link
                        to="/student/recordings"
                        className="mt-6 inline-flex items-center gap-2 rounded-lg bg-white px-5 py-3 text-sm font-semibold text-blue-700 transition hover:bg-blue-50"
                    >
                        Explore Recordings
                        <ArrowRight size={17} />
                    </Link>
                </div>

                <div className="absolute -right-12 -top-16 h-64 w-64 rounded-full bg-white/10" />
                <div className="absolute -bottom-24 right-24 h-64 w-64 rounded-full bg-white/10" />

                <BookOpen
                    size={150}
                    className="absolute bottom-5 right-10 hidden text-white/10 sm:block"
                />
            </section>

            {/* Quick Access */}
            <section>
                <div className="mb-4">
                    <h2 className="text-lg font-bold text-slate-800">
                        Quick Access
                    </h2>
                    <p className="mt-1 text-sm text-slate-500">
                        Quickly navigate to your academic resources.
                    </p>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">

                    <Link
                        to="/student/recordings"
                        className="group flex items-center gap-4 rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:border-blue-300 hover:shadow-md"
                    >
                        <div className="rounded-xl bg-blue-50 p-3 text-blue-600">
                            <Video size={24} />
                        </div>

                        <div className="flex-1">
                            <h3 className="font-semibold text-slate-800">
                                Class Recordings
                            </h3>
                            <p className="mt-1 text-xs text-slate-500">
                                Watch recorded lectures
                            </p>
                        </div>

                        <ArrowRight
                            size={18}
                            className="text-slate-400 transition group-hover:translate-x-1 group-hover:text-blue-600"
                        />
                    </Link>

                    <Link
                        to="/student/announcements"
                        className="group flex items-center gap-4 rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:border-indigo-300 hover:shadow-md"
                    >
                        <div className="rounded-xl bg-indigo-50 p-3 text-indigo-600">
                            <Megaphone size={24} />
                        </div>

                        <div className="flex-1">
                            <h3 className="font-semibold text-slate-800">
                                Announcements
                            </h3>
                            <p className="mt-1 text-xs text-slate-500">
                                View college updates
                            </p>
                        </div>

                        <ArrowRight
                            size={18}
                            className="text-slate-400 transition group-hover:translate-x-1 group-hover:text-indigo-600"
                        />
                    </Link>

                    <Link
                        to="/student/profile"
                        className="group flex items-center gap-4 rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:border-purple-300 hover:shadow-md"
                    >
                        <div className="rounded-xl bg-purple-50 p-3 text-purple-600">
                            <UserCircle size={24} />
                        </div>

                        <div className="flex-1">
                            <h3 className="font-semibold text-slate-800">
                                My Profile
                            </h3>
                            <p className="mt-1 text-xs text-slate-500">
                                View your details
                            </p>
                        </div>

                        <ArrowRight
                            size={18}
                            className="text-slate-400 transition group-hover:translate-x-1 group-hover:text-purple-600"
                        />
                    </Link>

                </div>
            </section>

            {/* Main Dashboard Content */}
            <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">

                {/* Recent Recordings */}
                <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm xl:col-span-2">

                    <div className="mb-6 flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <div className="rounded-lg bg-blue-50 p-2.5 text-blue-600">
                                <Video size={21} />
                            </div>

                            <div>
                                <h2 className="font-bold text-slate-800">
                                    Recent Recordings
                                </h2>
                                <p className="text-xs text-slate-500">
                                    Your recently uploaded lectures
                                </p>
                            </div>
                        </div>

                        <Link
                            to="/student/recordings"
                            className="flex items-center gap-1 text-sm font-medium text-blue-600 hover:text-blue-800"
                        >
                            View all <ArrowRight size={15} />
                        </Link>
                    </div>

                    <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-slate-300 bg-slate-50 px-5 py-12 text-center">
                        <div className="mb-4 rounded-full bg-blue-100 p-4 text-blue-600">
                            <Video size={30} />
                        </div>

                        <h3 className="font-semibold text-slate-700">
                            No recordings available
                        </h3>

                        <p className="mt-2 max-w-sm text-sm text-slate-500">
                            Newly uploaded class recordings will appear here.
                        </p>

                        <Link
                            to="/student/recordings"
                            className="mt-5 text-sm font-semibold text-blue-600 hover:underline"
                        >
                            Browse recordings
                        </Link>
                    </div>
                </section>

                {/* Announcements */}
                <section className="space-y-6">

                    {/* Emergency */}
                    <div className="rounded-xl border border-red-100 bg-white p-5 shadow-sm">

                        <div className="mb-4 flex items-center gap-3">
                            <div className="rounded-lg bg-red-50 p-2.5 text-red-600">
                                <AlertTriangle size={20} />
                            </div>

                            <div>
                                <h2 className="font-bold text-slate-800">
                                    Emergency Updates
                                </h2>
                                <p className="text-xs text-slate-500">
                                    Important alerts
                                </p>
                            </div>
                        </div>

                        <div className="rounded-lg border border-red-100 bg-red-50/70 p-4">
                            <p className="text-sm text-slate-600">
                                No emergency announcements at the moment.
                            </p>
                        </div>

                    </div>

                    {/* Regular */}
                    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">

                        <div className="mb-4 flex items-center gap-3">
                            <div className="rounded-lg bg-indigo-50 p-2.5 text-indigo-600">
                                <Megaphone size={20} />
                            </div>

                            <div>
                                <h2 className="font-bold text-slate-800">
                                    Announcements
                                </h2>
                                <p className="text-xs text-slate-500">
                                    Latest college updates
                                </p>
                            </div>
                        </div>

                        <div className="flex flex-col items-center rounded-lg bg-slate-50 px-4 py-7 text-center">
                            <Clock size={25} className="mb-3 text-slate-400" />

                            <p className="text-sm text-slate-600">
                                No new announcements.
                            </p>
                        </div>

                        <Link
                            to="/student/announcements"
                            className="mt-4 flex items-center justify-center gap-2 text-sm font-semibold text-blue-600 hover:text-blue-800"
                        >
                            View announcements
                            <ArrowRight size={15} />
                        </Link>

                    </div>
                </section>
            </div>
        </div>
    );
};

export default StudentDashboard;
