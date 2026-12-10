
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import AdminDashboard from "../pages/admin/AdminDashboard";

import TeacherAnnouncements from "../pages/teacher/TeacherAnnouncements";
import AdminAnnouncements from "../pages/admin/AdminAnnouncements";

import StudentRecordings from "../pages/student/StudentRecordings";
import AdminAnnouncementDetails from "../pages/admin/AnnouncementDetails";

import CreateAnnouncement from "../pages/teacher/CreateAnnouncement";

import StudentAnnouncementDetails from "../pages/student/StudentAnnouncementDetails";

import AnnouncementDetails from "../pages/teacher/AnnouncementDetails";

import StudentAnnouncements from "../pages/student/StudentAnnouncements";

import TeacherDashboard from "../pages/teacher/TeacherDashboard";
import AdminUsers from "../pages/admin/AdminUsers";
import ProtectedRoute from "./ProtectedRoute";
import PublicRoute from "./PublicRoute";

import AdminEditAnnouncement from "../pages/admin/EditAnnouncement";
import AuthLayout from "../components/layout/AuthLayout";
import DashboardLayout from "../components/layout/DashboardLayout";
import TeacherRecordings from "../pages/teacher/TeacherRecordings";
import TeacherProfile from "../pages/teacher/TeacherProfile";
import Login from "../pages/auth/Login";
import StudentDashboard from "../pages/student/StudentDashboard";

import AdminCreateAnnouncement from "../pages/admin/CreateAnnouncement";
import CreateUser from "../pages/admin/CreateUser";

import EditAnnouncement from "../pages/teacher/EditAnnouncement";
import StudentProfile from "../pages/student/StudentProfile";

const AppRoutes = () => {
    return (
        <BrowserRouter>
            <Routes>

                {/* Public routes */}
                <Route element={<PublicRoute />}>
                    <Route element={<AuthLayout />}>
                        <Route path="/login" element={<Login />} />
                    </Route>
                </Route>

                {/* Student routes */}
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
        <Route path="profile" element={<StudentProfile />} />
        <Route
    path="announcements/:notificationId"
    element={<StudentAnnouncementDetails />}
/>
        <Route
    path="announcements/:notificationId"
    element={<StudentAnnouncementDetails />}
/>
        <Route
    path="/student/announcements"
    element={<StudentAnnouncements />}
/>
    </Route>
</Route>

                {/* Teacher routes */}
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
        <Route path="profile" element={<TeacherProfile />} />
        <Route
    path="/teacher/announcements/:notificationId/edit"
    element={<EditAnnouncement />}
/>
        <Route
    path="/teacher/announcements/:notificationId"
    element={<AnnouncementDetails />}
/>
        <Route
    path="/teacher/announcements"
    element={<TeacherAnnouncements />}
/>
        <Route
    path="/teacher/announcements/create"
    element={<CreateAnnouncement />}
/>
    </Route>
</Route>

                {/* Admin routes */}
                <Route element={<ProtectedRoute allowedRoles={["ADMIN"]} />}>
                    <Route element={<DashboardLayout />}>
                        <Route
                            path="/admin/dashboard"
                            element={<AdminDashboard />}
                        />
                        <Route path="users/create" element={<CreateUser />} />
                        <Route
    path="announcements/:notificationId/edit"
    element={<AdminEditAnnouncement />}
/>
                        <Route
    path="announcements/:notificationId"
    element={<AdminAnnouncementDetails />}
/>
                        <Route path="announcements" element={<AdminAnnouncements />} />
                        <Route path="users" element={<AdminUsers />} />
                        <Route
    path="/admin/announcements/create"
    element={<AdminCreateAnnouncement />}
/>
                    </Route>
                </Route>

                <Route path="/unauthorized" element={<h1>Access Denied</h1>} />
                <Route path="/" element={<Navigate to="/login" replace />} />
                <Route path="*" element={<Navigate to="/" replace />} />

            </Routes>
        </BrowserRouter>
    );
};

export default AppRoutes;
