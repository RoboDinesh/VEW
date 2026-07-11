import { BrowserRouter as Router, Routes, Route, Outlet } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';

// Pages
import Home from './pages/Home';
import About from './pages/About';
import Products from './pages/Products';
import Services from './pages/Services';
import Projects from './pages/Projects';
import Gallery from './pages/Gallery';
import Tenders from './pages/Tenders';
import Clients from './pages/Clients';
import Contact from './pages/Contact';

// Admin Pages
import AdminLogin from './pages/admin/AdminLogin';
import AdminLayout from './pages/admin/AdminLayout';
import AdminDashboard from './pages/admin/AdminDashboard';
import AdminGallery from './pages/admin/AdminGallery';
import AdminProducts from './pages/admin/AdminProducts';

// Layout wrapper for public pages to include Navbar and Footer
const PublicLayout = () => {
  return (
    <>
      <Navbar />
      <Outlet />
      <Footer />
    </>
  );
};

function App() {
  return (
    <Router>
      <Routes>
        {/* Public Routes */}
        <Route element={<PublicLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/products" element={<Products />} />
          <Route path="/services" element={<Services />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/tenders" element={<Tenders />} />
          <Route path="/clients" element={<Clients />} />
          <Route path="/contact" element={<Contact />} />
        </Route>

        {/* Admin Routes */}
        <Route path="/adminpage/login" element={<AdminLogin />} />
        <Route path="/adminpage" element={<AdminLayout />}>
          <Route index element={<AdminDashboard />} />
          {/* Placeholder for CRUD components */}
          <Route path="products" element={<AdminProducts />} />
          <Route path="services" element={<div className="glass-panel" style={{padding: '2rem'}}><h2>Services Management</h2><p>CRUD interface coming soon.</p></div>} />
          <Route path="projects" element={<div className="glass-panel" style={{padding: '2rem'}}><h2>Projects Management</h2><p>CRUD interface coming soon.</p></div>} />
          <Route path="gallery" element={<AdminGallery />} />
          <Route path="tenders" element={<div className="glass-panel" style={{padding: '2rem'}}><h2>Tenders Management</h2><p>CRUD interface coming soon.</p></div>} />
          <Route path="clients" element={<div className="glass-panel" style={{padding: '2rem'}}><h2>Clients & Inquiries Management</h2><p>CRUD interface coming soon.</p></div>} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
