import React, { useContext } from 'react';
import { AppContext } from '../context/AppContext';

export const CategoryFilters = () => {
  const {
    selectedCategory,
    setSelectedCategory,
    selectedSubCategory,
    setSelectedSubCategory
  } = useContext(AppContext);

  const mainCategories = [
    {
      name: 'Men',
      image: 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?w=400&auto=format&fit=crop&q=80'
    },
    {
      name: 'Women',
      image: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=400&auto=format&fit=crop&q=80'
    },
    {
      name: 'Kids',
      image: 'https://images.unsplash.com/photo-1503919545889-aef636e10ad4?w=400&auto=format&fit=crop&q=80'
    },
    {
      name: 'Home',
      image: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?w=400&auto=format&fit=crop&q=80'
    },
    {
      name: 'Beauty',
      image: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=400&auto=format&fit=crop&q=80'
    }
  ];

  const subCategories = [
    { name: 'Casual', icon: '👕' },
    { name: 'Ethnic', icon: '🥻' },
    { name: 'Daily Wear', icon: '🧦' },
    { name: 'Sleepwear', icon: '🛌' },
    { name: 'Activewear', icon: '🏃' },
    { name: 'Eyewear', icon: '🕶️' }
  ];

  const handleMainCategoryClick = (categoryName) => {
    if (selectedCategory === categoryName) {
      setSelectedCategory('All');
    } else {
      setSelectedCategory(categoryName);
    }
  };

  const handleSubCategoryClick = (subName) => {
    if (selectedSubCategory === subName) {
      setSelectedSubCategory('All');
    } else {
      setSelectedSubCategory(subName);
    }
  };

  return (
    <section className="category-section-container">
      {/* Shop By Category Visual Grid */}
      <div className="section-block">
        <h2 className="section-title">SHOP BY CATEGORY</h2>
        <div className="category-grid">
          {mainCategories.map((cat) => (
            <div
              key={cat.name}
              className={`category-card ${selectedCategory === cat.name ? 'active' : ''}`}
              onClick={() => handleMainCategoryClick(cat.name)}
            >
              <div className="category-img-wrapper">
                <img src={cat.image} alt={cat.name} className="category-img" loading="lazy" />
              </div>
              <div className="category-overlay">
                <h3>{cat.name}</h3>
                <span className="shop-label">Shop Now</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Trending Styles (Subcategories) Row */}
      <div className="section-block">
        <h2 className="section-title">TRENDING STYLES</h2>
        <div className="trending-row-wrapper">
          <div className="trending-row">
            <button
              className={`trending-pill ${selectedSubCategory === 'All' ? 'active' : ''}`}
              onClick={() => setSelectedSubCategory('All')}
            >
              🔥 All Styles
            </button>
            {subCategories.map((sub) => (
              <button
                key={sub.name}
                className={`trending-pill ${selectedSubCategory === sub.name ? 'active' : ''}`}
                onClick={() => handleSubCategoryClick(sub.name)}
              >
                <span className="pill-icon">{sub.icon}</span> {sub.name}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
