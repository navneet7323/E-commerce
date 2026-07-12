import React from 'react';
import './App.css';
import { AppProvider } from './context/AppContext';
import { Navbar } from './components/Navbar';
import { HeroBanner } from './components/HeroBanner';
import { CategoryFilters } from './components/CategoryFilters';
import { ProductList } from './components/ProductList';
import { CartDrawer } from './components/CartDrawer';
import { AuthModal } from './components/AuthModal';
import { Footer } from './components/Footer';
import { OrdersModal } from './components/OrdersModal';

function AppContent() {
  return (
    <div className="app-container">
      {/* Navbar */}
      <Navbar />

      {/* Main Content Area */}
      <main className="main-content">
        {/* Carousel Promotional Hero Banner */}
        <HeroBanner />

        {/* Categories Section & Trending Subcategories */}
        <CategoryFilters />

        {/* Responsive Product Listing Grid */}
        <ProductList />
      </main>

      {/* Slide-out Shopping Cart Drawer */}
      <CartDrawer />

      {/* Simulated Login/Registration Modal */}
      <AuthModal />

      {/* Simulated Orders History Modal */}
      <OrdersModal />

      {/* Multi-column Footer */}
      <Footer />
    </div>
  );
}

function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}

export default App;
