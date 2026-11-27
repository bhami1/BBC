import { BrowserRouter as Router, Route, Routes, Navigate } from 'react-router-dom';
import Home from './pages/Home';
import { AuthProvider } from './context/AuthContext';
import AdminLogin from './pages/admin/AdminLogin';
import AdminLayout from './pages/admin/AdminLayout';
import ProtectedRoute from './pages/admin/ProtectedRoute';
import EventsManager from './pages/admin/EventsManager';
import GalleryManager from './pages/admin/GalleryManager';
import PostersManager from './pages/admin/PostersManager';

const App = () => {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          {/* Public Website */}
          <Route path="/" element={<Home />} />

          {/* Admin Login */}
          <Route path="/adminpanel/login" element={<AdminLogin />} />

          {/* Protected Admin Routes */}
          <Route path="/adminpanel" element={<ProtectedRoute />}>
            <Route element={<AdminLayout />}>
              <Route index element={<Navigate to="/adminpanel/events" replace />} />
              <Route path="events" element={<EventsManager />} />
              <Route path="posters" element={<PostersManager />} />
              <Route path="gallery" element={<GalleryManager />} />
            </Route>
          </Route>

          {/* Fallback */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Router>
    </AuthProvider>
  );
};

export default App;

