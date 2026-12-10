
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import {
    GraduationCap,
    Mail,
    LockKeyhole,
    ArrowRight,
    BookOpen,
    Eye,
    EyeOff,
    ShieldCheck,
} from "lucide-react";

import { loginUser } from "../../features/auth/authSlice";

const Login = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const { loading, error } = useSelector((state) => state.auth);

    const [showPassword, setShowPassword] = useState(false);

    const [formData, setFormData] = useState({
        email: "",
        password: "",
        role: "STUDENT",
    });

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const user = await dispatch(loginUser(formData)).unwrap();
            navigate(`/${user.role.toLowerCase()}/dashboard`);
        } catch (error) {
            // Error is handled by Redux.
        }
    };

    return (
        <div className="flex min-h-screen bg-slate-50">

            {/* Left Branding Section */}
            <section className="relative hidden w-1/2 flex-col justify-between overflow-hidden bg-gradient-to-br from-slate-950 via-blue-950 to-indigo-950 p-12 text-white lg:flex">

                <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full border border-white/10" />
                <div className="absolute -bottom-40 -left-20 h-[500px] w-[500px] rounded-full border border-white/10" />
                <div className="absolute right-20 top-1/3 h-64 w-64 rounded-full bg-blue-500/10 blur-3xl" />

                {/* Logo */}
                <div className="relative z-10 flex items-center gap-3">
                    <div className="rounded-xl bg-white/10 p-3">
                        <GraduationCap size={30} />
                    </div>

                    <div>
                        <h1 className="text-xl font-bold tracking-wide">
                            LectureHub
                        </h1>
                        <p className="text-xs text-blue-200">
                            Learning Management System
                        </p>
                    </div>
                </div>

                {/* Main Content */}
                <div className="relative z-10 max-w-lg">
                    <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-blue-300/20 bg-white/5 px-4 py-2 text-sm text-blue-200">
                        <BookOpen size={16} />
                        Your Learning, Connected
                    </div>

                    <h2 className="text-4xl font-bold leading-tight xl:text-5xl">
                        One Platform.
                        <br />
                        Better Learning.
                    </h2>

                    <p className="mt-6 max-w-md text-base leading-8 text-slate-300">
                        Access classroom recordings, stay informed with
                        important announcements, and stay connected with
                        your academic community.
                    </p>

                    <div className="mt-10 space-y-5">
                        <div className="flex items-center gap-4">
                            <div className="rounded-lg bg-white/10 p-3">
                                <BookOpen size={21} />
                            </div>
                            <div>
                                <p className="font-semibold">
                                    Learning Resources
                                </p>
                                <p className="text-sm text-slate-400">
                                    Access your class recordings anytime.
                                </p>
                            </div>
                        </div>

                        <div className="flex items-center gap-4">
                            <div className="rounded-lg bg-white/10 p-3">
                                <ShieldCheck size={21} />
                            </div>
                            <div>
                                <p className="font-semibold">
                                    Stay Updated
                                </p>
                                <p className="text-sm text-slate-400">
                                    Never miss important college announcements.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                <p className="relative z-10 text-xs text-slate-400">
                    © {new Date().getFullYear()} LectureHub. All rights reserved.
                </p>
            </section>

            {/* Right Login Section */}
            <section className="flex min-h-screen w-full items-center justify-center px-5 py-10 lg:w-1/2 sm:px-10">

                <div className="w-full max-w-md">

                    {/* Mobile Logo */}
                    <div className="mb-10 flex items-center justify-center gap-3 lg:hidden">
                        <div className="rounded-xl bg-blue-600 p-3 text-white">
                            <GraduationCap size={27} />
                        </div>

                        <div>
                            <h1 className="text-xl font-bold text-slate-800">
                                LectureHub
                            </h1>
                            <p className="text-xs text-slate-500">
                                Learning Management System
                            </p>
                        </div>
                    </div>

                    <div className="mb-8">
                        <p className="mb-3 text-sm font-semibold uppercase tracking-wider text-blue-600">
                            Welcome Back
                        </p>

                        <h2 className="text-3xl font-bold text-slate-900">
                            Sign in to your account
                        </h2>

                        <p className="mt-3 text-sm leading-6 text-slate-500">
                            Enter your credentials to access your dashboard.
                        </p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-5">

                        {/* Email */}
                        <div>
                            <label
                                htmlFor="email"
                                className="mb-2 block text-sm font-semibold text-slate-700"
                            >
                                Email Address
                            </label>

                            <div className="relative">
                                <Mail
                                    size={19}
                                    className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                                />

                                <input
                                    id="email"
                                    type="email"
                                    name="email"
                                    placeholder="Enter your email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    required
                                    autoComplete="username"
                                    className="w-full rounded-xl border border-slate-200 bg-white py-3.5 pl-12 pr-4 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10"
                                />
                            </div>
                        </div>

                        {/* Password */}
                        <div>
                            <div className="mb-2 flex items-center justify-between">
                                <label
                                    htmlFor="password"
                                    className="text-sm font-semibold text-slate-700"
                                >
                                    Password
                                </label>
                            </div>

                            <div className="relative">
                                <LockKeyhole
                                    size={19}
                                    className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                                />

                                <input
                                    id="password"
                                    type={showPassword ? "text" : "password"}
                                    name="password"
                                    placeholder="Enter your password"
                                    value={formData.password}
                                    onChange={handleChange}
                                    required
                                    autoComplete="current-password"
                                    className="w-full rounded-xl border border-slate-200 bg-white py-3.5 pl-12 pr-12 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10"
                                />

                                <button
                                    type="button"
                                    onClick={() =>
                                        setShowPassword(!showPassword)
                                    }
                                    aria-label={
                                        showPassword
                                            ? "Hide password"
                                            : "Show password"
                                    }
                                    className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 transition hover:text-slate-700"
                                >
                                    {showPassword ? (
                                        <EyeOff size={19} />
                                    ) : (
                                        <Eye size={19} />
                                    )}
                                </button>
                            </div>
                        </div>

                        {/* Role */}
                        <div>
                            <label
                                htmlFor="role"
                                className="mb-2 block text-sm font-semibold text-slate-700"
                            >
                                Login As
                            </label>

                            <select
                                id="role"
                                name="role"
                                value={formData.role}
                                onChange={handleChange}
                                className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3.5 text-sm text-slate-700 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10"
                            >
                                <option value="STUDENT">Student</option>
                                <option value="TEACHER">Teacher</option>
                                <option value="ADMIN">Administrator</option>
                            </select>
                        </div>

                        {/* Error */}
                        {error && (
                            <div
                                role="alert"
                                className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
                            >
                                {error}
                            </div>
                        )}

                        {/* Submit */}
                        <button
                            type="submit"
                            disabled={loading}
                            className="flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 py-3.5 text-sm font-semibold text-white shadow-md shadow-blue-600/20 transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
                        >
                            {loading ? (
                                <>
                                    <span className="h-5 w-5 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                                    Signing in...
                                </>
                            ) : (
                                <>
                                    Sign In
                                    <ArrowRight size={18} />
                                </>
                            )}
                        </button>

                    </form>

                    <div className="mt-8 border-t border-slate-200 pt-6">
                        <p className="text-center text-xs leading-5 text-slate-400">
                            Secure access for students, teachers, and administrators.
                        </p>
                    </div>

                </div>
            </section>
        </div>
    );
};

export default Login;
