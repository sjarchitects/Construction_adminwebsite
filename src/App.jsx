import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { AuthProvider } from './context/AuthContext';
import PrivateRoute from './components/PrivateRoute';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Home from './pages/Home';
import AboutUs from './pages/AboutUs';
import ServicesContent from './pages/ServicesContent';
import ProjectsContent from './pages/ProjectsContent';
import PackagesContent from './pages/PackagesContent';
import TestimonialsContent from './pages/TestimonialsContent';
import ContactContent from './pages/ContactContent';
import ContactInquiries from './pages/ContactInquiries';
import FooterContent from './pages/FooterContent';
import Projects from './pages/Projects';
import Services from './pages/Services';
import Packages from './pages/Packages';
import Testimonials from './pages/Testimonials';
import Contacts from './pages/Contacts';
import Settings from './pages/Settings';
import './App.css';

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="App">
          <Routes>
            <Route path="/login" element={<Login />} />
            <Route path="/" element={<PrivateRoute><Dashboard /></PrivateRoute>} />
            <Route path="/home" element={<PrivateRoute><Home /></PrivateRoute>} />
            <Route path="/about" element={<PrivateRoute><AboutUs /></PrivateRoute>} />
            <Route path="/services" element={<PrivateRoute><ServicesContent /></PrivateRoute>} />
            <Route path="/projects" element={<PrivateRoute><ProjectsContent /></PrivateRoute>} />
            <Route path="/packages" element={<PrivateRoute><PackagesContent /></PrivateRoute>} />
            <Route path="/testimonials" element={<PrivateRoute><TestimonialsContent /></PrivateRoute>} />
            <Route path="/contacts" element={<PrivateRoute><ContactInquiries /></PrivateRoute>} />
            <Route path="/contact-page" element={<PrivateRoute><ContactContent /></PrivateRoute>} />
            <Route path="/footer" element={<PrivateRoute><FooterContent /></PrivateRoute>} />
            <Route path="/settings" element={<PrivateRoute><Settings /></PrivateRoute>} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
          <ToastContainer position="top-right" autoClose={3000} />
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;
