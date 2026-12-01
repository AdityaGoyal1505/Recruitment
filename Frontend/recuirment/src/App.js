import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import ApplyModal from './pages/ApplyModal';
import StudentDashboard from './pages/StudentDashboard';
import RecruiterDashboard from './pages/RecruiterDashboard';
import Job from './pages/Job';
import Complete from './pages/completestudent';
import Completerec from './pages/completerecrutirer';
import AddJob from './pages/AddJob';
import About from './pages/Aboutus';
import NotFound from './pages/NotFoundPage'; // Optional fallback
import JobApplicationsList from './pages/JobApplicationList';
import ContactUs from './pages/ContactUs';
import './styles/variables.css';
import ProtectedRoute from './components/ProtectedRoute'; // Assuming you have a ProtectedRoute component

function App() {
  return (
    <Router>
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<ContactUs />} />
        <Route path="/jobs" element={<Job />} />
        <Route path="/apply/:jobId" element={<ApplyModal />} />

        {/* Student Protected Routes */}
        <Route
          path="/studentdashboard"
          element={
            <ProtectedRoute role="student">
              <StudentDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/complete"
          element={
            <ProtectedRoute role="student">
              <Complete />
            </ProtectedRoute>
          }
        />

        {/* Recruiter Protected Routes */}
        <Route
          path="/recruiterdashboard"
          element={
            <ProtectedRoute role="recruiter">
              <RecruiterDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/completerec"
          element={
            <ProtectedRoute role="recruiter">
              <Completerec />
            </ProtectedRoute>
          }
        />
        <Route
          path="/Addjob"
          element={
            <ProtectedRoute role="recruiter">
              <AddJob />
            </ProtectedRoute>
          }
        />
        <Route
          path="/recruiter/jobs/:jobId/applications"
          element={
            <ProtectedRoute role="recruiter">
              <JobApplicationsList />
            </ProtectedRoute>
          }
        />

        {/* Fallback */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Router>
  );
}

export default App;
