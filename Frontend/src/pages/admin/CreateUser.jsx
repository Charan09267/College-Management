import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
    createUser,
    createStudentProfile,
    createTeacherProfile,
} from "../../features/users/userService";

const initialForm = {
    email: "",
    password: "",
    role: "STUDENT",
    firstName: "",
    middleName: "",
    lastName: "",
    profileImageUrl: "",
    branch: "",
    department: "",
    year: "",
    section: "",
    batch: "",
    rollNumber: "",
    teacherId: "",
    designation: "",
    assignedSubjects: "",
};

const emptyAssignedClass = {
    branch: "",
    year: "",
    section: "",
    batch: "",
};

const CreateUser = () => {
    const navigate = useNavigate();

    const [form, setForm] = useState(initialForm);
    const [assignedClasses, setAssignedClasses] = useState([
        { ...emptyAssignedClass },
    ]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    const handleChange = (e) => {
        const { name, value } = e.target;
        setForm((previous) => ({ ...previous, [name]: value }));
    };

    const handleAssignedClassChange = (index, field, value) => {
        setAssignedClasses((previous) =>
            previous.map((item, i) =>
                i === index ? { ...item, [field]: value } : item
            )
        );
    };

    const addAssignedClass = () => {
        setAssignedClasses((previous) => [
            ...previous,
            { ...emptyAssignedClass },
        ]);
    };

    const removeAssignedClass = (index) => {
        setAssignedClasses((previous) =>
            previous.filter((_, i) => i !== index)
        );
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError("");
        setSuccess("");

        let createdUserId = null;

        try {
            // Step 1: Create the account
            const userResponse = await createUser({
                email: form.email.trim(),
                password: form.password,
                role: form.role,
            });

            createdUserId = userResponse.id;

            if (!createdUserId) {
                throw new Error(
                    "Account was created, but the response did not contain a user ID."
                );
            }

            // Step 2: Create the relevant profile
            if (form.role === "STUDENT") {
                await createStudentProfile({
                    userId: createdUserId,
                    firstName: form.firstName.trim(),
                    middleName: form.middleName.trim() || null,
                    lastName: form.lastName.trim(),
                    rollNumber: form.rollNumber.trim(),
                    profileImageUrl: form.profileImageUrl.trim() || null,
                    branch: form.branch.trim(),
                    department: form.department.trim(),
                    year: Number(form.year),
                    section: form.section.trim(),
                    batch: form.batch.trim(),
                });
            }

            if (form.role === "TEACHER") {
                const validClasses = assignedClasses
                    .filter((item) => item.branch.trim())
                    .map((item) => ({
                        branch: item.branch.trim(),
                        year: item.year ? Number(item.year) : null,
                        section: item.section.trim() || null,
                        batch: item.batch.trim() || null,
                    }));

                await createTeacherProfile({
                    userId: createdUserId,
                    firstName: form.firstName.trim(),
                    middleName: form.middleName.trim() || null,
                    lastName: form.lastName.trim(),
                    teacherId: form.teacherId.trim(),
                    profileImageUrl: form.profileImageUrl.trim() || null,
                    department: form.department.trim(),
                    designation: form.designation.trim(),
                    assignedSubjects: form.assignedSubjects
                        .split(",")
                        .map((subject) => subject.trim())
                        .filter(Boolean),
                    assignedClasses: validClasses,
                });
            }

            setSuccess(
                `User account and profile created successfully. User ID: ${createdUserId}`
            );

            setForm(initialForm);
            setAssignedClasses([{ ...emptyAssignedClass }]);
        } catch (err) {
            const message =
                err.response?.data?.message ||
                err.message ||
                "Failed to create user.";

            setError(
                createdUserId
                    ? `Account ${createdUserId} was created, but profile creation failed: ${message}`
                    : message
            );
        } finally {
            setLoading(false);
        }
    };

    const inputClass =
        "w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm outline-none focus:border-blue-500";

    const renderInput = (label, name, required = false, type = "text") => (
        <div>
            <label className="mb-1.5 block text-sm font-medium text-gray-700">
                {label}{required && " *"}
            </label>
            <input
                type={type}
                name={name}
                value={form[name]}
                onChange={handleChange}
                required={required}
                className={inputClass}
            />
        </div>
    );

    return (
        <div className="mx-auto max-w-4xl space-y-6">
            <div>
                <h1 className="text-2xl font-bold text-gray-800">
                    Create User
                </h1>
                <p className="mt-1 text-gray-500">
                    Create an account and its corresponding profile.
                </p>
            </div>

            {error && (
                <div className="rounded-lg bg-red-50 p-4 text-sm text-red-700">
                    {error}
                </div>
            )}

            {success && (
                <div className="rounded-lg bg-green-50 p-4 text-sm text-green-700">
                    {success}
                    <button
                        type="button"
                        onClick={() => navigate("/admin/users")}
                        className="ml-2 font-semibold underline"
                    >
                        View users
                    </button>
                </div>
            )}

            <form
                onSubmit={handleSubmit}
                className="space-y-6 rounded-xl border border-gray-200 bg-white p-6 shadow-sm"
            >
                <section className="space-y-4">
                    <h2 className="font-semibold text-gray-800">
                        Account Details
                    </h2>

                    <div className="grid gap-4 sm:grid-cols-2">
                        {renderInput("Email", "email", true, "email")}
                        {renderInput("Password", "password", true, "password")}

                        <div>
                            <label className="mb-1.5 block text-sm font-medium text-gray-700">
                                Role *
                            </label>
                            <select
                                name="role"
                                value={form.role}
                                onChange={handleChange}
                                className={inputClass}
                            >
                                <option value="STUDENT">Student</option>
                                <option value="TEACHER">Teacher</option>
                                <option value="ADMIN">Admin</option>
                            </select>
                        </div>
                    </div>
                </section>

                {form.role !== "ADMIN" && (
                    <>
                        <div className="border-t border-gray-200" />

                        <section className="space-y-4">
                            <h2 className="font-semibold text-gray-800">
                                {form.role === "STUDENT"
                                    ? "Student Profile"
                                    : "Teacher Profile"}
                            </h2>

                            <div className="grid gap-4 sm:grid-cols-2">
                                {renderInput("First Name", "firstName", true)}
                                {renderInput("Middle Name", "middleName")}
                                {renderInput("Last Name", "lastName", true)}
                                {renderInput("Profile Image URL", "profileImageUrl")}
                                {renderInput("Department", "department", true)}

                                {form.role === "STUDENT" ? (
                                    <>
                                        {renderInput("Roll Number", "rollNumber", true)}
                                        {renderInput("Branch", "branch", true)}
                                        {renderInput("Year", "year", true, "number")}
                                        {renderInput("Section", "section", true)}
                                        {renderInput("Batch", "batch", true)}
                                    </>
                                ) : (
                                    <>
                                        {renderInput("Teacher ID", "teacherId", true)}
                                        {renderInput("Designation", "designation", true)}
                                        <div className="sm:col-span-2">
                                            <label className="mb-1.5 block text-sm font-medium text-gray-700">
                                                Assigned Subjects *
                                            </label>
                                            <input
                                                name="assignedSubjects"
                                                value={form.assignedSubjects}
                                                onChange={handleChange}
                                                required
                                                placeholder="Java, DBMS, Operating Systems"
                                                className={inputClass}
                                            />
                                            <p className="mt-1 text-xs text-gray-500">
                                                Separate subjects with commas.
                                            </p>
                                        </div>
                                    </>
                                )}
                            </div>
                        </section>

                        {form.role === "TEACHER" && (
                            <>
                                <div className="border-t border-gray-200" />

                                <section className="space-y-4">
                                    <div className="flex items-center justify-between">
                                        <h2 className="font-semibold text-gray-800">
                                            Assigned Classes
                                        </h2>
                                        <button
                                            type="button"
                                            onClick={addAssignedClass}
                                            className="text-sm font-medium text-blue-600 hover:text-blue-800"
                                        >
                                            + Add Class
                                        </button>
                                    </div>

                                    {assignedClasses.map((item, index) => (
                                        <div
                                            key={index}
                                            className="grid gap-3 rounded-lg border border-gray-200 p-4 sm:grid-cols-2"
                                        >
                                            <div className="flex items-center justify-between sm:col-span-2">
                                                <p className="text-sm font-medium text-gray-700">
                                                    Class {index + 1}
                                                </p>
                                                {assignedClasses.length > 1 && (
                                                    <button
                                                        type="button"
                                                        onClick={() => removeAssignedClass(index)}
                                                        className="text-sm text-red-600"
                                                    >
                                                        Remove
                                                    </button>
                                                )}
                                            </div>

                                            {[
                                                ["branch", "Branch"],
                                                ["year", "Year"],
                                                ["section", "Section"],
                                                ["batch", "Batch"],
                                            ].map(([field, label]) => (
                                                <div key={field}>
                                                    <label className="mb-1 block text-sm text-gray-600">
                                                        {label}
                                                    </label>
                                                    <input
                                                        type={field === "year" ? "number" : "text"}
                                                        value={item[field]}
                                                        onChange={(e) =>
                                                            handleAssignedClassChange(
                                                                index,
                                                                field,
                                                                e.target.value
                                                            )
                                                        }
                                                        className={inputClass}
                                                    />
                                                </div>
                                            ))}
                                        </div>
                                    ))}
                                </section>
                            </>
                        )}
                    </>
                )}

                <div className="flex justify-end border-t border-gray-200 pt-5">
                    <button
                        type="submit"
                        disabled={loading}
                        className="rounded-lg bg-blue-600 px-6 py-2.5 text-sm font-medium text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
                    >
                        {loading ? "Creating..." : "Create User"}
                    </button>
                </div>
            </form>
        </div>
    );
};

export default CreateUser;