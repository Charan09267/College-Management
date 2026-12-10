
import { useEffect, useState } from "react";
import {
    Video,
    PlayCircle,
    Calendar,
    BookOpen,
    Clock,
    X,
    GraduationCap,
    Film,
} from "lucide-react";

import {
    getStudentRecordings,
    streamStudentRecording,
} from "../../features/recordings/recordingService";

import api from "../../services/api";

const StudentRecordings = () => {
    const [recordings, setRecordings] = useState([]);
    const [selectedRecording, setSelectedRecording] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchRecordings = async () => {
            try {
                const data = await getStudentRecordings();
                setRecordings(data);
            } catch (err) {
                setError(
                    err.response?.data?.message ||
                    "Failed to load recordings."
                );
            } finally {
                setLoading(false);
            }
        };

        fetchRecordings();
    }, []);

    const getStreamUrl = (recordingId) => {
        return `${api.defaults.baseURL}${streamStudentRecording(recordingId)}`;
    };

    const formatDate = (date) => {
        if (!date) return "Date unavailable";

        return new Date(`${date}T00:00:00`).toLocaleDateString("en-IN", {
            day: "numeric",
            month: "short",
            year: "numeric",
        });
    };

    if (loading) {
        return (
            <div className="flex min-h-64 items-center justify-center">
                <div className="text-center">
                    <div className="mx-auto mb-3 h-9 w-9 animate-spin rounded-full border-4 border-blue-100 border-t-blue-600" />
                    <p className="text-sm text-slate-500">
                        Loading class recordings...
                    </p>
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="rounded-xl border border-red-200 bg-red-50 p-5">
                <p className="font-medium text-red-700">
                    Unable to load recordings
                </p>
                <p className="mt-1 text-sm text-red-600">{error}</p>
            </div>
        );
    }

    return (
        <div className="space-y-7">

            {/* Page Header */}
            <section className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                    <div className="mb-2 flex items-center gap-2 text-sm font-medium text-blue-600">
                        <GraduationCap size={18} />
                        Learning Resources
                    </div>

                    <h1 className="text-2xl font-bold text-slate-800 sm:text-3xl">
                        Class Recordings
                    </h1>

                    <p className="mt-2 text-sm text-slate-500">
                        Watch and revisit your recorded classroom lectures.
                    </p>
                </div>

                <div className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3 shadow-sm">
                    <div className="rounded-lg bg-blue-50 p-2 text-blue-600">
                        <Film size={20} />
                    </div>

                    <div>
                        <p className="text-xl font-bold text-slate-800">
                            {recordings.length}
                        </p>
                        <p className="text-xs text-slate-500">
                            Available recordings
                        </p>
                    </div>
                </div>
            </section>

            {/* Selected Video Player */}
            {selectedRecording && (
                <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">

                    <div className="flex items-center justify-between gap-4 border-b border-slate-100 p-4 sm:p-5">
                        <div className="min-w-0">
                            <p className="mb-1 text-xs font-medium uppercase tracking-wide text-blue-600">
                                Now Playing
                            </p>

                            <h2 className="truncate font-bold text-slate-800">
                                {selectedRecording.title}
                            </h2>
                        </div>

                        <button
                            onClick={() => setSelectedRecording(null)}
                            className="flex shrink-0 items-center gap-2 rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-600 transition hover:border-red-200 hover:bg-red-50 hover:text-red-600"
                        >
                            <X size={16} />
                            Close
                        </button>
                    </div>

                    <div className="bg-black">
                        <video
                            key={selectedRecording.id}
                            controls
                            autoPlay
                            crossOrigin="use-credentials"
                            className="mx-auto max-h-[600px] w-full"
                            src={getStreamUrl(selectedRecording.id)}
                        >
                            Your browser does not support video playback.
                        </video>
                    </div>

                    <div className="p-5">
                        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-slate-500">
                            <span className="flex items-center gap-2">
                                <BookOpen size={16} />
                                {selectedRecording.subject}
                            </span>

                            <span className="flex items-center gap-2">
                                <Calendar size={16} />
                                {formatDate(selectedRecording.classDate)}
                            </span>

                            <span className="flex items-center gap-2">
                                <Clock size={16} />
                                Period {selectedRecording.periodNumber}
                            </span>
                        </div>

                        {selectedRecording.description && (
                            <p className="mt-4 text-sm leading-6 text-slate-600">
                                {selectedRecording.description}
                            </p>
                        )}
                    </div>
                </section>
            )}

            {/* Recordings Library */}
            <section>
                <div className="mb-5 flex items-center justify-between">
                    <div>
                        <h2 className="text-lg font-bold text-slate-800">
                            Available Lectures
                        </h2>
                        <p className="mt-1 text-sm text-slate-500">
                            Select a recording to start watching.
                        </p>
                    </div>
                </div>

                {recordings.length === 0 ? (
                    <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-5 py-16 text-center shadow-sm">
                        <div className="mx-auto mb-4 w-fit rounded-full bg-blue-50 p-4 text-blue-600">
                            <Video size={32} />
                        </div>

                        <h3 className="font-semibold text-slate-800">
                            No recordings available
                        </h3>

                        <p className="mx-auto mt-2 max-w-sm text-sm text-slate-500">
                            Your teachers haven't uploaded any class recordings yet.
                            Check back later for new lectures.
                        </p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
                        {recordings.map((recording) => {
                            const isSelected =
                                selectedRecording?.id === recording.id;

                            return (
                                <article
                                    key={recording.id}
                                    className={`group overflow-hidden rounded-xl border bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-md ${
                                        isSelected
                                            ? "border-blue-400 ring-1 ring-blue-200"
                                            : "border-slate-200"
                                    }`}
                                >
                                    {/* Card Cover */}
                                    <div className="relative flex h-36 items-center justify-center bg-gradient-to-br from-slate-800 to-blue-900">
                                        <div className="rounded-full bg-white/10 p-5 text-white">
                                            <Video size={34} />
                                        </div>

                                        <span className="absolute right-3 top-3 rounded-full bg-white/15 px-3 py-1 text-xs font-medium text-white backdrop-blur-sm">
                                            {recording.branch} · Year {recording.year}
                                        </span>
                                    </div>

                                    {/* Card Content */}
                                    <div className="p-5">
                                        <h3 className="line-clamp-1 font-bold text-slate-800">
                                            {recording.title}
                                        </h3>

                                        <p className="mt-2 line-clamp-2 min-h-10 text-sm leading-5 text-slate-500">
                                            {recording.description ||
                                                "No description provided."}
                                        </p>

                                        <div className="mt-4 space-y-3 border-t border-slate-100 pt-4 text-sm text-slate-500">
                                            <div className="flex items-center gap-2">
                                                <BookOpen
                                                    size={16}
                                                    className="shrink-0 text-blue-600"
                                                />
                                                <span>{recording.subject}</span>
                                            </div>

                                            <div className="flex items-center gap-2">
                                                <Calendar
                                                    size={16}
                                                    className="shrink-0 text-blue-600"
                                                />
                                                <span>
                                                    {formatDate(recording.classDate)}
                                                </span>
                                            </div>

                                            <div className="flex items-center gap-2">
                                                <Clock
                                                    size={16}
                                                    className="shrink-0 text-blue-600"
                                                />
                                                <span>
                                                    Period {recording.periodNumber}
                                                </span>
                                            </div>
                                        </div>

                                        <button
                                            onClick={() =>
                                                setSelectedRecording(recording)
                                            }
                                            className={`mt-5 flex w-full items-center justify-center gap-2 rounded-lg py-3 text-sm font-semibold transition ${
                                                isSelected
                                                    ? "bg-blue-50 text-blue-700"
                                                    : "bg-blue-600 text-white hover:bg-blue-700"
                                            }`}
                                        >
                                            <PlayCircle size={18} />
                                            {isSelected
                                                ? "Currently Playing"
                                                : "Watch Recording"}
                                        </button>
                                    </div>
                                </article>
                            );
                        })}
                    </div>
                )}
            </section>
        </div>
    );
};

export default StudentRecordings;
