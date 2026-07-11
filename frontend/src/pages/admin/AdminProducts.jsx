import { useState, useEffect } from 'react';
import { Plus, Package, Edit, Trash2, FolderPlus } from 'lucide-react';

export default function AdminProducts() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [addingCategory, setAddingCategory] = useState(false);
  
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  
  // Form State
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [features, setFeatures] = useState('');
  const [categoryId, setCategoryId] = useState('');
  
  const [newCategoryName, setNewCategoryName] = useState('');

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [prodRes, catRes] = await Promise.all([
        fetch('http://localhost:8080/api/products.php'),
        fetch('http://localhost:8080/api/products.php?action=categories')
      ]);
      const prodData = await prodRes.json();
      const catData = await catRes.json();
      
      if (prodData.status === 'success') setProducts(prodData.data);
      if (catData.status === 'success') {
        setCategories(catData.data);
        if (catData.data.length > 0 && !categoryId) setCategoryId(catData.data[0].id);
      }
    } catch (err) {
      console.error('Failed to fetch data', err);
    } finally {
      setLoading(false);
    }
  };

  const handleAddCategory = async (e) => {
    e.preventDefault();
    if (!newCategoryName.trim()) return;
    
    setAddingCategory(true);
    setError('');
    setSuccess('');

    try {
      const res = await fetch('http://localhost:8080/api/products.php?action=category', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: newCategoryName })
      });
      const data = await res.json();
      
      if (data.status === 'success') {
        setSuccess(`Category "${newCategoryName}" created!`);
        setNewCategoryName('');
        fetchData(); // Refresh list to get new category
      } else {
        setError(data.error || data.message || 'Failed to add category');
      }
    } catch (err) {
      setError('Server error during category submission');
    } finally {
      setAddingCategory(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!categoryId) {
      setError('You must create a Product Category first.');
      return;
    }

    setSubmitting(true);
    setError('');
    setSuccess('');

    try {
      const res = await fetch('http://localhost:8080/api/products.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, description, features, category_id: categoryId })
      });
      const data = await res.json();
      
      if (data.status === 'success') {
        setSuccess('Product added successfully!');
        setName('');
        setDescription('');
        setFeatures('');
        fetchData(); // Refresh list
      } else {
        setError(data.error || data.message || 'Failed to add product');
      }
    } catch (err) {
      setError('Server error during submission');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="fade-in-up">
      <div style={{ marginBottom: '2rem' }}>
        <h1 className="heading-lg" style={{ fontSize: '2rem' }}>Products Management</h1>
        <p className="text-muted">Add, edit, or remove products from your catalogue.</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '2rem' }}>
        
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          {/* Add Category Form */}
          <div className="glass-panel" style={{ padding: '2rem', height: 'fit-content' }}>
            <h3 style={{ marginBottom: '1rem', color: 'var(--color-primary)', fontSize: '1.2rem' }}>Quick Add Category</h3>
            <form onSubmit={handleAddCategory} style={{ display: 'flex', gap: '0.5rem' }}>
              <input 
                type="text" 
                value={newCategoryName}
                onChange={(e) => setNewCategoryName(e.target.value)}
                placeholder="New Category Name" 
                required 
                style={{ flex: 1, padding: '0.75rem', borderRadius: '8px', border: '1px solid var(--glass-border)' }} 
              />
              <button type="submit" className="btn-primary" disabled={addingCategory} style={{ padding: '0.75rem' }}>
                <FolderPlus size={18} />
              </button>
            </form>
          </div>

          {/* Add Product Form */}
          <div className="glass-panel" style={{ padding: '2rem', height: 'fit-content' }}>
            <h2 style={{ marginBottom: '1.5rem', color: 'var(--color-primary)' }}>Add New Product</h2>
            
            {error && <div style={{ background: '#fee2e2', color: '#b91c1c', padding: '1rem', borderRadius: '8px', marginBottom: '1rem' }}>{error}</div>}
            {success && <div style={{ background: '#dcfce7', color: '#166534', padding: '1rem', borderRadius: '8px', marginBottom: '1rem' }}>{success}</div>}
            
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              <div>
                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500 }}>Product Name</label>
                <input 
                  type="text" 
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g., Expandable Barricade" 
                  required 
                  style={{ width: '100%', padding: '0.75rem 1rem', borderRadius: '8px', border: '1px solid var(--glass-border)' }} 
                />
              </div>

              <div>
                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500 }}>Category</label>
                <select 
                  value={categoryId}
                  onChange={(e) => setCategoryId(e.target.value)}
                  style={{ width: '100%', padding: '0.75rem 1rem', borderRadius: '8px', border: '1px solid var(--glass-border)' }}
                  required
                >
                  {categories.length === 0 ? <option value="">No categories available</option> : null}
                  {categories.map(cat => (
                    <option key={cat.id} value={cat.id}>{cat.name}</option>
                  ))}
                </select>
              </div>

              <div>
                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500 }}>Description</label>
                <textarea 
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Brief description of the product..." 
                  rows={3}
                  style={{ width: '100%', padding: '0.75rem 1rem', borderRadius: '8px', border: '1px solid var(--glass-border)' }} 
                ></textarea>
              </div>
              
              <div>
                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500 }}>Features (Optional)</label>
                <textarea 
                  value={features}
                  onChange={(e) => setFeatures(e.target.value)}
                  placeholder="List features separated by commas..." 
                  rows={2}
                  style={{ width: '100%', padding: '0.75rem 1rem', borderRadius: '8px', border: '1px solid var(--glass-border)' }} 
                ></textarea>
              </div>

              <button type="submit" className="btn-primary" disabled={submitting || categories.length === 0}>
                <Plus size={18} style={{ marginRight: '8px' }} />
                {submitting ? 'Adding...' : 'Add Product'}
              </button>
            </form>
          </div>
        </div>

        {/* Product List */}
        <div className="glass-panel" style={{ padding: '2rem' }}>
          <h2 style={{ marginBottom: '1.5rem', color: 'var(--color-primary)' }}>Product Inventory</h2>
          
          {loading ? (
            <p>Loading products...</p>
          ) : products.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '3rem', color: 'var(--color-text-muted)' }}>
              <Package size={48} style={{ opacity: 0.2, marginBottom: '1rem' }} />
              <p>No products in inventory.</p>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {products.map(product => (
                <div key={product.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1rem', background: 'var(--color-bg-light)', borderRadius: '8px', border: '1px solid var(--glass-border)' }}>
                  <div>
                    <h4 style={{ margin: 0, fontSize: '1.1rem' }}>{product.name}</h4>
                    <span style={{ fontSize: '0.85rem', color: 'var(--color-secondary)' }}>{product.category_name || 'Uncategorized'}</span>
                    <p style={{ margin: '0.5rem 0 0 0', fontSize: '0.9rem', color: 'var(--color-text-muted)' }}>{product.description}</p>
                  </div>
                  <div style={{ display: 'flex', gap: '0.5rem' }}>
                    <button style={{ background: 'transparent', border: 'none', color: 'var(--color-primary)', cursor: 'pointer' }} title="Edit"><Edit size={18} /></button>
                    <button style={{ background: 'transparent', border: 'none', color: '#dc2626', cursor: 'pointer' }} title="Delete"><Trash2 size={18} /></button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
