import React, { createContext, useState } from "react";

export const AppContext = createContext();

export const AppProvider = ({ children }) => {
  // Authentication State
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState(null);

  // Cart State
  const [cartItems, setCartItems] = useState([]);

  // Filter and Search State
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedSubCategory, setSelectedSubCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  // Drawers and Modal Visibility States
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isAuthOpen, setIsAuthOpen] = useState(false);

  // Orders History State
  const [orders, setOrders] = useState([]);
  const [isOrdersOpen, setIsOrdersOpen] = useState(false);

  // Address and Checkout Form State
  const [shippingAddress, setShippingAddress] = useState({
    fullName: "",
    phone: "",
    street: "",
    city: "",
    zipCode: "",
  });

  const login = (email, name = "Jane Doe") => {
    setIsLoggedIn(true);
    setUser({ name, email });
    setIsAuthOpen(false);
  };

  const logout = () => {
    setIsLoggedIn(false);
    setUser(null);
    setCartItems([]);
    setOrders([]);
    setIsOrdersOpen(false);
    setShippingAddress({
      fullName: "",
      phone: "",
      street: "",
      city: "",
      zipCode: "",
    });
  };

  const addToCart = (product) => {
    setCartItems((prevItems) => {
      const existingItem = prevItems.find((item) => item.id === product.id);
      if (existingItem) {
        return prevItems.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        );
      }
      return [...prevItems, { ...product, quantity: 1 }];
    });
  };

  const removeFromCart = (productId) => {
    setCartItems((prevItems) =>
      prevItems.filter((item) => item.id !== productId),
    );
  };

  const updateQuantity = (productId, newQty) => {
    if (newQty <= 0) {
      removeFromCart(productId);
      return;
    }
    setCartItems((prevItems) =>
      prevItems.map((item) =>
        item.id === productId ? { ...item, quantity: newQty } : item,
      ),
    );
  };

  const clearCart = () => {
    setCartItems([]);
  };

  const selectCategory = (category) => {
    setSelectedCategory(category);
    setSelectedSubCategory("All");
    setSearchQuery("");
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
        setIsOrdersOpen,
        shippingAddress,
        setShippingAddress,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};
