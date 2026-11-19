
import { useEffect, useState } from "react";
import { UserCircle, Mail, GraduationCap, Hash, Building2 } from "lucide-react";
import { getStudentProfile } from "../../features/profile/profileService";

const StudentProfile = () => {
    const [profile, setProfile] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchProfile = async () => {
            try {
                const data = await getStudentProfile();
                setProfile(data);
            } catch (err) {
                setError(
                    err.response?.data?.message ||
                    "Failed to load student profile."
                );
            } finally {
                setLoading(false);
            }
        };

        fetchProfile();
    }, []);

    if (loading) {
        return <p className="p-6 text-gray-500">Loading profile...</p>;
    }

    if (error) {
        return <p className="p-6 text-red-600">{error}</p>;
    }

    const fields = [
        { label: "Full Name", value: profile.name, icon: UserCircle },
        { label: "Email", value: profile.email, icon: Mail },
        { label: "Roll Number", value: profile.rollNumber, icon: Hash },
        { label: "Academic Year", value: profile.year, icon: GraduationCap },
        { label: "Branch", value: profile.branch, icon: Building2 },
    ];

    return (
        <div className="max-w-4xl space-y-6">
            <div>
                <h1 className="text-2xl font-bold text-slate-800">
                    My Profile
                </h1>
                <p className="text-gray-500 mt-1">
                    View your registered student information.
                </p>
            </div>

            <div className="bg-white rounded-xl shadow-sm border p-6">
                <div className="flex items-center gap-4 mb-8">
                    <div className="bg-blue-100 p-4 rounded-full">
                        <UserCircle size={40} className="text-blue-600" />
                    </div>

                    <div>
                        <h2 className="text-xl font-semibold text-slate-800">
                            {profile.name}
                        </h2>
                        <p className="text-sm text-gray-500">
                            Student Profile
                        </p>
                    </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {fields.map(({ label, value, icon: Icon }) => (
                        <div key={label}>
                            <p className="text-sm text-gray-500 mb-2">
                                {label}
                            </p>

                            <div className="flex items-center gap-3">
                                <Icon size={19} className="text-blue-600" />
                                <span className="font-medium text-slate-800">
                                    {value || "Not available"}
                                </span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default StudentProfile;
