import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import About from './pages/About';
import Trainers from './pages/Trainers';
import Pricing from './pages/Pricing';
import AdminLogin from './pages/AdminLogin';
import AdminDashboard from './pages/AdminDashboard';
import AdminRoute from './components/AdminRoute';
import { GymProvider } from './context/GymContext';
import { useEffect } from 'react';

const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

const AppLayout = () => {
  const location = useLocation();
  // Hide Navbar/Footer on Admin Login page, but show on Dashboard? 
  // User asked for "dont expose the admin login on the frontend side".
  // So maybe hide Nav on Admin Login.
  const isLoginPage = location.pathname === '/admin-portal-login';

  return (
    <div className="flex flex-col min-h-screen">
      {!isLoginPage && <Navbar />}
      <main className="flex-grow">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/trainers" element={<Trainers />} />
          <Route path="/pricing" element={<Pricing />} />

          {/* Admin Routes */}
          <Route path="/admin-portal-login" element={<AdminLogin />} />
          <Route
            path="/admin-dashboard"
            element={
              <AdminRoute>
                <AdminDashboard />
              </AdminRoute>
            }
          />
        </Routes>
      </main>
      {!isLoginPage && <Footer />}
    </div>
  );
};

function App() {
  return (
    <GymProvider>
      <Router>
        <ScrollToTop />
        <AppLayout />
      </Router>
    </GymProvider>
  );
}

export default App;
