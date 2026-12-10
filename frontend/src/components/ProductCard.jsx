const FALLBACK_IMAGE = '/demo-images/headphones.svg';

export default function ProductCard({ product, isAdmin, onEdit, onDelete }) {
  const formattedPrice = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(product.price);

  return (
    <article className="product-card">
      <div className="product-image-wrap">
        <img
          src={product.imageUrl || FALLBACK_IMAGE}
          alt={product.name}
          className="product-image"
          onError={(e) => {
            if (e.currentTarget.src !== window.location.origin + FALLBACK_IMAGE) {
              e.currentTarget.src = FALLBACK_IMAGE;
            }
          }}
        />
      </div>

      <div className="product-body">
        <div className="product-top">
          <h3 className="product-title">{product.name}</h3>
          <span className="product-price">{formattedPrice}</span>
        </div>

        {product.description && (
          <p className="product-description">{product.description}</p>
        )}

        {isAdmin && (
          <div className="product-actions">
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={() => onEdit(product)}
            >
              Edit
            </button>
            <button
              type="button"
              className="btn btn-danger btn-sm"
              onClick={() => onDelete(product)}
            >
              Delete
            </button>
          </div>
        )}
      </div>
    </article>
  );
}
