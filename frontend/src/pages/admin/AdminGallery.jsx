import { useState, useEffect } from 'react';
import { Upload, Image as ImageIcon, Trash2 } from 'lucide-react';

export default function AdminGallery() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState('');
  
  // Form State
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('Products');
  const [file, setFile] = useState(null);

  useEffect(() => {
    fetchGallery();
  }, []);

  const fetchGallery = async () => {
    try {
      const res = await fetch('http://localhost:8080/api/gallery.php');
      const data = await res.json();
      if (data.status === 'success') {
        setItems(data.data);
      }
    } catch (err) {
      console.error('Failed to fetch gallery', err);
    } finally {
      setLoading(false);
    }
  };

  const handleUpload = async (e) => {
    e.preventDefault();
    if (!file) {
      setError('Please select a photo to upload');
      return;
    }

    setUploading(true);
    setError('');

    const formData = new FormData();
    formData.append('photo', file);
    formData.append('title', title);
    formData.append('category', category);
    formData.append('type', 'PHOTO');

    try {
      const res = await fetch('http://localhost:8080/api/gallery.php', {
        method: 'POST',
        body: formData
        // Note: Do not set Content-Type header when sending FormData!
      });
      const data = await res.json();
      
      if (data.status === 'success') {
        setTitle('');
        setFile(null);
        e.target.reset(); // Reset file input
        fetchGallery(); // Refresh list
      } else {
        setError(data.error || data.message || 'Failed to upload photo');
      }
    } catch (err) {
      setError('Server error during upload');
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="fade-in-up">
      <div style={{ marginBottom: '2rem' }}>
        <h1 className="heading-lg" style={{ fontSize: '2rem' }}>Gallery Management</h1>
        <p className="text-muted">Upload and manage photos for products and projects.</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '2rem' }}>
        {/* Upload Form */}
        <div className="glass-panel" style={{ padding: '2rem', height: 'fit-content' }}>
          <h2 style={{ marginBottom: '1.5rem', color: 'var(--color-primary)' }}>Upload New Photo</h2>
          
          {error && <div style={{ background: '#fee2e2', color: '#b91c1c', padding: '1rem', borderRadius: '8px', marginBottom: '1rem' }}>{error}</div>}

          <form onSubmit={handleUpload} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            <div>
              <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500 }}>Photo Title</label>
              <input 
                type="text" 
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g., Solar Blinker Installation" 
                required 
                style={{ width: '100%', padding: '0.75rem 1rem', borderRadius: '8px', border: '1px solid var(--glass-border)' }} 
              />
            </div>

            <div>
              <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500 }}>Category</label>
              <select 
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                style={{ width: '100%', padding: '0.75rem 1rem', borderRadius: '8px', border: '1px solid var(--glass-border)' }}
              >
                <option value="Products">Products</option>
                <option value="Projects">Projects</option>
                <option value="Events">Events</option>
                <option value="General">General</option>
              </select>
            </div>

            <div>
              <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500 }}>Select Image File</label>
              <input 
                type="file" 
                accept="image/*"
                onChange={(e) => setFile(e.target.files[0])}
                required 
                style={{ width: '100%', padding: '0.75rem 1rem', borderRadius: '8px', border: '1px solid var(--glass-border)', background: 'rgba(255,255,255,0.5)' }} 
              />
            </div>

            <button type="submit" className="btn-primary" disabled={uploading}>
              <Upload size={18} style={{ marginRight: '8px' }} />
              {uploading ? 'Uploading...' : 'Upload Photo'}
            </button>
          </form>
        </div>

        {/* Gallery Grid */}
        <div className="glass-panel" style={{ padding: '2rem' }}>
          <h2 style={{ marginBottom: '1.5rem', color: 'var(--color-primary)' }}>Uploaded Media</h2>
          
          {loading ? (
            <p>Loading gallery items...</p>
          ) : items.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '3rem', color: 'var(--color-text-muted)' }}>
              <ImageIcon size={48} style={{ opacity: 0.2, marginBottom: '1rem' }} />
              <p>No photos uploaded yet.</p>
            </div>
          ) : (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(150px, 1fr))', gap: '1rem' }}>
              {items.map(item => (
                <div key={item.id} style={{ position: 'relative', borderRadius: '8px', overflow: 'hidden', border: '1px solid var(--glass-border)' }}>
                  <img src={item.url} alt={item.title} style={{ width: '100%', height: '150px', objectFit: 'cover', display: 'block' }} />
                  <div style={{ padding: '0.5rem', background: 'var(--color-bg-light)', fontSize: '0.85rem' }}>
                    <div style={{ fontWeight: 600, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{item.title}</div>
                    <div style={{ color: 'var(--color-text-muted)' }}>{item.category}</div>
                  </div>
                  {/* Note: Delete functionality can be wired up later */}
                  <button style={{ position: 'absolute', top: '0.5rem', right: '0.5rem', background: '#dc2626', color: 'white', border: 'none', borderRadius: '4px', padding: '0.25rem', cursor: 'pointer' }}>
                    <Trash2 size={14} />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
