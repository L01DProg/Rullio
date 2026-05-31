import { useLocation, useNavigate } from "react-router-dom";
import { useState } from "react";

const FoodDetails = () => {
  const navigate = useNavigate();
  const { state } = useLocation();

  const food = state?.food;

  const [qty, setQty] = useState(1);

  const [extras, setExtras] = useState({
    cheese: false,
    jalapenos: false,
    patty: false,
  });

  const toggleExtra = (name) => {
    setExtras((prev) => ({
      ...prev,
      [name]: !prev[name],
    }));
  };

  if (!food) {
    return (
      <div className="text-center mt-5">
        <h3>No Food Selected</h3>
        <button className="btn btn-success mt-3" onClick={() => navigate("/")}>
          Go Back
        </button>
      </div>
    );
  }

  const extraPrice =
    (extras.cheese ? 20 : 0) +
    (extras.jalapenos ? 10 : 0) +
    (extras.patty ? 50 : 0);

  const totalPrice = food.price * qty + extraPrice;

  return (
    <div
      className="container d-flex justify-content-center align-items-center"
      style={{ minHeight: "100vh", background: "#f5f5f5" }}
    >
      <div
        className="bg-white rounded-5 shadow p-3"
        style={{ width: "360px", minHeight: "740px" }}
      >
        {/* Back Button */}
        <button
          className="btn btn-light rounded-circle mb-3"
          onClick={() => navigate("/")}
        >
          ←
        </button>

        {/* Image */}
        <img
          src={food.image}
          alt={food.name}
          className="w-100 rounded-4"
          style={{
            height: "220px",
            objectFit: "cover",
          }}
        />

        {/* Details */}
        <div className="mt-4">
          <h4 className="fw-bold">{food.name}</h4>
          <h5 className="text-success">₱{food.price}</h5>

          <p className="text-muted">{food.desc}</p>

          {/* Extras */}
          <h6 className="fw-bold mt-4">Add Extras</h6>

          <div className="mt-3 d-flex justify-content-between align-items-center">
            <div>
              <input
                type="checkbox"
                checked={extras.cheese}
                onChange={() => toggleExtra("cheese")}
              />{" "}
              Extra Cheese
            </div>
            <span>₱20</span>
          </div>

          <div className="mt-2 d-flex justify-content-between align-items-center">
            <div>
              <input
                type="checkbox"
                checked={extras.jalapenos}
                onChange={() => toggleExtra("jalapenos")}
              />{" "}
              Jalapeños
            </div>
            <span>₱10</span>
          </div>

          <div className="mt-2 d-flex justify-content-between align-items-center">
            <div>
              <input
                type="checkbox"
                checked={extras.patty}
                onChange={() => toggleExtra("patty")}
              />{" "}
              Extra Patty
            </div>
            <span>₱50</span>
          </div>

          {/* Instructions */}
          <h6 className="fw-bold mt-4">Special Instructions</h6>

          <textarea
            className="form-control rounded-4 mt-2"
            rows="3"
            placeholder="Write here..."
          ></textarea>

          {/* Quantity */}
          <div className="d-flex align-items-center justify-content-between mt-4">
            <div className="d-flex align-items-center gap-3">
              <button
                className="btn btn-light rounded-circle"
                onClick={() => qty > 1 && setQty(qty - 1)}
              >
                -
              </button>

              <h5>{qty}</h5>

              <button
                className="btn btn-light rounded-circle"
                onClick={() => setQty(qty + 1)}
              >
                +
              </button>
            </div>
          </div>

        
          <button className="btn btn-success w-100 rounded-pill py-3 mt-4">
            Add to Cart &nbsp;&nbsp; ₱{totalPrice}
          </button>
        </div>
      </div>
    </div>
  );
};

export default FoodDetails;
