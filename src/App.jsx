import { lazy, Suspense } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import PwaUpdatePrompt from './components/shared/PwaUpdatePrompt';

/* AUTH / SHARED */
import ProtectedRoute from './components/auth/ProtectedRoute';
import PublicOnlyRoute from './components/auth/PublicOnlyRoute';
const Unauthorized = lazy(() => import('./components/auth/Unauthorized'));
const ForgotPassword = lazy(() => import('./components/auth/ForgotPassword'));
const PolicyPage = lazy(() => import('./pages/PolicyPage'));
const LandingPage = lazy(() => import('./pages/LandingPage'));

/* STUDENT */
const Login = lazy(() => import('./pages/Login'));
const StudentSignup = lazy(() => import('./components/student/StudentSignup'));
const StudentLayout = lazy(() => import('./components/student/StudentLayout'));
const StudentDashboard = lazy(() => import('./components/student/StudentDashboard'));
const Projects = lazy(() => import('./components/student/Projects'));
const Reports = lazy(() => import('./components/student/Reports'));
const StudentProfile = lazy(() => import('./components/student/StudentProfile'));
const StudentAssignments = lazy(() => import('./components/student/StudentAssignments'));
const StudentAnnouncements = lazy(() => import('./components/student/StudentAnnouncements'));
const StudentAttendancePunch = lazy(() => import('./components/student/StudentAttendancePunch'));
const StudentOnlineExams = lazy(() => import('./components/student/StudentOnlineExams'));
const StudentExamResults = lazy(() => import('./components/student/StudentExamResults'));
const OnlineExamRunner = lazy(() => import('./components/student/OnlineExamRunner'));

/* ADMIN */
const AdminLayout = lazy(() => import('./components/admin/AdminLayout'));
const AdminDashboard = lazy(() => import('./components/admin/AdminDashboard'));
const ProjectTracking = lazy(() => import('./components/admin/ProjectTracking'));
const AdminBatchDetail = lazy(() => import('./components/admin/AdminBatchDetail'));
const StudentProjectsView = lazy(() => import('./components/admin/StudentProjectsView'));
const AdminSyllabusManagement = lazy(() => import('./components/admin/AdminSyllabusManagement'));
const AllReports = lazy(() => import('./components/admin/AllReports'));
const AddReport2 = lazy(() => import('./components/admin/AddReport2'));
const TeacherPerformanceReports = lazy(() => import('./pages/TeacherPerformanceReports'));
const AdminPerformanceReports = lazy(() => import('./pages/AdminPerformanceReports'));
const Drafts = lazy(() => import('./components/admin/Drafts'));
const AdminStudents = lazy(() => import('./pages/AdminStudents'));
const AdminBatches = lazy(() => import('./pages/AdminBatches'));
const AdminTeachers = lazy(() => import('./pages/AdminTeachers'));
const TeacherProfileView = lazy(() => import('./components/admin/TeacherProfileView'));
const StudentProfileView = lazy(() => import('./components/admin/StudentProfileView'));
const AdminAnalytics = lazy(() => import('./pages/AdminAnalytics'));
const LectureSchedule = lazy(() => import('./pages/LectureSchedule'));
const ExamSchedule = lazy(() => import('./pages/ExamSchedule'));
const ExamResults = lazy(() => import('./pages/ExamResults'));
const Leaderboard = lazy(() => import('./pages/Leaderboard'));
const StudentExamReportPage = lazy(() => import('./pages/StudentExamReportPage'));
const AdminStudentAttendance = lazy(() => import('./components/admin/AdminStudentAttendance'));
const AdminInstituteSettings = lazy(() => import('./components/admin/AdminInstituteSettings'));
const AdminAnnouncements = lazy(() => import('./components/admin/AdminAnnouncements'));

/* TEACHER */
const TeacherRegister = lazy(() => import('./components/teacher/TeacherRegister'));
const TeacherLayout = lazy(() => import('./components/teacher/TeacherLayout'));
const TeacherSyllabusDashboard = lazy(() => import('./components/teacher/TeacherSyllabusDashboard'));
const TeacherProfile = lazy(() => import('./components/teacher/TeacherProfile'));
const TeacherStudentProgress = lazy(() => import('./components/teacher/TeacherStudentProgress'));
const AssignTask = lazy(() => import('./components/teacher/AssignTask'));
const AssignProject = lazy(() => import('./components/teacher/AssignProject'));
const TeacherAttendance = lazy(() => import('./components/teacher/TeacherAttendance'));
const TeacherGrades = lazy(() => import('./components/teacher/TeacherGrades'));
const TeacherAnnouncements = lazy(() => import('./components/teacher/TeacherAnnouncements'));
const AssignSyllabus = lazy(() => import('./components/teacher/AssignSyllabus'));
const AssignSyllabusDetail = lazy(() => import('./components/teacher/AssignSyllabusDetail'));
const TeacherStudents = lazy(() => import('./pages/TeacherStudents'));
const TeacherStudentAttendance = lazy(() => import('./components/teacher/TeacherStudentAttendance'));

/* LMS */
const LMSManagement = lazy(() => import('./pages/LMSManagement'));
const StudentLMS = lazy(() => import('./pages/StudentLMS'));

export default function App() {
  return (
    <AuthProvider>
      <PwaUpdatePrompt />
      <Suspense fallback={<div className="min-h-screen flex items-center justify-center text-slate-500">Loading...</div>}>
      <Routes>
        {/* ─── PUBLIC ─────────────────────────────────────────────────────── */}
        <Route path="/" element={<LandingPage />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/unauthorized" element={<Unauthorized />} />
        <Route path="/private-policy" element={<PolicyPage />} />

        {/* ─── STUDENT AUTH ────────────────────────────────────────────────── */}
        <Route path="/login" element={<PublicOnlyRoute><Login /></PublicOnlyRoute>} />
        <Route path="/student/signup" element={<PublicOnlyRoute><StudentSignup /></PublicOnlyRoute>} />

        {/* ─── STUDENT PROTECTED ───────────────────────────────────────────── */}
        <Route
          path="/student"
          element={
            <ProtectedRoute role="student">
              <StudentLayout />
            </ProtectedRoute>
          }
        >
          <Route index element={<Navigate to="dashboard" replace />} />
          <Route path="dashboard" element={<StudentDashboard />} />
          <Route path="assignments" element={<StudentAssignments />} />
          <Route path="announcements" element={<StudentAnnouncements />} />
          <Route path="lms" element={<StudentLMS />} />
          <Route path="projects" element={<Projects />} />
          <Route path="reports" element={<Reports />} />
          <Route path="profile" element={<StudentProfile />} />
          <Route path="lecture-scheduler" element={<LectureSchedule />} />
          <Route path="attendance" element={<StudentAttendancePunch />} />
          <Route path="online-exams" element={<StudentOnlineExams />} />
          <Route path="exams" element={<StudentOnlineExams />} />
          <Route path="online-exam/:examId" element={<OnlineExamRunner />} />
          <Route path="online_exam/:examId" element={<OnlineExamRunner />} />
          <Route path="online-exams/:examId" element={<OnlineExamRunner />} />
          <Route path="exam/:examId" element={<OnlineExamRunner />} />
          <Route path="exam-results" element={<StudentExamResults />} />
          <Route path="results" element={<StudentExamResults />} />
        </Route>

        {/* ─── ADMIN AUTH ──────────────────────────────────────────────────── */}


        {/* ─── ADMIN PROTECTED ─────────────────────────────────────────────── */}
        <Route
          path="/admin"
          element={
            <ProtectedRoute role="admin">
              <AdminLayout />
            </ProtectedRoute>
          }
        >
          <Route index element={<Navigate to="dashboard" replace />} />
          <Route path="dashboard" element={<AdminDashboard />} />
          <Route path="student-management" element={<AdminStudents />} />
          <Route path="student management" element={<TeacherStudents />} />
          <Route path="students" element={<AdminStudents />} />
          <Route path="teacher-management" element={<AdminTeachers />} />
          <Route path="batch-management" element={<AdminBatches />} />
          <Route path="project-tracking" element={<ProjectTracking />} />
          <Route path="project-tracking/batch/:batchId" element={<AdminBatchDetail />} />
          <Route path="project-tracking/student/:studentId" element={<StudentProjectsView />} />
          <Route path="add-reports" element={<AddReport2 />} />
          <Route path="performance-reports" element={<AdminPerformanceReports />} />
          <Route path="all-reports" element={<AllReports />} />
          <Route path="lms" element={<LMSManagement />} />
          <Route path="syllabus" element={<AdminSyllabusManagement />} />
          <Route path="assign-task" element={<AssignTask />} />
          <Route path="all-reports" element={<AllReports />} />
          <Route path="drafts" element={<Drafts />} />
          <Route path="analytics" element={<AdminAnalytics />} />
          <Route path="lecture-scheduler" element={<LectureSchedule />} />
          <Route path="exam-schedule" element={<ExamSchedule />} />
          <Route path="exam-results" element={<ExamResults />} />
          <Route path="leaderboard" element={<Leaderboard />} />
          <Route path="student-exam-report" element={<StudentExamReportPage />} />
          <Route path="teacher/:teacherId" element={<TeacherProfileView />} />
          <Route path="student/:studentId" element={<StudentProfileView />} />
          <Route path="student-attendance" element={<AdminStudentAttendance />} />
          <Route path="settings" element={<AdminInstituteSettings />} />
          <Route path="announcements" element={<AdminAnnouncements />} />
        </Route>

        {/* ─── TEACHER AUTH ────────────────────────────────────────────────── */}

        <Route path="/teacher/register" element={<PublicOnlyRoute><TeacherRegister /></PublicOnlyRoute>} />

        {/* ─── TEACHER PROTECTED ───────────────────────────────────────────── */}
        <Route
          path="/teacher"
          element={
            <ProtectedRoute role="teacher">
              <TeacherLayout />
            </ProtectedRoute>
          }
        >
          <Route index element={<Navigate to="dashboard" replace />} />
          <Route path="dashboard" element={<TeacherSyllabusDashboard />} />
          <Route path="performance" element={<TeacherStudentProgress />} />
          <Route path="profile" element={<TeacherProfile />} />
          <Route path="assign-task" element={<AssignTask />} />
          <Route path="lms" element={<LMSManagement />} />
          <Route path="assign-project" element={<AssignProject />} />
          <Route path="assign-syllabus" element={<AssignSyllabus />} />
          <Route path="assign-syllabus/:batchId" element={<AssignSyllabusDetail />} />
          <Route path="add-reports" element={<AddReport2 />} />
          <Route path="performance-reports" element={<TeacherPerformanceReports />} />
          <Route path="drafts" element={<Drafts />} />
          <Route path="student-management" element={<TeacherStudents />} />
          <Route path="student management" element={<TeacherStudents />} />
          <Route path="students" element={<TeacherStudents />} />
          <Route path="student/:studentId" element={<StudentProfileView />} />
          <Route path="project-tracking" element={<ProjectTracking />} />
          <Route path="project-tracking/batch/:batchId" element={<AdminBatchDetail />} />
          <Route path="project-tracking/student/:studentId" element={<StudentProjectsView />} />
          <Route path="attendance" element={<TeacherAttendance />} />
          <Route path="student-attendance" element={<TeacherStudentAttendance />} />
          <Route path="grades" element={<TeacherGrades />} />
          <Route path="announcements" element={<TeacherAnnouncements />} />
          <Route path="lecture-scheduler" element={<LectureSchedule />} />
          <Route path="exam-schedule" element={<ExamSchedule />} />
          <Route path="exam-results" element={<ExamResults />} />
          <Route path="leaderboard" element={<Leaderboard />} />
          <Route path="student-exam-report" element={<StudentExamReportPage />} />
        </Route>

        {/* ─── FALLBACK ────────────────────────────────────────────────────── */}
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
      </Suspense>
    </AuthProvider>
  );
}
