import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
    ArrowLeft,
    UserCircle,
    Mail,
    Hash,
    GraduationCap,
    Building2,
} from "lucide-react";
import { getStudentUserById } from "../../features/users/userService";

const StudentDetails = () => {
    const { id } = useParams();
    const navigate = useNavigate();

    const [student, setStudent] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchStudent = async () => {
            try {
                const data = await getStudentUserById(id);
                setStudent(data);
            } catch (err) {
                setError(
                    err.response?.data?.message ||
                    "Failed to load student details."
                );
            } finally {
                setLoading(false);
            }
        };

        fetchStudent();
    }, [id]);

    if (loading) {
        return <p className="p-6 text-gray-500">Loading student details...</p>;
    }

    if (error) {
        return <p className="p-6 text-red-600">{error}</p>;
    }

    const details = [
        { label: "Student ID", value: student.id, icon: Hash },
        { label: "Full Name", value: student.name, icon: UserCircle },
        { label: "Email", value: student.email, icon: Mail },
        { label: "Roll Number", value: student.rollNumber, icon: Hash },
        { label: "Year", value: student.year, icon: GraduationCap },
        { label: "Branch", value: student.branch, icon: Building2 },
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
                    Student Details
                </h1>
                <p className="mt-1 text-gray-500">
                    View the registered student's information.
                </p>
            </div>

            <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
                <div className="mb-6 flex items-center gap-4">
                    <div className="rounded-full bg-blue-100 p-4">
                        <UserCircle size={40} className="text-blue-600" />
                    </div>
                    <div>
                        <h2 className="text-xl font-semibold text-gray-800">
                            {student.name}
                        </h2>
                        <p className="text-sm text-gray-500">
                            Student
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
            </div>
        </div>
    );
};

export default StudentDetails;