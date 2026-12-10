import { useEffect, useState } from "react";
import {
    UserCircle,
    Mail,
    BriefcaseBusiness,
    Building2,
    BookOpen,
    ShieldCheck,
} from "lucide-react";
import { getTeacherProfile } from "../../features/profile/profileService";

const TeacherProfile = () => {
    const [profile, setProfile] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchProfile = async () => {
            try {
                const data = await getTeacherProfile();
                setProfile(data);
            } catch (err) {
                setError(
                    err.response?.data?.message || "Failed to load profile."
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

    const details = [
        { label: "Full Name", value: profile.name, icon: UserCircle },
        { label: "Email", value: profile.email, icon: Mail },
        { label: "Role", value: profile.role, icon: ShieldCheck },
        { label: "Department", value: profile.department, icon: Building2 },
        { label: "Designation", value: profile.designation, icon: BriefcaseBusiness },
    ];

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-2xl font-bold text-gray-800">My Profile</h1>
                <p className="mt-1 text-gray-500">
                    View your personal and professional details.
                </p>
            </div>

            <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
                <div className="mb-6 flex items-center gap-4">
                    <div className="rounded-full bg-blue-100 p-4">
                        <UserCircle size={40} className="text-blue-600" />
                    </div>

                    <div>
                        <h2 className="text-xl font-semibold text-gray-800">
                            {profile.name}
                        </h2>
                        <p className="text-sm text-gray-500">
                            {profile.designation}
                        </p>
                    </div>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                    {details.map(({ label, value, icon: Icon }) => (
                        <div key={label} className="flex items-start gap-3">
                            <Icon size={20} className="mt-1 text-gray-500" />
                            <div>
                                <p className="text-sm text-gray-500">{label}</p>
                                <p className="font-medium text-gray-800">
                                    {value || "Not available"}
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

                    {profile.assignedSubjects?.length > 0 ? (
                        <div className="flex flex-wrap gap-2">
                            {profile.assignedSubjects.map((subject, index) => (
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
            </div>
        </div>
    );
};

export default TeacherProfile;