import { BrowserRouter, Routes, Route } from "react-router-dom";
import LandingPage from "./pages/LandingPage";
import ManageBooks from "./pages/admin/ManageBooks";
import Books from "./pages/user/Books";
import Profile from "./pages/user/Profile";
import SendNotification from "./pages/admin/SendNotification";
import Notifications from "./pages/user/Notifications";
import UserLogin from "./pages/user/UserLogin";
import AdminLogin from "./pages/admin/AdminLogin";
import LibrarianLogin from "./pages/librarian/LibrarianLogin";
import LibrarianDashboard from "./pages/librarian/LibrarianDashboard";
import SelectRole from "./pages/SelectRole";
import ResetPassword from "./pages/ResetPassword";
import UserDashboard from "./pages/user/UserDashboard";
import AdminDashboard from "./pages/admin/AdminDashboard";
import ProtectedRoute from "./components/ProtectedRoute";


function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/user-login" element={<UserLogin />} />
        <Route path="/admin-login" element={<AdminLogin />} />
        <Route path="/admin/books" element={<ManageBooks />} />
        <Route path="/user/books" element={<Books />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/admin/notify" element={<SendNotification />} />
        <Route path="/notifications" element={<Notifications />} />
        <Route path="/librarian-login" element={<LibrarianLogin />} />
        <Route path="/librarian-dashboard" element={<LibrarianDashboard />} />
        <Route path="/select-role" element={<SelectRole />} />
        <Route path="/reset-password/:token" element={<ResetPassword />} />
        <Route path="/user-dashboard" element={<UserDashboard />} />
        <Route
          path="/user-dashboard"
          element={
            <ProtectedRoute>
              <UserDashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin-dashboard"
          element={
            <ProtectedRoute>
              <AdminDashboard />
            </ProtectedRoute>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;