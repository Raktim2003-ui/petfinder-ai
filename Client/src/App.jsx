import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./Components/NavBar/Navbar";
import Home from "./Components/Home/Home";
import Footer from "./Components/Footer/Footer";
import Services from "./Components/Services/Services";
import Contact from "./Components/Contact/Contact";
import Pets from "./Components/Pets/Pets";
import AdoptForm from "./Components/AdoptForm/AdoptForm";
import AdminLogin from "./Components/AdminPanel/AdminLogin";
import Profile from "./Components/Profile/Profile";
import Auth from "./Components/Auth/Auth";
import PetMatchmaker from './Components/NavBar/PetMatchmaker';
import { useAuthContext } from './hooks/UseAuthContext';
import Chatbot from "./Components/Chatbot";
// Old CSS import (replaced by Tailwind CSS in index.css):
// import "./App.css";
import FourOhFourPage from "./Components/404/FourOhFourPage";

// Shared page shell that renders the top Navbar, active page content, and Footer
const Layout = ({ children }) => (
  <>
    <Navbar title="PetFinds" />
    {children}
    <Footer title="PetFinds" />
  </>
);

// Route guard that redirects unauthenticated visitors to the /auth login page
const ProtectedRoute = ({ user, children }) => {
  return user ? children : <Navigate to="/auth" />;
};

// Root application component defining all client-side routes
const App = () => {
  // Reads the currently signed-in user from AuthContext to control protected routes
  const { user } = useAuthContext();

  return (
    <>
      <Chatbot/>
    
    <Router>
      <Routes>
        <Route
          path="/"
          element={
            <ProtectedRoute user={user}>
              <Layout>
                <Home description="Ensure you are fully prepared to provide proper care and attention to your pet before welcoming them into your home." />
              </Layout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/services"
          element={
            <ProtectedRoute user={user}>
              <Layout>
                <Services />
              </Layout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/contact"
          element={
            <ProtectedRoute user={user}>
              <Layout>
                <Contact />
              </Layout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/pets"
          element={
            <ProtectedRoute user={user}>
              <Layout>
                <Pets />
              </Layout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/matchmaker"
          element={
            <ProtectedRoute user={user}>
              <Layout>
                <PetMatchmaker />
              </Layout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/profile"
          element={
            <ProtectedRoute user={user}>
              <Layout>
                <Profile />
              </Layout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/adopt-form"
          element={
            <ProtectedRoute user={user}>
              <Layout>
                <AdoptForm />
              </Layout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin"
          element={<AdminLogin />}
        />
        <Route
          path="/auth"
          element={!user ? <Auth /> : <Navigate to="/" />}
        />
        <Route
          path="/*"
          element={<FourOhFourPage />}
        />
      </Routes>
    </Router>
    </>
  );
};

export default App;

/* === OLD CODE (before Tailwind CSS conversion) ===
import "./App.css";
(All routes and component logic are preserved identically above.)
=== END OLD CODE === */
