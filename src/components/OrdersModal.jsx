import React, { useContext } from 'react';
import { AppContext } from '../context/AppContext';

export const OrdersModal = () => {
  const { isOrdersOpen, setIsOrdersOpen, orders } = useContext(AppContext);

  if (!isOrdersOpen) return null;

  return (
    <div className="orders-modal-overlay" onClick={() => setIsOrdersOpen(false)}>
      <div className="orders-modal" onClick={(e) => e.stopPropagation()}>
        {/* Header */}
        <div className="orders-header">
          <h3>Your Order History ({orders.length})</h3>
          <button className="orders-close-btn" onClick={() => setIsOrdersOpen(false)}>
            &times;
          </button>
        </div>

        {/* Content */}
        <div className="orders-body">
          {orders.length === 0 ? (
            <div className="empty-orders-view">
              <span className="empty-orders-icon">📦</span>
              <h4>No orders placed yet!</h4>
              <p>Items you purchase will show up here as your personal fashion ledger.</p>
              <button 
                className="shop-now-orders-btn" 
                onClick={() => {
                  setIsOrdersOpen(false);
                  const productSection = document.getElementById('product-section');
                  if (productSection) {
                    productSection.scrollIntoView({ behavior: 'smooth' });
                  }
                }}
              >
                Shop Now
              </button>
            </div>
          ) : (
            <div className="orders-list">
              {orders.map((order) => (
                <div key={order.id} className="order-history-card">
                  {/* Order Meta Header */}
                  <div className="order-meta-header">
                    <div>
                      <span className="order-meta-label">ORDER ID</span>
                      <h4 className="order-meta-val">{order.id}</h4>
                    </div>
                    <div>
                      <span className="order-meta-label">DATE PLACED</span>
                      <h4 className="order-meta-val">{order.date}</h4>
                    </div>
                    <div className="order-meta-amount">
                      <span className="order-meta-label">TOTAL PAID</span>
                      <h4 className="order-meta-val amount-val">Rs. {order.amount}</h4>
                    </div>
                  </div>

                  {/* Order Items */}
                  <div className="order-items-grid">
                    {order.items.map((item) => (
                      <div key={item.id} className="order-item-row">
                        <div className="order-item-thumbnail">
                          <img src={item.imageUrl} alt={item.title} />
                        </div>
                        <div className="order-item-details">
                          <h5 className="order-item-brand">{item.title}</h5>
                          <p className="order-item-desc">{item.description}</p>
                          <div className="order-item-meta">
                            <span>Qty: {item.quantity}</span>
                            <span className="order-item-price-val">Rs. {item.price} each</span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
