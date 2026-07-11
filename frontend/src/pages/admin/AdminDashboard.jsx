import { Link } from 'react-router-dom';
import { Package, Briefcase, FileText, Users } from 'lucide-react';
import './Admin.css';

export default function AdminDashboard() {
  return (
    <div className="fade-in-up">
      <div style={{ marginBottom: '2rem' }}>
        <h1 className="heading-lg" style={{ fontSize: '2rem' }}>Dashboard Overview</h1>
        <p className="text-muted">Manage your website content here.</p>
      </div>

      <div className="stats-grid">
        <div className="stat-card glass-panel hover-lift">
          <div className="stat-icon-wrapper" style={{ background: 'rgba(0, 82, 255, 0.1)', color: 'var(--color-secondary)' }}>
            <Package size={24} />
          </div>
          <div className="stat-details">
            <h3>0</h3>
            <p>Total Products</p>
          </div>
        </div>
        
        <div className="stat-card glass-panel hover-lift">
          <div className="stat-icon-wrapper" style={{ background: 'rgba(16, 185, 129, 0.1)', color: '#10b981' }}>
            <Briefcase size={24} />
          </div>
          <div className="stat-details">
            <h3>0</h3>
            <p>Total Projects</p>
          </div>
        </div>

        <div className="stat-card glass-panel hover-lift">
          <div className="stat-icon-wrapper" style={{ background: 'rgba(245, 158, 11, 0.1)', color: '#f59e0b' }}>
            <FileText size={24} />
          </div>
          <div className="stat-details">
            <h3>0</h3>
            <p>Active Tenders</p>
          </div>
        </div>

        <div className="stat-card glass-panel hover-lift">
          <div className="stat-icon-wrapper" style={{ background: 'rgba(239, 68, 68, 0.1)', color: '#ef4444' }}>
            <Users size={24} />
          </div>
          <div className="stat-details">
            <h3>0</h3>
            <p>Inquiries</p>
          </div>
        </div>
      </div>

      <div className="quick-actions glass-panel" style={{ marginTop: '3rem', padding: '2rem' }}>
        <h2 style={{ marginBottom: '1.5rem', color: 'var(--color-primary)' }}>Quick Actions</h2>
        <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
          <Link to="/adminpage/products" className="btn-primary" style={{ textDecoration: 'none' }}>Add New Product</Link>
          <Link to="/adminpage/gallery" className="btn-outline" style={{ textDecoration: 'none' }}>Upload Gallery Media</Link>
          <Link to="/adminpage/clients" className="btn-outline" style={{ textDecoration: 'none' }}>View Inquiries</Link>
        </div>
      </div>
    </div>
  );
}
