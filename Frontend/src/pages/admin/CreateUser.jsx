
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
    createUser,
    createStudentProfile,
    createTeacherProfile,
} from "../../features/users/userService";

// Available branches
const BRANCHES = [
    "CSE",
    "AIML",
    "MECH",
    "CIVIL",
    "CSE_CS",
    "CSE_DS",
];

// Available teacher designations
const DESIGNATIONS = [
    "Assistant Professor",
    "Associate Professor",
    "Professor",
    "Head of Department (HOD)",
    "Lecturer",
    "Lab Instructor",
];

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
    batchStartYear: "",
    batchEndYear: "",
    rollNumber: "",
    teacherId: "",
    designation: "",
    assignedSubjects: "",
};

const emptyAssignedClass = {
    branch: "",
    year: "",
    section: "",
    batchStartYear: "",
    batchEndYear: "",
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

    // Handle form changes
    const handleChange = (e) => {
        const { name, value } = e.target;

        setForm((previous) => ({
            ...previous,
            [name]: value,
        }));
    };

    // Handle assigned class changes
    const handleAssignedClassChange = (index, field, value) => {
        setAssignedClasses((previous) =>
            previous.map((item, i) =>
                i === index
                    ? { ...item, [field]: value }
                    : item
            )
        );
    };

    // Add assigned class
    const addAssignedClass = () => {
        setAssignedClasses((previous) => [
            ...previous,
            { ...emptyAssignedClass },
        ]);
    };

    // Remove assigned class
    const removeAssignedClass = (index) => {
        setAssignedClasses((previous) =>
            previous.filter((_, i) => i !== index)
        );
    };

    // Format batch as a string
    const formatBatch = (startYear, endYear) => {
        return `${startYear}-${endYear}`;
    };

    // Validate batch years
    const isValidBatch = (startYear, endYear) => {
        const start = Number(startYear);
        const end = Number(endYear);

        return (
            startYear &&
            endYear &&
            start >= 2000 &&
            end <= 2100 &&
            end > start
        );
    };

    // Submit form
    const handleSubmit = async (e) => {
        e.preventDefault();

        setError("");
        setSuccess("");

        // Student batch validation
        if (form.role === "STUDENT") {
            if (
                !isValidBatch(
                    form.batchStartYear,
                    form.batchEndYear
                )
            ) {
                setError(
                    "Please select a valid batch. End year must be greater than start year."
                );
                return;
            }
        }

        // Teacher assigned class batch validation
        if (form.role === "TEACHER") {
            for (let i = 0; i < assignedClasses.length; i++) {
                const item = assignedClasses[i];

                const hasStartYear = Boolean(item.batchStartYear);
                const hasEndYear = Boolean(item.batchEndYear);

                if (hasStartYear !== hasEndYear) {
                    setError(
                        `Please provide both batch start and end years for Class ${i + 1}.`
                    );
                    return;
                }

                if (
                    hasStartYear &&
                    !isValidBatch(
                        item.batchStartYear,
                        item.batchEndYear
                    )
                ) {
                    setError(
                        `Invalid batch years for Class ${i + 1}. End year must be greater than start year.`
                    );
                    return;
                }
            }
        }

        setLoading(true);

        let createdUserId = null;

        try {
            // Step 1: Create account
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

            // Step 2: Create student profile
            if (form.role === "STUDENT") {
                await createStudentProfile({
                    userId: createdUserId,
                    firstName: form.firstName.trim(),
                    middleName: form.middleName.trim() || null,
                    lastName: form.lastName.trim(),
                    rollNumber: form.rollNumber.trim(),
                    profileImageUrl:
                        form.profileImageUrl.trim() || null,
                    branch: form.branch,
                    year: Number(form.year),
                    section: form.section.trim(),

                    // Example: "2023-2027"
                    batch: formatBatch(
                        form.batchStartYear,
                        form.batchEndYear
                    ),
                });
            }

            // Step 3: Create teacher profile
            if (form.role === "TEACHER") {
                const validClasses = assignedClasses
                    .filter((item) => item.branch.trim())
                    .map((item) => ({
                        branch: item.branch,
                        year: item.year
                            ? Number(item.year)
                            : null,
                        section: item.section.trim() || null,

                        // Example: "2023-2027"
                        batch:
                            item.batchStartYear &&
                            item.batchEndYear
                                ? formatBatch(
                                      item.batchStartYear,
                                      item.batchEndYear
                                  )
                                : null,
                    }));

                await createTeacherProfile({
                    userId: createdUserId,
                    firstName: form.firstName.trim(),
                    middleName: form.middleName.trim() || null,
                    lastName: form.lastName.trim(),
                    teacherId: form.teacherId.trim(),
                    profileImageUrl:
                        form.profileImageUrl.trim() || null,
                    department: form.department.trim(),
                    designation: form.designation,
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

            setAssignedClasses([
                { ...emptyAssignedClass },
            ]);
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

    // Common input styling
    const inputClass =
        "w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm outline-none focus:border-blue-500";

    // Reusable input component
    const renderInput = (
        label,
        name,
        required = false,
        type = "text"
    ) => (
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

    // Reusable dropdown component
    const renderSelect = (
        label,
        name,
        options,
        required = false
    ) => (
        <div>
            <label className="mb-1.5 block text-sm font-medium text-gray-700">
                {label}{required && " *"}
            </label>

            <select
                name={name}
                value={form[name]}
                onChange={handleChange}
                required={required}
                className={inputClass}
            >
                <option value="">
                    Select {label}
                </option>

                {options.map((option) => (
                    <option key={option} value={option}>
                        {option}
                    </option>
                ))}
            </select>
        </div>
    );

    // Reusable batch year selector
    const renderBatchFields = (
        values,
        onChange,
        required = false
    ) => (
        <div className="sm:col-span-2">
            <label className="mb-1.5 block text-sm font-medium text-gray-700">
                Batch {required && "*"}
            </label>

            <div className="grid grid-cols-2 gap-3">
                <div>
                    <label className="mb-1 block text-xs text-gray-500">
                        Start Year
                    </label>

                    <input
                        type="number"
                        min="2000"
                        max="2100"
                        placeholder="2023"
                        value={values.batchStartYear}
                        onChange={(e) =>
                            onChange(
                                "batchStartYear",
                                e.target.value
                            )
                        }
                        required={required}
                        className={inputClass}
                    />
                </div>

                <div>
                    <label className="mb-1 block text-xs text-gray-500">
                        End Year
                    </label>

                    <input
                        type="number"
                        min="2000"
                        max="2100"
                        placeholder="2027"
                        value={values.batchEndYear}
                        onChange={(e) =>
                            onChange(
                                "batchEndYear",
                                e.target.value
                            )
                        }
                        required={required}
                        className={inputClass}
                    />
                </div>
            </div>

            {values.batchStartYear && values.batchEndYear && (
                <p className="mt-2 text-xs text-gray-500">
                    Batch value:{" "}
                    <span className="font-medium text-gray-700">
                        {formatBatch(
                            values.batchStartYear,
                            values.batchEndYear
                        )}
                    </span>
                </p>
            )}
        </div>
    );

    return (
        <div className="mx-auto max-w-4xl space-y-6">

            {/* Page Header */}
            <div>
                <h1 className="text-2xl font-bold text-gray-800">
                    Create User
                </h1>

                <p className="mt-1 text-gray-500">
                    Create an account and its corresponding profile.
                </p>
            </div>

            {/* Error Message */}
            {error && (
                <div className="rounded-lg bg-red-50 p-4 text-sm text-red-700">
                    {error}
                </div>
            )}

            {/* Success Message */}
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

                {/* Account Details */}
                <section className="space-y-4">
                    <h2 className="font-semibold text-gray-800">
                        Account Details
                    </h2>

                    <div className="grid gap-4 sm:grid-cols-2">
                        {renderInput(
                            "Email",
                            "email",
                            true,
                            "email"
                        )}

                        {renderInput(
                            "Password",
                            "password",
                            true,
                            "password"
                        )}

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
                                <option value="STUDENT">
                                    Student
                                </option>

                                <option value="TEACHER">
                                    Teacher
                                </option>

                                <option value="ADMIN">
                                    Admin
                                </option>
                            </select>
                        </div>
                    </div>
                </section>

                {/* Student / Teacher Profile */}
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
                                {renderInput(
                                    "First Name",
                                    "firstName",
                                    true
                                )}

                                {renderInput(
                                    "Middle Name",
                                    "middleName"
                                )}

                                {renderInput(
                                    "Last Name",
                                    "lastName",
                                    true
                                )}

                                {renderInput(
                                    "Profile Image URL",
                                    "profileImageUrl"
                                )}

                                {form.role === "TEACHER" &&
    renderInput("Department", "department", true)}

                                {/* Student Fields */}
                                {form.role === "STUDENT" ? (
                                    <>
                                        {renderInput(
                                            "Roll Number",
                                            "rollNumber",
                                            true
                                        )}

                                        {renderSelect(
                                            "Branch",
                                            "branch",
                                            BRANCHES,
                                            true
                                        )}

                                        {renderInput(
                                            "Year",
                                            "year",
                                            true,
                                            "number"
                                        )}

                                        {renderInput(
                                            "Section",
                                            "section",
                                            true
                                        )}

                                        {renderBatchFields(
                                            form,
                                            (field, value) =>
                                                setForm((previous) => ({
                                                    ...previous,
                                                    [field]: value,
                                                })),
                                            true
                                        )}
                                    </>
                                ) : (
                                    /* Teacher Fields */
                                    <>
                                        {renderInput(
                                            "Teacher ID",
                                            "teacherId",
                                            true
                                        )}

                                        {renderSelect(
                                            "Designation",
                                            "designation",
                                            DESIGNATIONS,
                                            true
                                        )}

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

                        {/* Teacher Assigned Classes */}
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
                                                        onClick={() =>
                                                            removeAssignedClass(index)
                                                        }
                                                        className="text-sm text-red-600"
                                                    >
                                                        Remove
                                                    </button>
                                                )}
                                            </div>

                                            {/* Branch */}
                                            <div>
                                                <label className="mb-1 block text-sm text-gray-600">
                                                    Branch
                                                </label>

                                                <select
                                                    value={item.branch}
                                                    onChange={(e) =>
                                                        handleAssignedClassChange(
                                                            index,
                                                            "branch",
                                                            e.target.value
                                                        )
                                                    }
                                                    className={inputClass}
                                                >
                                                    <option value="">
                                                        Select Branch
                                                    </option>

                                                    {BRANCHES.map((branch) => (
                                                        <option
                                                            key={branch}
                                                            value={branch}
                                                        >
                                                            {branch}
                                                        </option>
                                                    ))}
                                                </select>
                                            </div>

                                            {/* Year */}
                                            <div>
                                                <label className="mb-1 block text-sm text-gray-600">
                                                    Year
                                                </label>

                                                <input
                                                    type="number"
                                                    value={item.year}
                                                    onChange={(e) =>
                                                        handleAssignedClassChange(
                                                            index,
                                                            "year",
                                                            e.target.value
                                                        )
                                                    }
                                                    className={inputClass}
                                                />
                                            </div>

                                            {/* Section */}
                                            <div>
                                                <label className="mb-1 block text-sm text-gray-600">
                                                    Section
                                                </label>

                                                <input
                                                    type="text"
                                                    value={item.section}
                                                    onChange={(e) =>
                                                        handleAssignedClassChange(
                                                            index,
                                                            "section",
                                                            e.target.value
                                                        )
                                                    }
                                                    className={inputClass}
                                                />
                                            </div>

                                            {/* Batch */}
                                            {renderBatchFields(
                                                item,
                                                (field, value) =>
                                                    handleAssignedClassChange(
                                                        index,
                                                        field,
                                                        value
                                                    )
                                            )}
                                        </div>
                                    ))}
                                </section>
                            </>
                        )}
                    </>
                )}

                {/* Submit Button */}
                <div className="flex justify-end border-t border-gray-200 pt-5">
                    <button
                        type="submit"
                        disabled={loading}
                        className="rounded-lg bg-blue-600 px-6 py-2.5 text-sm font-medium text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
                    >
                        {loading
                            ? "Creating..."
                            : "Create User"}
                    </button>
                </div>
            </form>
        </div>
    );
};

export default CreateUser;
