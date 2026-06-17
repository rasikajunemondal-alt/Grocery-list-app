const categories = ['All', 'Fruits', 'Vegetables', 'Dairy', 'Snacks'];

export default function Filter({ activeCategory, onCategoryChange, sortOrder, onSortChange }) {
  return (
    <>
      <div className="filter-group">
        {categories.map((cat) => (
          <button
            key={cat}
            id={`filter-${cat.toLowerCase()}`}
            className={`filter-chip ${activeCategory === cat ? 'active' : ''}`}
            onClick={() => onCategoryChange(cat)}
          >
            {cat === 'All' && '🏷️ '}
            {cat === 'Fruits' && '🍎 '}
            {cat === 'Vegetables' && '🥦 '}
            {cat === 'Dairy' && '🧀 '}
            {cat === 'Snacks' && '🍪 '}
            {cat}
          </button>
        ))}
      </div>
      <div className="sort-select-wrapper">
        <select
          id="sort-select"
          className="sort-select"
          value={sortOrder}
          onChange={(e) => onSortChange(e.target.value)}
          aria-label="Sort products"
        >
          <option value="default">Sort by</option>
          <option value="low-to-high">Price: Low → High</option>
          <option value="high-to-low">Price: High → Low</option>
        </select>
      </div>
    </>
  );
}
