
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import AdminDashboard from "../pages/admin/AdminDashboard";
import AdminAnnouncements from "../pages/admin/AdminAnnouncements";
import AdminAnnouncementDetails from "../pages/admin/AnnouncementDetails";
import AdminEditAnnouncement from "../pages/admin/EditAnnouncement";
import AdminCreateAnnouncement from "../pages/admin/CreateAnnouncement";
import AdminUsers from "../pages/admin/AdminUsers";
import CreateUser from "../pages/admin/CreateUser";
import StudentDetails from "../pages/admin/StudentDetails";
import TeacherDetails from "../pages/admin/TeacherDetails";

import TeacherDashboard from "../pages/teacher/TeacherDashboard";
import TeacherAnnouncements from "../pages/teacher/TeacherAnnouncements";
import TeacherRecordings from "../pages/teacher/TeacherRecordings";
import TeacherProfile from "../pages/teacher/TeacherProfile";
import CreateAnnouncement from "../pages/teacher/CreateAnnouncement";
import AnnouncementDetails from "../pages/teacher/AnnouncementDetails";
import EditAnnouncement from "../pages/teacher/EditAnnouncement";

import StudentDashboard from "../pages/student/StudentDashboard";
import StudentRecordings from "../pages/student/StudentRecordings";
import StudentProfile from "../pages/student/StudentProfile";
import StudentAnnouncements from "../pages/student/StudentAnnouncements";
import StudentAnnouncementDetails from "../pages/student/StudentAnnouncementDetails";

import Login from "../pages/auth/Login";

import AuthLayout from "../components/layout/AuthLayout";
import DashboardLayout from "../components/layout/DashboardLayout";

import ProtectedRoute from "./ProtectedRoute";
import PublicRoute from "./PublicRoute";

const AppRoutes = () => {
    return (
        <BrowserRouter>
            <Routes>
                {/* Public Routes */}
                <Route element={<PublicRoute />}>
                    <Route element={<AuthLayout />}>
                        <Route path="/login" element={<Login />} />
                    </Route>
                </Route>

                {/* Student Routes */}
                <Route element={<ProtectedRoute allowedRoles={["STUDENT"]} />}>
                    <Route element={<DashboardLayout />}>
                        <Route
                            path="/student/dashboard"
                            element={<StudentDashboard />}
                        />
                        <Route
                            path="/student/recordings"
                            element={<StudentRecordings />}
                        />
                        <Route
                            path="/student/profile"
                            element={<StudentProfile />}
                        />
                        <Route
                            path="/student/announcements"
                            element={<StudentAnnouncements />}
                        />
                        <Route
                            path="/student/announcements/:notificationId"
                            element={<StudentAnnouncementDetails />}
                        />
                    </Route>
                </Route>

                {/* Teacher Routes */}
                <Route element={<ProtectedRoute allowedRoles={["TEACHER"]} />}>
                    <Route element={<DashboardLayout />}>
                        <Route
                            path="/teacher/dashboard"
                            element={<TeacherDashboard />}
                        />
                        <Route
                            path="/teacher/recordings"
                            element={<TeacherRecordings />}
                        />
                        <Route
                            path="/teacher/profile"
                            element={<TeacherProfile />}
                        />
                        <Route
                            path="/teacher/announcements"
                            element={<TeacherAnnouncements />}
                        />
                        <Route
                            path="/teacher/announcements/create"
                            element={<CreateAnnouncement />}
                        />
                        <Route
                            path="/teacher/announcements/:notificationId"
                            element={<AnnouncementDetails />}
                        />
                        <Route
                            path="/teacher/announcements/:notificationId/edit"
                            element={<EditAnnouncement />}
                        />
                    </Route>
                </Route>

                {/* Admin Routes */}
                <Route element={<ProtectedRoute allowedRoles={["ADMIN"]} />}>
                    <Route element={<DashboardLayout />}>
                        <Route
                            path="/admin/dashboard"
                            element={<AdminDashboard />}
                        />
                        <Route
                            path="/admin/users"
                            element={<AdminUsers />}
                        />
                        <Route path="users/student/:id" element={<StudentDetails />} />
                        <Route path="users/teacher/:id" element={<TeacherDetails />} />

                        <Route
                            path="/admin/users/create"
                            element={<CreateUser />}
                        />
                        <Route
                            path="/admin/announcements"
                            element={<AdminAnnouncements />}
                        />
                        <Route
                            path="/admin/announcements/create"
                            element={<AdminCreateAnnouncement />}
                        />
                        <Route
                            path="/admin/announcements/:notificationId"
                            element={<AdminAnnouncementDetails />}
                        />
                        <Route
                            path="/admin/announcements/:notificationId/edit"
                            element={<AdminEditAnnouncement />}
                        />
                    </Route>
                </Route>

                {/* Common Routes */}
                <Route
                    path="/unauthorized"
                    element={<h1>Access Denied</h1>}
                />
                <Route
                    path="/"
                    element={<Navigate to="/login" replace />}
                />
                <Route
                    path="*"
                    element={<Navigate to="/" replace />}
                />
            </Routes>
        </BrowserRouter>
    );
};

export default AppRoutes;
