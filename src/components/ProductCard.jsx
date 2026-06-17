import { useState } from 'react';

export default function ProductCard({ product, onAddToCart }) {
  const [added, setAdded] = useState(false);

  const handleAdd = () => {
    onAddToCart(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 600);
  };

  const badgeClass = `product-category-badge badge-${product.category.toLowerCase()}`;

  return (
    <article className="product-card">
      <div className="product-card-image">
        <img src={product.image} alt={product.name} loading="lazy" />
        <span className={badgeClass}>{product.category}</span>
      </div>
      <div className="product-card-body">
        <h3 className="product-card-name">{product.name}</h3>
        <p className="product-card-desc">{product.description}</p>
        <div className="product-card-footer">
          <div className="product-card-price">
            ₹{product.price} <span>/ unit</span>
          </div>
          <button
            id={`add-btn-${product.id}`}
            className={`add-to-cart-btn ${added ? 'added' : ''}`}
            onClick={handleAdd}
          >
            {added ? '✓ Added' : '+ Add'}
          </button>
        </div>
      </div>
    </article>
  );
}
