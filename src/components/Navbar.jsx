import React, { useContext, useState } from 'react';
import { AppContext } from '../context/AppContext';

export const Navbar = () => {
  const {
    cartItems,
    isLoggedIn,
    user,
    logout,
    selectedCategory,
    setSelectedCategory,
    setSelectedSubCategory,
    searchQuery,
    setSearchQuery,
    setIsCartOpen,
    setIsAuthOpen,
    setIsOrdersOpen
  } = useContext(AppContext);

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [profileDropdownOpen, setProfileDropdownOpen] = useState(false);

  const categories = [
    {
      name: 'Men',
      subs: ['Casual', 'Ethnic', 'Activewear', 'Eyewear']
    },
    {
      name: 'Women',
      subs: ['Casual', 'Ethnic', 'Activewear', 'Sleepwear', 'Eyewear']
    },
    {
      name: 'Kids',
      subs: ['Daily Wear', 'Activewear']
    },
    {
      name: 'Home',
      subs: ['Daily Wear', 'Casual']
    },
    {
      name: 'Beauty',
      subs: ['Daily Wear']
    }
  ];

  const cartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  const handleCategoryClick = (catName) => {
    setSelectedCategory(catName);
    setMobileMenuOpen(false);
  };

  const handleSubCategoryClick = (catName, subName) => {
    setSelectedCategory(catName);
    setSelectedSubCategory(subName);
    setMobileMenuOpen(false);
  };

  const handleSearchChange = (e) => {
    setSearchQuery(e.target.value);
  };

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  return (
    <header className="navbar-container">
      <div className="navbar-wrapper">
        {/* Mobile Hamburger Menu Toggle */}
        <button 
          className="mobile-menu-toggle" 
          onClick={toggleMobileMenu}
          aria-label="Toggle Navigation Menu"
        >
          <span className={`bar ${mobileMenuOpen ? 'open' : ''}`}></span>
          <span className={`bar ${mobileMenuOpen ? 'open' : ''}`}></span>
          <span className={`bar ${mobileMenuOpen ? 'open' : ''}`}></span>
        </button>

        {/* Logo Section */}
        <div className="logo-section" onClick={() => setSelectedCategory('All')}>
          <div className="myntra-logo">
            <span className="logo-m">S</span>
            <span className="logo-text">hopPulse</span>
          </div>
        </div>

        {/* Navigation Categories */}
        <nav className={`nav-menu ${mobileMenuOpen ? 'mobile-open' : ''}`}>
          <div className="mobile-menu-header">
            <h3>Categories</h3>
            <button className="close-btn" onClick={() => setMobileMenuOpen(false)}>&times;</button>
          </div>
          <ul className="nav-list">
            {categories.map((cat) => (
              <li 
                key={cat.name} 
                className={`nav-item dropdown ${selectedCategory === cat.name ? 'active' : ''}`}
              >
                <button 
                  className="nav-link"
                  onClick={() => handleCategoryClick(cat.name)}
                >
                  {cat.name}
                </button>
                {/* Hover Dropdown */}
                <div className="dropdown-menu">
                  <div className="dropdown-grid">
                    <div className="dropdown-column">
                      <h4 onClick={() => handleCategoryClick(cat.name)} className="dropdown-header">
                        Shop {cat.name}
                      </h4>
                      <ul>
                        {cat.subs.map((sub) => (
                          <li key={sub}>
                            <button
                              onClick={() => handleSubCategoryClick(cat.name, sub)}
                              className="dropdown-link"
                            >
                              {sub}
                            </button>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </li>
            ))}
            <li className="nav-item mobile-only">
              {isLoggedIn ? (
                <button onClick={logout} className="nav-link logout-btn-mobile">Logout ({user.name})</button>
              ) : (
                <button onClick={() => setIsAuthOpen(true)} className="nav-link login-btn-mobile">Login / Signup</button>
              )}
            </li>
          </ul>
        </nav>

        {/* Search Bar Section */}
        <div className="search-section">
          <div className="search-bar-wrapper">
            <span className="search-icon">🔍</span>
            <input
              type="text"
              placeholder="Search for products, brands and more"
              value={searchQuery}
              onChange={handleSearchChange}
              className="search-input"
            />
            {searchQuery && (
              <button className="search-clear-btn" onClick={() => setSearchQuery('')}>&times;</button>
            )}
          </div>
        </div>

        {/* Action Buttons Section (Profile, Cart) */}
        <div className="actions-section">
          {/* Profile Dropdown */}
          <div 
            className="action-item profile-dropdown-container"
            onMouseEnter={() => setProfileDropdownOpen(true)}
            onMouseLeave={() => setProfileDropdownOpen(false)}
          >
            <div className="action-trigger">
              <span className="action-icon">👤</span>
              <span className="action-label">Profile</span>
            </div>
            {profileDropdownOpen && (
              <div className="profile-dropdown">
                {isLoggedIn ? (
                  <div className="user-info-box">
                    <p className="welcome-msg">Welcome, {user.name}!</p>
                    <p className="user-email">{user.email}</p>
                    <hr />
                    <button className="dropdown-action-btn" onClick={() => setIsOrdersOpen(true)}>Orders</button>
                    <button className="dropdown-action-btn logout" onClick={logout}>
                      Logout
                    </button>
                  </div>
                ) : (
                  <div className="user-info-box">
                    <p className="welcome-msg">Welcome</p>
                    <p className="sub-msg">To access account and manage orders</p>
                    <button className="login-signup-btn" onClick={() => setIsAuthOpen(true)}>
                      LOGIN / SIGNUP
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Cart Section */}
          <div className="action-item" onClick={() => setIsCartOpen(true)}>
            <div className="action-trigger cart-trigger">
              <div className="icon-badge-wrapper">
                <span className="action-icon">🛒</span>
                {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
              </div>
              <span className="action-label">Bag</span>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};
