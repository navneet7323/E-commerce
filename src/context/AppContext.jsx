import React, { createContext, useState, useEffect } from 'react';

export const AppContext = createContext();

export const AppProvider = ({ children }) => {
  // Authentication State
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState(null);

  // Cart State
  const [cartItems, setCartItems] = useState([]);

  // Filter and Search State
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedSubCategory, setSelectedSubCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  // Cart Drawer open/close state
  const [isCartOpen, setIsCartOpen] = useState(false);
  // Auth Modal open/close state
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  // Orders History state
  const [orders, setOrders] = useState([]);
  const [isOrdersOpen, setIsOrdersOpen] = useState(false);

  // Simulate persistent login state if needed, let's keep it simple
  const login = (email, name = 'Jane Doe') => {
    setIsLoggedIn(true);
    setUser({ name, email });
    setIsAuthOpen(false);
  };

  const logout = () => {
    setIsLoggedIn(false);
    setUser(null);
    setCartItems([]); // Optional: clear cart on logout
    setOrders([]); // Clear order history on logout
    setIsOrdersOpen(false);
  };

  // Cart actions
  const addToCart = (product) => {
    setCartItems((prevItems) => {
      const existingItem = prevItems.find((item) => item.id === product.id);
      if (existingItem) {
        return prevItems.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prevItems, { ...product, quantity: 1 }];
    });
  };

  const removeFromCart = (productId) => {
    setCartItems((prevItems) => prevItems.filter((item) => item.id !== productId));
  };

  const updateQuantity = (productId, newQty) => {
    if (newQty <= 0) {
      removeFromCart(productId);
      return;
    }
    setCartItems((prevItems) =>
      prevItems.map((item) =>
        item.id === productId ? { ...item, quantity: newQty } : item
      )
    );
  };

  const clearCart = () => {
    setCartItems([]);
  };

  // Filter setters
  const selectCategory = (category) => {
    setSelectedCategory(category);
    setSelectedSubCategory('All'); // Reset subcategory filter when main category changes
    setSearchQuery(''); // Reset search when clicking direct categories
  };

  const selectSubCategory = (subCategory) => {
    setSelectedSubCategory(subCategory);
  };

  return (
    <AppContext.Provider
      value={{
        isLoggedIn,
        user,
        login,
        logout,
        cartItems,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        selectedCategory,
        setSelectedCategory: selectCategory,
        selectedSubCategory,
        setSelectedSubCategory: selectSubCategory,
        searchQuery,
        setSearchQuery,
        isCartOpen,
        setIsCartOpen,
        isAuthOpen,
        setIsAuthOpen,
        orders,
        setOrders,
        isOrdersOpen,
        setIsOrdersOpen
      }}
    >
      {children}
    </AppContext.Provider>
  );
};
