import { useState, useEffect } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Auth from "./components/Auth";
import Welcome from "./components/Welcome";

import About from "./components/About";
import Ecosystem from "./components/Ecosystem";
import TrustSection from "./components/TrustSection";
import StatsBar from "./components/StatsBar";
import Process from "./components/Process";
import Vendors from "./components/Vendors";
import VendorProfile from "./components/VendorProfile";
import Dashboard from "./components/Dashboard";
import ProtectedRoute from "./components/ProtectedRoute";
import { AuthProvider } from "./context/AuthContext";

function App() {
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [authTab, setAuthTab] = useState("login");
  const location = useLocation();

  useEffect(() => {
    if (location.state && location.state.scrollTo) {
      const element = document.getElementById(location.state.scrollTo);
      if (element) {
        const offset = 80;
        const elementPosition = element.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - offset;
        window.scrollTo({
          top: offsetPosition,
          behavior: "smooth"
        });
      }
      // Reset state to avoid repeated scrolls on refresh
      window.history.replaceState({}, document.title);
    } else {
      window.scrollTo(0, 0);
    }
  }, [location]);

  const openAuth = (tab) => {
    setAuthTab(tab);
    setIsAuthOpen(true);
  };

  const closeAuth = () => setIsAuthOpen(false);

  return (
    <AuthProvider>
      <div className="app-layout">
        <Navbar onOpenAuth={openAuth} />



        <main className="app-content">
          <Routes>
            <Route path="/" element={
              <>
                <Welcome />
                <StatsBar />
                <About />
                <Ecosystem />
                <Process />
                <TrustSection />
              </>
            } />

            <Route path="/explore-vendors" element={<Vendors onOpenAuth={openAuth} />} />
            <Route path="/vendors/:id" element={<VendorProfile />} />

            <Route path="/dashboard" element={
              <ProtectedRoute allowedRoles={['vendor', 'user']}>
                <Dashboard />
              </ProtectedRoute>
            } />
          </Routes>
        </main>

        <Footer />

        <Auth
          isOpen={isAuthOpen}
          onClose={closeAuth}
          initialTab={authTab}
        />
      </div>
    </AuthProvider>
  );
}

export default App;
