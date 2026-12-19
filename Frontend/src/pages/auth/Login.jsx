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
    Sparkles,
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
        setFormData({ ...formData, [e.target.name]: e.target.value });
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
        <main className="relative flex min-h-screen overflow-hidden bg-[#f7f9ff] lg:grid lg:grid-cols-[1.05fr_0.95fr]">
            <section className="relative hidden min-h-screen flex-col justify-between overflow-hidden bg-gradient-to-br from-indigo-950 via-blue-900 to-blue-700 px-10 py-10 text-white sm:px-14 lg:flex xl:px-20 xl:py-14">
                <div className="pointer-events-none absolute -right-32 -top-36 h-[34rem] w-[34rem] rounded-full border border-white/10" />
                <div className="pointer-events-none absolute -right-16 -top-20 h-[26rem] w-[26rem] rounded-full border border-white/10" />
                <div className="pointer-events-none absolute -bottom-40 -left-32 h-[30rem] w-[30rem] rounded-full bg-cyan-300/10 blur-3xl" />
                <div className="relative z-10 flex items-center gap-3">
                    <div className="rounded-2xl bg-white/15 p-3 shadow-lg shadow-blue-950/20 ring-1 ring-white/20">
                        <GraduationCap size={28} />
                    </div>
                    <div>
                        <h1 className="text-xl font-bold tracking-tight">LectureHub</h1>
                        <p className="text-xs text-blue-100/80">Learning Management System</p>
                    </div>
                </div>

                <div className="relative z-10 my-14 max-w-xl">
                    <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm text-blue-50 backdrop-blur-sm">
                        <Sparkles size={16} className="text-cyan-200" />
                        Your learning, connected
                    </div>
                    <h2 className="text-4xl font-bold leading-[1.12] tracking-tight xl:text-6xl">
                        A brighter way<br />to move forward.
                    </h2>
                    <p className="mt-6 max-w-lg text-base leading-7 text-blue-100/80 xl:text-lg">
                        Find your classes, catch up on recordings, and stay close to everything happening on campus.
                    </p>
                    <div className="mt-10 grid gap-3 sm:grid-cols-2">
                        <div className="rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur-sm">
                            <BookOpen size={21} className="mb-4 text-cyan-200" />
                            <p className="font-semibold">Your learning space</p>
                            <p className="mt-1 text-sm leading-5 text-blue-100/70">Resources and recordings, all in one place.</p>
                        </div>
                        <div className="rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur-sm">
                            <ShieldCheck size={21} className="mb-4 text-cyan-200" />
                            <p className="font-semibold">Stay in the loop</p>
                            <p className="mt-1 text-sm leading-5 text-blue-100/70">Keep up with important campus updates.</p>
                        </div>
                    </div>
                </div>

                <p className="relative z-10 text-xs text-blue-100/60">© {new Date().getFullYear()} LectureHub</p>
            </section>

            <section className="relative flex min-h-screen w-full items-center justify-center px-4 py-8 sm:px-8 sm:py-12 lg:px-10 xl:px-16">
                <div className="pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full bg-blue-200/50 blur-3xl lg:hidden" />
                <div className="relative w-full max-w-[440px]">
                    <div className="mb-7 flex items-center gap-3 lg:hidden">
                        <div className="rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-600 p-3 text-white shadow-lg shadow-blue-600/20">
                            <GraduationCap size={25} />
                        </div>
                        <div>
                            <h1 className="text-lg font-bold tracking-tight text-slate-900">LectureHub</h1>
                            <p className="text-xs text-slate-500">Learning Management System</p>
                        </div>
                    </div>

                    <div className="rounded-[1.75rem] border border-white/80 bg-white/90 p-6 shadow-[0_24px_80px_-32px_rgba(37,64,130,0.28)] backdrop-blur sm:p-9 lg:border-slate-100 lg:p-10">
                        <div className="mb-8">
                            <p className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-blue-600">Welcome back</p>
                            <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">Sign in to LectureHub</h2>
                            <p className="mt-2 text-sm leading-6 text-slate-500">Use your college account to continue to your dashboard.</p>
                        </div>

                        <form onSubmit={handleSubmit} className="space-y-5">
                            <div>
                                <label htmlFor="email" className="mb-2 block text-sm font-semibold text-slate-700">Email address</label>
                                <div className="group relative">
                                    <Mail size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 transition group-focus-within:text-blue-600" />
                                    <input
                                        id="email"
                                        type="email"
                                        name="email"
                                        placeholder="you@college.edu"
                                        value={formData.email}
                                        onChange={handleChange}
                                        required
                                        autoComplete="username"
                                        className="w-full rounded-xl border border-slate-200 bg-slate-50/70 py-3.5 pl-11 pr-4 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 hover:border-slate-300 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10"
                                    />
                                </div>
                            </div>

                            <div>
                                <label htmlFor="password" className="mb-2 block text-sm font-semibold text-slate-700">Password</label>
                                <div className="group relative">
                                    <LockKeyhole size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 transition group-focus-within:text-blue-600" />
                                    <input
                                        id="password"
                                        type={showPassword ? "text" : "password"}
                                        name="password"
                                        placeholder="Enter your password"
                                        value={formData.password}
                                        onChange={handleChange}
                                        required
                                        autoComplete="current-password"
                                        className="w-full rounded-xl border border-slate-200 bg-slate-50/70 py-3.5 pl-11 pr-12 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 hover:border-slate-300 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10"
                                    />
                                    <button
                                        type="button"
                                        onClick={() => setShowPassword(!showPassword)}
                                        aria-label={showPassword ? "Hide password" : "Show password"}
                                        className="absolute right-3 top-1/2 -translate-y-1/2 rounded-lg p-1.5 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500/30"
                                    >
                                        {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                                    </button>
                                </div>
                            </div>

                            {error && (
                                <div role="alert" className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm leading-5 text-red-700">
                                    {error}
                                </div>
                            )}

                            <button
                                type="submit"
                                disabled={loading}
                                className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 py-3.5 text-sm font-semibold text-white shadow-lg shadow-blue-600/20 transition hover:-translate-y-0.5 hover:shadow-xl hover:shadow-blue-600/25 focus:outline-none focus:ring-4 focus:ring-blue-500/25 disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0"
                            >
                                {loading ? (
                                    <>
                                        <span className="h-5 w-5 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                                        Signing in...
                                    </>
                                ) : (
                                    <>Continue to your account <ArrowRight size={18} /></>
                                )}
                            </button>
                        </form>

                        <div className="mt-7 flex items-center justify-center gap-2 border-t border-slate-100 pt-5 text-center text-xs text-slate-500">
                            <ShieldCheck size={15} className="shrink-0 text-emerald-600" />
                            Secure access for your college community
                        </div>
                    </div>
                    <p className="mt-5 text-center text-[11px] text-slate-400 lg:hidden">© {new Date().getFullYear()} LectureHub</p>
                </div>
            </section>
        </main>
    );
};

export default Login;
