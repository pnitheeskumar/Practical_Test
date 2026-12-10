import { useState } from 'react';
import { DEMO_IMAGES } from '../api';

export default function ProductFormModal({ initialProduct, onSave, onClose }) {
  const isEditing = Boolean(initialProduct);
  const [name, setName] = useState(initialProduct?.name || '');
  const [price, setPrice] = useState(initialProduct?.price?.toString() || '');
  const [imageUrl, setImageUrl] = useState(
    initialProduct?.imageUrl || DEMO_IMAGES[0].url
  );
  const [description, setDescription] = useState(initialProduct?.description || '');
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    const parsedPrice = parseFloat(price);
    if (Number.isNaN(parsedPrice) || parsedPrice <= 0) {
      setError('Please enter a valid price greater than 0.');
      return;
    }

    setSaving(true);
    try {
      await onSave({
        name: name.trim(),
        price: parsedPrice,
        imageUrl: imageUrl.trim() || DEMO_IMAGES[0].url,
        description: description.trim() || null,
      });
    } catch (err) {
      setError(err.message || 'Failed to save product.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>{isEditing ? 'Edit Product' : 'Add New Product'}</h2>
          <button type="button" className="icon-close" onClick={onClose} aria-label="Close">
            ×
          </button>
        </div>

        {error && <div className="alert error">{error}</div>}

        <form onSubmit={handleSubmit} className="form-stack">
          <div className="form-group">
            <label htmlFor="product-name">Product Name *</label>
            <input
              id="product-name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Wireless Noise-Canceling Headphones"
              required
              maxLength={150}
            />
          </div>

          <div className="form-group">
            <label htmlFor="product-price">Price (USD) *</label>
            <input
              id="product-price"
              type="number"
              step="0.01"
              min="0.01"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              placeholder="e.g. 99.99"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="product-image">Product Image URL</label>
            <input
              id="product-image"
              type="text"
              value={imageUrl}
              onChange={(e) => setImageUrl(e.target.value)}
              placeholder="/demo-images/headphones.svg or https://..."
            />
          </div>

          <div className="form-group">
            <label>Or Choose a Demo Image</label>
            <div className="demo-image-picker">
              {DEMO_IMAGES.map((img) => (
                <button
                  key={img.url}
                  type="button"
                  className={`demo-thumb-btn ${imageUrl === img.url ? 'selected' : ''}`}
                  onClick={() => setImageUrl(img.url)}
                  title={img.label}
                >
                  <img src={img.url} alt={img.label} />
                  <span>{img.label}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="product-desc">Description (optional)</label>
            <textarea
              id="product-desc"
              rows={2}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Short product summary..."
              maxLength={500}
            />
          </div>

          <div className="form-actions">
            <button type="button" className="btn btn-secondary" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary" disabled={saving}>
              {saving ? 'Saving...' : isEditing ? 'Update Product' : 'Create Product'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
