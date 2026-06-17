import ProductCard from './ProductCard';

export default function ProductList({ products, onAddToCart }) {
  if (products.length === 0) {
    return (
      <div className="product-grid">
        <div className="product-grid-empty">
          <div className="empty-icon">🔎</div>
          <p>No products found</p>
        </div>
      </div>
    );
  }

  return (
    <>
      <div className="results-info">
        <span className="results-count">
          Showing <strong>{products.length}</strong> product{products.length !== 1 ? 's' : ''}
        </span>
      </div>
      <div className="product-grid">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            onAddToCart={onAddToCart}
          />
        ))}
      </div>
    </>
  );
}
