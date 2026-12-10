import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
    ArrowLeft,
    UserCircle,
    Mail,
    Hash,
    Building2,
    BriefcaseBusiness,
    BookOpen,
    GraduationCap,
} from "lucide-react";
import { getTeacherUserById } from "../../features/users/userService";

const TeacherDetails = () => {
    const { id } = useParams();
    const navigate = useNavigate();

    const [teacher, setTeacher] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchTeacher = async () => {
            try {
                const data = await getTeacherUserById(id);
                setTeacher(data);
            } catch (err) {
                setError(
                    err.response?.data?.message ||
                    "Failed to load teacher details."
                );
            } finally {
                setLoading(false);
            }
        };

        fetchTeacher();
    }, [id]);

    if (loading) {
        return <p className="p-6 text-gray-500">Loading teacher details...</p>;
    }

    if (error) {
        return <p className="p-6 text-red-600">{error}</p>;
    }

    const details = [
        { label: "User ID", value: teacher.userId, icon: Hash },
        { label: "Full Name", value: teacher.name, icon: UserCircle },
        { label: "Email", value: teacher.email, icon: Mail },
        { label: "Teacher ID", value: teacher.teacherId, icon: Hash },
        { label: "Department", value: teacher.department, icon: Building2 },
        {
            label: "Designation",
            value: teacher.designation,
            icon: BriefcaseBusiness,
        },
    ];

    return (
        <div className="space-y-6">
            <button
                onClick={() => navigate("/admin/users")}
                className="flex items-center gap-2 text-sm font-medium text-gray-600 hover:text-blue-600"
            >
                <ArrowLeft size={18} />
                Back to Users
            </button>

            <div>
                <h1 className="text-2xl font-bold text-gray-800">
                    Teacher Details
                </h1>
                <p className="mt-1 text-gray-500">
                    View the registered teacher's information.
                </p>
            </div>

            <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
                <div className="mb-6 flex items-center gap-4">
                    <div className="rounded-full bg-blue-100 p-4">
                        <UserCircle size={40} className="text-blue-600" />
                    </div>
                    <div>
                        <h2 className="text-xl font-semibold text-gray-800">
                            {teacher.name}
                        </h2>
                        <p className="text-sm text-gray-500">
                            {teacher.designation}
                        </p>
                    </div>
                </div>

                <div className="grid gap-6 sm:grid-cols-2">
                    {details.map(({ label, value, icon: Icon }) => (
                        <div key={label} className="flex items-start gap-3">
                            <Icon size={20} className="mt-1 text-gray-500" />
                            <div>
                                <p className="text-sm text-gray-500">{label}</p>
                                <p className="font-medium text-gray-800">
                                    {value ?? "Not available"}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="mt-6 border-t border-gray-200 pt-5">
                    <div className="mb-3 flex items-center gap-2">
                        <BookOpen size={20} className="text-gray-500" />
                        <h3 className="font-semibold text-gray-800">
                            Assigned Subjects
                        </h3>
                    </div>

                    {teacher.assignedSubjects?.length > 0 ? (
                        <div className="flex flex-wrap gap-2">
                            {teacher.assignedSubjects.map((subject, index) => (
                                <span
                                    key={`${subject}-${index}`}
                                    className="rounded-full bg-blue-50 px-3 py-1.5 text-sm text-blue-700"
                                >
                                    {subject}
                                </span>
                            ))}
                        </div>
                    ) : (
                        <p className="text-sm text-gray-500">
                            No assigned subjects.
                        </p>
                    )}
                </div>

                <div className="mt-6 border-t border-gray-200 pt-5">
                    <div className="mb-3 flex items-center gap-2">
                        <GraduationCap size={20} className="text-gray-500" />
                        <h3 className="font-semibold text-gray-800">
                            Assigned Classes
                        </h3>
                    </div>

                    {teacher.assignedClasses?.length > 0 ? (
                        <div className="grid gap-3 sm:grid-cols-2">
                            {teacher.assignedClasses.map((item, index) => (
                                <div
                                    key={index}
                                    className="rounded-lg border border-gray-200 p-4"
                                >
                                    <p className="font-medium text-gray-800">
                                        {item.branch} - Year {item.year}
                                    </p>
                                    <p className="mt-1 text-sm text-gray-500">
                                        Section: {item.section || "—"}
                                    </p>
                                    <p className="text-sm text-gray-500">
                                        Batch: {item.batch || "—"}
                                    </p>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <p className="text-sm text-gray-500">
                            No assigned classes.
                        </p>
                    )}
                </div>
            </div>
        </div>
    );
};

export default TeacherDetails;