import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Courses from './pages/Courses';
import Resources from './pages/Resources';
import ClassResources from './pages/ClassResources';
import Results from './pages/Results';
import Enroll from './pages/Enroll';

export default function App() {
  return (
    <Router>
      <div className="min-h-screen bg-white flex flex-col font-sans selection:bg-orange-100 selection:text-orange-900">
        <Navbar />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/courses" element={<Courses />} />
            <Route path="/resources" element={<Resources />} />
            <Route path="/resources/class/:classId" element={<ClassResources />} />
            <Route path="/results" element={<Results />} />
            <Route path="/enroll" element={<Enroll />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}
