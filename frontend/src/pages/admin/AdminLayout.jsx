import { useEffect, useState } from 'react';
import { Navigate, Outlet, Link, useNavigate, useLocation } from 'react-router-dom';
import { LayoutDashboard, Package, Settings, Briefcase, Image as ImageIcon, FileText, Users, LogOut } from 'lucide-react';
import './Admin.css';

export default function AdminLayout() {
  const [isAuthenticated, setIsAuthenticated] = useState(null);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const token = localStorage.getItem('adminToken');
    if (token) {
      setIsAuthenticated(true);
    } else {
      setIsAuthenticated(false);
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('adminToken');
    localStorage.removeItem('adminUser');
    navigate('/adminpage/login');
  };

  if (isAuthenticated === null) return <div>Loading...</div>;
  if (isAuthenticated === false) return <Navigate to="/adminpage/login" replace />;

  const navItems = [
    { name: 'Dashboard', path: '/adminpage', icon: <LayoutDashboard size={20} /> },
    { name: 'Products', path: '/adminpage/products', icon: <Package size={20} /> },
    { name: 'Services', path: '/adminpage/services', icon: <Settings size={20} /> },
    { name: 'Projects', path: '/adminpage/projects', icon: <Briefcase size={20} /> },
    { name: 'Gallery', path: '/adminpage/gallery', icon: <ImageIcon size={20} /> },
    { name: 'Tenders', path: '/adminpage/tenders', icon: <FileText size={20} /> },
    { name: 'Clients & Inquiries', path: '/adminpage/clients', icon: <Users size={20} /> },
  ];

  return (
    <div className="admin-layout">
      {/* Sidebar */}
      <aside className="admin-sidebar glass-panel">
        <div className="sidebar-header">
          <h2>VEW Admin</h2>
        </div>
        <nav className="sidebar-nav">
          {navItems.map((item) => (
            <Link 
              key={item.name} 
              to={item.path} 
              className={`nav-item ${location.pathname === item.path ? 'active' : ''}`}
            >
              {item.icon}
              <span>{item.name}</span>
            </Link>
          ))}
        </nav>
        <div className="sidebar-footer">
          <button onClick={handleLogout} className="nav-item text-danger" style={{ background: 'none', border: 'none', width: '100%', textAlign: 'left', cursor: 'pointer' }}>
            <LogOut size={20} />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="admin-main">
        <div className="admin-topbar glass-panel">
          <div>Welcome, VEW Admin</div>
          <Link to="/" target="_blank" className="btn-outline" style={{ padding: '0.5rem 1rem', fontSize: '0.9rem' }}>View Live Site</Link>
        </div>
        <div className="admin-content">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
