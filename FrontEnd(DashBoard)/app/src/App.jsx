import { BrowserRouter, Routes, Route, Navigate, useLocation } from "react-router-dom";
import { useContext } from "react";
import { AuthProvider, AuthContext } from "./context/AuthContext.jsx";
import { SocketProvider } from "./context/SocketContext.jsx";

import Sidebar from "./components/Sidebar";
import Topbar from "./components/Topbar";
import Login from "./components/Login";
import Register from "./components/Register";
import UsersTable from "./components/UsersTable";
import AdminUser from "./components/AdminUser";

// BlogVerse Pages
import BlogVerseHome from "./pages/BlogVerseHome";
import CreateBlog from "./pages/CreateBlog";
import ExploreBlogsPage from "./pages/ExploreBlogsPage";
import SingleBlogPage from "./pages/SingleBlogPage";
import TopicsPage from "./pages/TopicsPage";
import ProfilePage from "./pages/ProfilePage";
import MyBlogsPage from "./pages/MyBlogsPage";
import SavedBlogsPage from "./pages/SavedBlogsPage";
import NotificationsPage from "./pages/NotificationsPage";


// Global Styles
import "./components/AppShell.css";
import "./styles/utilities.css";

const PrivateRoute = ({ children }) => {
  const { user } = useContext(AuthContext);
  return user ? children : <Navigate to="/" />;
};

function AppLayout() {
  const { user } = useContext(AuthContext);
  const location = useLocation();
  const isAuthPage = location.pathname === "/" || location.pathname === "/login" || location.pathname === "/register";
  const showShell = user && !isAuthPage;

  return (
    <>
      {showShell ? (
        <div className="app-shell">
          <Sidebar />
          <div className="app-main">
            <Topbar />
            <main className="app-content">
              <Routes>
                <Route path="/" element={<Navigate to="/blogverse" />} />
                
                {/* BlogVerse Routes - Main App */}
                <Route
                  path="/blogverse"
                  element={
                    <PrivateRoute>
                      <BlogVerseHome />
                    </PrivateRoute>
                  }
                />
                <Route
                  path="/blogverse/create"
                  element={
                    <PrivateRoute>
                      <CreateBlog />
                    </PrivateRoute>
                  }
                />
                <Route
                  path="/blogverse/blogs"
                  element={
                    <PrivateRoute>
                      <ExploreBlogsPage />
                    </PrivateRoute>
                  }
                />
                <Route
                  path="/blogverse/blog/:id"
                  element={
                    <PrivateRoute>
                      <SingleBlogPage />
                    </PrivateRoute>
                  }
                />
                <Route
                  path="/blogverse/topics"
                  element={
                    <PrivateRoute>
                      <TopicsPage />
                    </PrivateRoute>
                  }
                />
                <Route
                  path="/blogverse/my-blogs"
                  element={
                    <PrivateRoute>
                      <MyBlogsPage />
                    </PrivateRoute>
                  }
                />
                <Route
                  path="/blogverse/profile"
                  element={
                    <PrivateRoute>
                      <ProfilePage />
                    </PrivateRoute>
                  }
                />
                <Route
                  path="/blogverse/saved"
                  element={
                    <PrivateRoute>
                      <SavedBlogsPage />
                    </PrivateRoute>
                  }
                />
                <Route
                  path="/blogverse/notifications"
                  element={
                    <PrivateRoute>
                      <NotificationsPage />
                    </PrivateRoute>
                  }
                />

                {/* Admin Routes */}
                <Route
                  path="/table"
                  element={
                    <PrivateRoute>
                      <UsersTable />
                    </PrivateRoute>
                  }
                />
                <Route
                  path="/admin-user"
                  element={
                    <PrivateRoute>
                      <AdminUser />
                    </PrivateRoute>
                  }
                />
              </Routes>
            </main>
          </div>
        </div>
      ) : (
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/login" element={<Login />} />
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      )}
    </>
  );
}

function App() {
  return (
    <AuthProvider>
      <SocketProvider>
        <BrowserRouter>
          <AppLayout />
        </BrowserRouter>
      </SocketProvider>
    </AuthProvider>
  );
}

export default App;
