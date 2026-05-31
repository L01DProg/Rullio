import { useState } from "react";
import { useNavigate } from "react-router-dom";

const Menu = () => {
  const [cart, setCart] = useState(0);

  const navigate = useNavigate();

  const foods = [
    {
      id: 1,
      name: "Veg Burger",
      desc: "Crispy veggies with fresh lettuce",
      price: 80,
      image:
        "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=800&auto=format&fit=crop",
    },
    {
      id: 2,
      name: "Masala Fries",
      desc: "Crispy fries with masala seasoning",
      price: 60,
      image:
        "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?q=80&w=800&auto=format&fit=crop",
    },
    {
      id: 3,
      name: "Paneer Wrap",
      desc: "Spicy paneer with veggies",
      price: 95,
      image:
        "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?q=80&w=800&auto=format&fit=crop",
    },
  ];

  return (
    <div
      className="container d-flex justify-content-center align-items-center"
      style={{ minHeight: "100vh", background: "#f5f5f5" }}
    >
      <div
        className="bg-white shadow rounded-5 p-3"
        style={{ width: "360px", height: "740px", overflow: "hidden" }}
      >
        <h2 className="fw-bold text-success">rullio</h2>

        <input
          type="text"
          className="form-control rounded-pill mt-3"
          placeholder="Search for food..."
        />

        <div className="d-flex gap-2 mt-3">
          <button className="btn btn-success rounded-pill">All</button>
          <button className="btn btn-light rounded-pill">Burgers</button>
          <button className="btn btn-light rounded-pill">Snacks</button>
          <button className="btn btn-light rounded-pill">Drinks</button>
        </div>

        <h5 className="mt-4 fw-bold">Popular Items</h5>

        <div
          style={{
            overflowY: "auto",
            height: "470px",
          }}
        >
          {foods.map((food) => (
            <div
              key={food.id}
              className="card border-0 shadow-sm rounded-4 mt-3"
              style={{ cursor: "pointer" }}
              onClick={() =>
                navigate(`/details/${food.id}`, { state: { food } })
              }
            >
              <div className="card-body d-flex align-items-center">
                <img
                  src={food.image}
                  alt={food.name}
                  style={{
                    width: "80px",
                    height: "80px",
                    objectFit: "cover",
                    borderRadius: "20px",
                  }}
                />

                <div className="ms-3 flex-grow-1">
                  <h6 className="fw-bold">{food.name}</h6>

                  <small className="text-muted">{food.desc}</small>

                  <div className="d-flex justify-content-between align-items-center mt-2">
                    <span className="fw-bold text-success">₱{food.price}</span>

                    <button
                      className="btn btn-success rounded-circle"
                      onClick={(e) => {
                        e.stopPropagation();
                        setCart(cart + 1);
                      }}
                    >
                      +
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <button
          className="btn btn-success w-100 rounded-pill mt-3 mb-3 py-2 fw-semibold"
          onClick={() => navigate("/cart")}
        >
          View Cart ({cart})
        </button>
      </div>
    </div>
  );
};

export default Menu;
