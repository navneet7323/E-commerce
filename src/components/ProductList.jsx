import React, { useContext } from 'react';
import { AppContext } from '../context/AppContext';
import { products } from '../data/products';
import { ProductCard } from './ProductCard';

export const ProductList = () => {
  const {
    selectedCategory,
    selectedSubCategory,
    searchQuery,
    setSelectedCategory,
    setSelectedSubCategory,
    setSearchQuery
  } = useContext(AppContext);

  // Filter products based on Context state
  const filteredProducts = products.filter((product) => {
    // 1. Category Filter
    if (selectedCategory !== 'All' && product.category !== selectedCategory) {
      return false;
    }
    // 2. Subcategory Filter
    if (selectedSubCategory !== 'All' && product.subCategory !== selectedSubCategory) {
      return false;
    }
    // 3. Search Query Filter
    if (searchQuery.trim() !== '') {
      const query = searchQuery.toLowerCase();
      const matchTitle = product.title.toLowerCase().includes(query);
      const matchDesc = product.description.toLowerCase().includes(query);
      const matchCat = product.category.toLowerCase().includes(query);
      const matchSubCat = product.subCategory.toLowerCase().includes(query);
      return matchTitle || matchDesc || matchCat || matchSubCat;
    }
    return true;
  });

  const handleResetFilters = () => {
    setSelectedCategory('All');
    setSelectedSubCategory('All');
    setSearchQuery('');
  };

  return (
    <section className="products-section" id="product-section">
      <div className="section-header">
        <h2 className="section-title">
          {selectedCategory === 'All' ? 'ALL PRODUCTS' : `${selectedCategory.toUpperCase()} COLLECTION`}
          {selectedSubCategory !== 'All' && ` - ${selectedSubCategory.toUpperCase()}`}
        </h2>
        <span className="results-count">
          Showing {filteredProducts.length} of {products.length} items
        </span>
      </div>

      {filteredProducts.length === 0 ? (
        <div className="no-products-found">
          <div className="search-empty-illustration">🔍❌</div>
          <h3>No products found!</h3>
          <p>We couldn't find any matches for your current selections.</p>
          <button className="clear-filters-btn" onClick={handleResetFilters}>
            Clear All Filters & Search
          </button>
        </div>
      ) : (
        <div className="products-grid">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </section>
  );
};
