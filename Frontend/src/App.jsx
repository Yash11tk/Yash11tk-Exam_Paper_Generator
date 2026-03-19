import React from 'react';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';

// Import Components
import Navbar from './components/Navbar';
import ProtectedRoute from './components/ProtectedRoute';
import Footer from './components/Footer';

// Import Pages
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import ForgotPassword from './pages/ForgotPassword';
import Dashboard from './pages/Dashboard';
import Questions from './pages/Questions';
import GenerateExam from './pages/GenerateExam';
import ViewExams from './pages/ViewExams';
import ExamDetail from './pages/ExamDetail';
import About from './pages/About';
import WorkProcess from './pages/WorkProcess';
import Pricing from './pages/Pricing';
import ContactUs from './pages/ContactUs';


function App() {
  const router = createBrowserRouter([
    {
      path: '/',
      element: <><Navbar /><Home /><About /><WorkProcess /><Pricing /><ContactUs /><Footer /></>,
    },
    {
      path: '/login',
      element: <Login />,
    },
    {
      path: '/register',
      element: <Register />,
    },
    {
      path: '/forgot-password',
      element: <ForgotPassword />,
    },
    {
      path: '/dashboard',
      element: <><Navbar /><ProtectedRoute><Dashboard /></ProtectedRoute><Footer /></>,
    },
    {
      path: '/questions',
      element: <><Navbar /><ProtectedRoute><Questions /></ProtectedRoute><Footer /></>,
    },
    {
      path: '/generate',
      element: <><Navbar /><ProtectedRoute><GenerateExam /></ProtectedRoute><Footer /></>,
    },
    {
      path: '/exams',
      element: <><Navbar /><ProtectedRoute><ViewExams /></ProtectedRoute><Footer /></>,
    },
    {
      path: '/exams/:id',
      element: <><Navbar /><ProtectedRoute><ExamDetail /></ProtectedRoute><Footer /></>,
    },
  ])
  return (
    <AuthProvider>
      <RouterProvider router={router} />
    </AuthProvider>
  );
}

export default App;