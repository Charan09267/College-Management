
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Users, RefreshCw } from "lucide-react";
import { getAllUsers } from "../../features/users/userService";

const AdminUsers = () => {
    const navigate = useNavigate();

    const [users, setUsers] = useState([]);
    const [filter, setFilter] = useState("ALL");
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const fetchUsers = async () => {
        try {
            setLoading(true);
            setError("");

            const data = await getAllUsers();
            setUsers(data);
        } catch (err) {
            setError(
                err.response?.data?.message || "Failed to load users."
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchUsers();
    }, []);

    const filteredUsers = users.filter(
        (user) => filter === "ALL" || user.role === filter
    );

    return (
        <div className="space-y-6">

            {/* Header */}
            <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                    <h1 className="text-2xl font-bold text-gray-800">
                        User Management
                    </h1>
                    <p className="mt-1 text-gray-500">
                        View and manage registered users.
                    </p>
                </div>

                <button
                    onClick={fetchUsers}
                    disabled={loading}
                    className="flex items-center gap-2 rounded-lg border px-4 py-2 text-sm hover:bg-gray-50 disabled:opacity-50"
                >
                    <RefreshCw size={16} />
                    Refresh
                </button>
            </div>

            {/* User Statistics */}
            <div className="grid gap-4 sm:grid-cols-3">
                {["STUDENT", "TEACHER", "ADMIN"].map((role) => (
                    <div
                        key={role}
                        className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm"
                    >
                        <div className="flex items-center justify-between">
                            <p className="text-sm text-gray-500">
                                {role}s
                            </p>

                            <Users
                                className="text-blue-600"
                                size={20}
                            />
                        </div>

                        <p className="mt-2 text-2xl font-bold text-gray-800">
                            {users.filter(
                                (user) => user.role === role
                            ).length}
                        </p>
                    </div>
                ))}
            </div>

            {/* Registered Users */}
            <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">

                <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                    <h2 className="font-semibold text-gray-800">
                        Registered Users ({filteredUsers.length})
                    </h2>

                    <select
                        value={filter}
                        onChange={(e) => setFilter(e.target.value)}
                        className="rounded-lg border border-gray-300 px-3 py-2 text-sm outline-none focus:border-blue-500"
                    >
                        <option value="ALL">All Users</option>
                        <option value="STUDENT">Students</option>
                        <option value="TEACHER">Teachers</option>
                        <option value="ADMIN">Admins</option>
                    </select>
                </div>

                {loading ? (
                    <p className="py-8 text-center text-gray-500">
                        Loading users...
                    </p>
                ) : error ? (
                    <div className="py-8 text-center">
                        <p className="text-red-600">{error}</p>

                        <button
                            onClick={fetchUsers}
                            className="mt-3 text-sm font-medium text-blue-600"
                        >
                            Try again
                        </button>
                    </div>
                ) : filteredUsers.length === 0 ? (
                    <p className="py-8 text-center text-gray-500">
                        No users found.
                    </p>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="w-full text-left text-sm">

                            <thead>
                                <tr className="border-b bg-gray-50 text-gray-600">
                                    <th className="px-4 py-3">
                                        User ID
                                    </th>

                                    <th className="px-4 py-3">
                                        Email
                                    </th>

                                    <th className="px-4 py-3">
                                        Role
                                    </th>

                                    <th className="px-4 py-3">
                                        Created At
                                    </th>

                                    <th className="px-4 py-3">
                                        Action
                                    </th>
                                </tr>
                            </thead>

                            <tbody>
                                {filteredUsers.map((user) => (
                                    <tr
                                        key={user.id}
                                        className="border-b last:border-0 hover:bg-gray-50"
                                    >
                                        <td className="px-4 py-4">
                                            {user.id}
                                        </td>

                                        <td className="px-4 py-4 font-medium text-gray-800">
                                            {user.email}
                                        </td>

                                        <td className="px-4 py-4">
                                            <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-medium text-blue-700">
                                                {user.role}
                                            </span>
                                        </td>

                                        <td className="px-4 py-4 text-gray-500">
                                            {user.createdAt
                                                ? new Date(
                                                    user.createdAt
                                                ).toLocaleString()
                                                : "—"}
                                        </td>

                                        <td className="px-4 py-4">
                                            {(user.role === "STUDENT" ||
                                                user.role === "TEACHER") && (
                                                <button
                                                    onClick={() =>
                                                        navigate(
                                                            `/admin/users/${user.role.toLowerCase()}/${user.id}`
                                                        )
                                                    }
                                                    className="font-medium text-blue-600 hover:text-blue-800"
                                                >
                                                    View Details
                                                </button>
                                            )}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>

                        </table>
                    </div>
                )}
            </div>
        </div>
    );
};

export default AdminUsers;
