import React, { useContext } from "react";
import { AppContext } from "../context/AppContext";

export const CartDrawer = () => {
  const {
    isCartOpen,
    setIsCartOpen,
    cartItems,
    updateQuantity,
    removeFromCart,
    isLoggedIn,
    setIsAuthOpen,
    clearCart,
    setOrders,
  } = useContext(AppContext);

  if (!isCartOpen) return null;

  // Calculators
  const totalMRP = cartItems.reduce(
    (acc, item) => acc + item.originalPrice * item.quantity,
    0,
  );
  const totalDiscount = cartItems.reduce(
    (acc, item) => acc + (item.originalPrice - item.price) * item.quantity,
    0,
  );
  const subtotal = totalMRP - totalDiscount;

  // Free convenience fee for orders over Rs. 1000, else Rs. 99
  const convenienceFee = subtotal > 1000 || subtotal === 0 ? 0 : 99;
  const totalAmount = subtotal + convenienceFee;

  const handlePlaceOrder = () => {
    if (!isLoggedIn) {
      setIsCartOpen(false);
      setIsAuthOpen(true);
      return;
    }

    const newOrder = {
      id: "SP-" + Math.floor(100000 + Math.random() * 900000),
      date: new Date().toLocaleDateString("en-IN", {
        day: "numeric",
        month: "short",
        year: "numeric",
      }),
      items: [...cartItems],
      amount: totalAmount,
    };
    setOrders((prev) => [newOrder, ...prev]);

    // Order successful simulation
    alert(
      "🎉 Order Placed Successfully!\n\nThank you for shopping with ShopPulse. Your order has been registered and will be shipped soon.",
    );
    clearCart();
    setIsCartOpen(false);
  };

  return (
    <div className="cart-drawer-overlay" onClick={() => setIsCartOpen(false)}>
      <div className="cart-drawer" onClick={(e) => e.stopPropagation()}>
        {/* Header */}
        <div className="cart-header">
          <h3>
            Shopping Bag ({cartItems.reduce((acc, i) => acc + i.quantity, 0)}{" "}
            Items)
          </h3>
          <button
            className="cart-close-btn"
            onClick={() => setIsCartOpen(false)}
          >
            &times;
          </button>
        </div>

        {/* Cart Content */}
        {cartItems.length === 0 ? (
          <div className="empty-cart-view">
            <span className="empty-cart-icon">🛒</span>
            <h4>Your Bag is Empty!</h4>
            <p>Add items from our trending collections to get started.</p>
            <button
              className="continue-shopping-btn"
              onClick={() => setIsCartOpen(false)}
            >
              Continue Shopping
            </button>
          </div>
        ) : (
          <div className="cart-body">
            {/* Items List */}
            <div className="cart-items-list">
              {cartItems.map((item) => (
                <div key={item.id} className="cart-item-card">
                  <div className="cart-item-img-wrapper">
                    <img src={item.imageUrl} alt={item.title} />
                  </div>
                  <div className="cart-item-info">
                    <div className="cart-item-header">
                      <h4 className="cart-item-title">{item.title}</h4>
                      <button
                        className="cart-item-remove"
                        onClick={() => removeFromCart(item.id)}
                        title="Remove Item"
                      >
                        &times;
                      </button>
                    </div>
                    <p className="cart-item-desc">{item.description}</p>
                    <div className="cart-item-pricing">
                      <span className="cart-item-price">Rs. {item.price}</span>
                      <span className="cart-item-orig">
                        Rs. {item.originalPrice}
                      </span>
                    </div>

                    {/* Quantity Selector */}
                    <div className="quantity-controller">
                      <button
                        onClick={() =>
                          updateQuantity(item.id, item.quantity - 1)
                        }
                        className="qty-btn"
                      >
                        -
                      </button>
                      <span className="qty-value">{item.quantity}</span>
                      <button
                        onClick={() =>
                          updateQuantity(item.id, item.quantity + 1)
                        }
                        className="qty-btn"
                      >
                        +
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Price Detail Summary */}
            <div className="price-details-section">
              <h4 className="price-header">
                PRICE DETAILS ({cartItems.length} Items)
              </h4>
              <div className="price-row">
                <span>Total MRP</span>
                <span>Rs. {totalMRP}</span>
              </div>
              <div className="price-row">
                <span>Discount on MRP</span>
                <span className="discount-value">-Rs. {totalDiscount}</span>
              </div>
              <div className="price-row">
                <span>Convenience Fee</span>
                <span>
                  {convenienceFee === 0 ? (
                    <span className="free-fee">FREE</span>
                  ) : (
                    `Rs. ${convenienceFee}`
                  )}
                </span>
              </div>
              <hr className="price-divider" />
              <div className="price-row total-row">
                <span>Total Amount</span>
                <span>Rs. {totalAmount}</span>
              </div>

              <button className="place-order-btn" onClick={handlePlaceOrder}>
                {isLoggedIn ? "PLACE ORDER" : "LOGIN TO PLACE ORDER"}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
