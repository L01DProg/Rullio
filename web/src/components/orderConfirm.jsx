import { useNavigate } from "react-router-dom";

const generateOrderId = () => {
  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
  let id = "RB";
  for (let i = 0; i < 5; i++) {
    id += chars[Math.floor(Math.random() * chars.length)];
  }
  return id;
};

const OrderConfirmed = () => {
  const navigate = useNavigate();
  const orderId = generateOrderId();

  return (
    <div
      className="container d-flex justify-content-center align-items-center"
      style={{ minHeight: "100vh", background: "#f5f5f5" }}
    >
      <div
        className="bg-white shadow rounded-5 p-4"
        style={{
          width: "360px",
          height: "740px",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: "16px",
        }}
      >
        {/* Green checkmark circle */}
        <div
          style={{
            width: "80px",
            height: "80px",
            borderRadius: "50%",
            background: "#22c55e",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            marginBottom: "8px",
          }}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="40"
            height="40"
            viewBox="0 0 24 24"
            fill="none"
            stroke="white"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <polyline points="20 6 9 17 4 12" />
          </svg>
        </div>

        {/* Title */}
        <div className="text-center">
          <h4 className="fw-bold mb-1">Order Confirmed! 🎉</h4>
          <p className="text-muted" style={{ fontSize: "14px" }}>
            Your order has been placed successfully.
          </p>
        </div>

        {/* Order Info Card */}
        <div
          className="w-100 rounded-4 p-3"
          style={{ border: "1px solid #e5e7eb", background: "#fafafa" }}
        >
          <div className="text-center mb-3">
            <p className="text-muted mb-1" style={{ fontSize: "13px" }}>Order ID</p>
            <h5 className="fw-bold mb-0" style={{ letterSpacing: "2px" }}>
              {orderId}
            </h5>
          </div>
          <hr style={{ borderColor: "#e5e7eb" }} />
          <div className="text-center">
            <p className="text-muted mb-1" style={{ fontSize: "13px" }}>Estimated Ready Time</p>
            <h4 className="fw-bold text-success mb-0">10–12 mins</h4>
          </div>
        </div>

        {/* Tracking note */}
        <p className="text-muted text-center" style={{ fontSize: "13px", margin: "0 8px" }}>
          You can track your order in real-time.
        </p>

        {/* Track Order Button */}
        <button
          className="btn btn-success w-100 rounded-pill py-2 fw-semibold"
          style={{ fontSize: "16px" }}
          onClick={() => navigate("/track-order", { state: { orderId } })}
        >
          Track Order
        </button>

        {/* Back to Menu */}
        <button
          className="btn btn-light w-100 rounded-pill py-2 fw-semibold"
          style={{ fontSize: "15px", color: "#374151" }}
          onClick={() => navigate("/")}
        >
          Back to Menu
        </button>
      </div>
    </div>
  );
};

export default OrderConfirmed;