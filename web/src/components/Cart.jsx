import { useState } from "react";
import { useNavigate } from "react-router-dom";

const Cart = () => {
  const navigate = useNavigate();

  const [cartItems, setCartItems] = useState([
    {
      id: 1,
      name: "Veg Burger",
      price: 80,
      qty: 1,
      image:
        "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=800&auto=format&fit=crop",
    },
    {
      id: 2,
      name: "Masala Fries",
      price: 60,
      qty: 1,
      image:
        "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?q=80&w=800&auto=format&fit=crop",
    },
  ]);

  const updateQty = (id, delta) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.id === id ? { ...item, qty: item.qty + delta } : item
        )
        .filter((item) => item.qty > 0)
    );
  };

  const subtotal = cartItems.reduce((sum, i) => sum + i.price * i.qty, 0);
  const deliveryFee = 10;
  const total = subtotal + deliveryFee;

  return (
    <div
      className="container d-flex justify-content-center align-items-center"
      style={{ minHeight: "100vh", background: "#f5f5f5" }}
    >
      <div
        className="bg-white shadow rounded-5 p-3"
        style={{
          width: "360px",
          height: "740px",
          overflow: "hidden",
          display: "flex",
          flexDirection: "column",
        }}
      >
      
        <div className="d-flex align-items-center mb-3">
          <button
            className="btn btn-light rounded-circle me-2 p-1"
            style={{ width: "36px", height: "36px", lineHeight: 1 }}
            onClick={() => navigate(-1)}
          >
            ‹
          </button>
          <h5 className="fw-bold mb-0 flex-grow-1">
            Your Cart ({cartItems.length})
          </h5>
          <button
            className="btn btn-link text-danger p-0 text-decoration-none"
            style={{ fontSize: "14px" }}
            onClick={() => setCartItems([])}
          >
            Clear Cart
          </button>
        </div>

       
        <div style={{ flex: 1, overflowY: "auto" }}>
          {cartItems.length === 0 ? (
            <div className="text-center text-muted mt-5">
              <p style={{ fontSize: "40px" }}>🛒</p>
              <p>Your cart is empty</p>
            </div>
          ) : (
            cartItems.map((item) => (
              <div
                key={item.id}
                className="d-flex align-items-center justify-content-between py-3"
                style={{ borderBottom: "1px solid #f0f0f0" }}
              >
                
                <div className="d-flex align-items-center gap-3">
                  <img
                    src={item.image}
                    alt={item.name}
                    style={{
                      width: "58px",
                      height: "58px",
                      objectFit: "cover",
                      borderRadius: "14px",
                      flexShrink: 0,
                    }}
                  />
                  <div>
                    <p
                      className="mb-0 fw-semibold"
                      style={{ fontSize: "15px" }}
                    >
                      {item.name}
                    </p>
                    <p
                      className="mb-0 text-success fw-bold"
                      style={{ fontSize: "14px" }}
                    >
                      ₱{item.price * item.qty}
                    </p>
                  </div>
                </div>

               
                <div
                  className="d-flex align-items-center gap-2"
                  style={{
                    background: "#f8f8f8",
                    borderRadius: "20px",
                    padding: "4px 10px",
                  }}
                >
                  <button
                    className="btn btn-sm p-0 fw-bold text-success"
                    style={{
                      width: "24px",
                      height: "24px",
                      lineHeight: 1,
                      border: "none",
                      background: "none",
                    }}
                    onClick={() => updateQty(item.id, -1)}
                  >
                    −
                  </button>
                  <span
                    style={{
                      minWidth: "16px",
                      textAlign: "center",
                      fontSize: "14px",
                      fontWeight: 600,
                    }}
                  >
                    {item.qty}
                  </span>
                  <button
                    className="btn btn-sm p-0 fw-bold text-success"
                    style={{
                      width: "24px",
                      height: "24px",
                      lineHeight: 1,
                      border: "none",
                      background: "none",
                    }}
                    onClick={() => updateQty(item.id, 1)}
                  >
                    +
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        
        {cartItems.length > 0 && (
          <div
            className="mt-3 p-3 rounded-4"
            style={{ background: "#f9f9f9", border: "1px solid #eee" }}
          >
            <div
              className="d-flex justify-content-between mb-1"
              style={{ fontSize: "14px" }}
            >
              <span className="text-muted">Subtotal</span>
              <span>₱{subtotal}</span>
            </div>
            <div
              className="d-flex justify-content-between mb-2"
              style={{ fontSize: "14px" }}
            >
              <span className="text-muted">Delivery / Service Fee</span>
              <span>₱{deliveryFee}</span>
            </div>
            <div
              className="d-flex justify-content-between pt-2"
              style={{
                borderTop: "1px solid #ddd",
                fontSize: "16px",
                fontWeight: 700,
              }}
            >
              <span>Total</span>
              <span className="text-success">₱{total}</span>
            </div>
          </div>
        )}

       
        <button
          className="btn btn-success w-100 rounded-pill mt-3 py-2 fw-semibold"
          style={{ fontSize: "16px" }}
          onClick={() => navigate("/order-confirmed")}
          disabled={cartItems.length === 0}
        >
          Proceed to Checkout
        </button>
      </div>
    </div>
  );
};

export default Cart;
