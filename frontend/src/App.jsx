import { useEffect, useMemo, useState } from 'react';
import { api } from './api';
import AdminLogin from './components/AdminLogin';
import ProductCard from './components/ProductCard';
import ProductFormModal from './components/ProductFormModal';

export default function App() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');
  const [view, setView] = useState('products'); // 'products' | 'login'
  const [adminUser, setAdminUser] = useState(() =>
    localStorage.getItem('admin_username')
  );
  const [modalProduct, setModalProduct] = useState(undefined); // undefined=closed, null=new, obj=edit

  const isAdmin = Boolean(adminUser && localStorage.getItem('admin_token'));

  const loadProducts = async () => {
    setLoading(true);
    setError('');
    try {
      const data = await api.getProducts();
      setProducts(Array.isArray(data) ? data : []);
    } catch (err) {
      setError(err.message || 'Unable to load products from the API.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadProducts();
  }, []);

  const handleLoginSuccess = (loginRes) => {
    localStorage.setItem('admin_token', loginRes.token);
    localStorage.setItem('admin_username', loginRes.username);
    setAdminUser(loginRes.username);
    setView('products');
  };

  const handleLogout = () => {
    localStorage.removeItem('admin_token');
    localStorage.removeItem('admin_username');
    setAdminUser(null);
  };

  const handleSaveProduct = async (payload) => {
    if (modalProduct && modalProduct.id) {
      const updated = await api.updateProduct(modalProduct.id, payload);
      setProducts((prev) =>
        prev.map((p) => (p.id === updated.id ? updated : p))
      );
    } else {
      const created = await api.createProduct(payload);
      setProducts((prev) => [created, ...prev]);
    }
    setModalProduct(undefined);
  };

  const handleDeleteProduct = async (product) => {
    if (!window.confirm(`Delete "${product.name}"?`)) return;
    try {
      await api.deleteProduct(product.id);
      setProducts((prev) => prev.filter((p) => p.id !== product.id));
    } catch (err) {
      alert(err.message || 'Failed to delete product.');
    }
  };

  const filteredProducts = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return products;
    return products.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        (p.description && p.description.toLowerCase().includes(q))
    );
  }, [products, search]);

  return (
    <div className="app-shell">
      <header className="navbar">
        <div className="navbar-inner">
          <button
            type="button"
            className="brand"
            onClick={() => setView('products')}
          >
            <span className="brand-dot" />
            <span>ProductHub</span>
          </button>

          <nav className="nav-actions">
            <button
              type="button"
              className={`nav-link ${view === 'products' ? 'active' : ''}`}
              onClick={() => setView('products')}
            >
              Products
            </button>

            {isAdmin ? (
              <>
                <button
                  type="button"
                  className="btn btn-primary btn-sm"
                  onClick={() => setModalProduct(null)}
                >
                  + Add Product
                </button>
                <span className="admin-pill">Admin: {adminUser}</span>
                <button
                  type="button"
                  className="btn btn-secondary btn-sm"
                  onClick={handleLogout}
                >
                  Logout
                </button>
              </>
            ) : (
              <button
                type="button"
                className="btn btn-primary btn-sm"
                onClick={() => setView('login')}
              >
                Admin Login
              </button>
            )}
          </nav>
        </div>
      </header>

      <main className="main-content">
        {view === 'login' ? (
          <AdminLogin
            onLoginSuccess={handleLoginSuccess}
            onCancel={() => setView('products')}
          />
        ) : (
          <section>
            <div className="catalog-header">
              <div>
                <h1>Product Catalog</h1>
                <p className="subtitle">
                  {isAdmin
                    ? 'Admin mode active — add, edit, or delete products.'
                    : 'Browse our featured products. Log in as Admin to manage items.'}
                </p>
              </div>

              <div className="catalog-controls">
                <input
                  type="search"
                  className="search-input"
                  placeholder="Search products..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
                {isAdmin && (
                  <button
                    type="button"
                    className="btn btn-primary"
                    onClick={() => setModalProduct(null)}
                  >
                    + Add Product
                  </button>
                )}
              </div>
            </div>

            {error && (
              <div className="alert error">
                <span>{error}</span>
                <button type="button" className="link-btn" onClick={loadProducts}>
                  Retry
                </button>
              </div>
            )}

            {loading ? (
              <div className="empty-state">Loading products...</div>
            ) : filteredProducts.length === 0 ? (
              <div className="empty-state">
                <p>No products found.</p>
                {isAdmin && (
                  <button
                    type="button"
                    className="btn btn-primary"
                    onClick={() => setModalProduct(null)}
                  >
                    Add your first product
                  </button>
                )}
              </div>
            ) : (
              <div className="product-grid">
                {filteredProducts.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    isAdmin={isAdmin}
                    onEdit={(p) => setModalProduct(p)}
                    onDelete={handleDeleteProduct}
                  />
                ))}
              </div>
            )}
          </section>
        )}
      </main>

      {modalProduct !== undefined && (
        <ProductFormModal
          initialProduct={modalProduct}
          onSave={handleSaveProduct}
          onClose={() => setModalProduct(undefined)}
        />
      )}
    </div>
  );
}
