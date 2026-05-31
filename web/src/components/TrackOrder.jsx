import { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";

const steps = [
  { id: 1, label: "Order Placed",     icon: "🧾" },
  { id: 2, label: "Order Confirmed",  icon: "✅" },
  { id: 3, label: "Preparing your Order", icon: "👨‍🍳" },
  { id: 4, label: "Ready to Serve",   icon: "🛎️" },
  { id: 5, label: "Order Completed",  icon: "🎉" },
];

const TrackOrder = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const orderId = location.state?.orderId || "RB12456";

  const [currentStep, setCurrentStep] = useState(2);

  
  useEffect(() => {
    if (currentStep >= steps.length) return;
    const timer = setTimeout(() => setCurrentStep((s) => s + 1), 4000);
    return () => clearTimeout(timer);
  }, [currentStep]);

  const getStepTime = (stepId) => {
    const now = new Date();
    const offset = (stepId - 1) * 3;
    const t = new Date(now.getTime() - offset * 60000);
    return t.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  };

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
          overflow: "hidden",
        }}
      >
    
        <div className="d-flex align-items-center mb-4">
          <button
            className="btn btn-light rounded-circle me-2 p-1"
            style={{ width: "36px", height: "36px", lineHeight: 1 }}
            onClick={() => navigate(-1)}
          >
            ‹
          </button>
          <h5 className="fw-bold mb-0">Track Your Order</h5>
        </div>

      
        <div className="mb-1">
          <p className="text-muted mb-0" style={{ fontSize: "12px" }}>Order ID</p>
          <h5 className="fw-bold mb-0" style={{ letterSpacing: "1px" }}>{orderId}</h5>
        </div>

        
        <div
          className="d-inline-flex align-items-center gap-1 mt-2 mb-4 px-3 py-1 rounded-pill"
          style={{ background: "#f0fdf4", width: "fit-content" }}
        >
          <span style={{ fontSize: "13px" }}>🕐</span>
          <span className="fw-bold text-success" style={{ fontSize: "13px" }}>
            Estimated Ready Time:&nbsp;
          </span>
          <span className="fw-bold" style={{ fontSize: "13px" }}>10–12 mins</span>
        </div>

       
        <div style={{ flex: 1, overflowY: "auto", position: "relative" }}>
          {steps.map((step, index) => {
            const done    = step.id < currentStep;
            const active  = step.id === currentStep;
            const pending = step.id > currentStep;

            return (
              <div key={step.id} className="d-flex gap-3" style={{ marginBottom: "4px" }}>
                
                <div className="d-flex flex-column align-items-center" style={{ width: "32px" }}>
                  <div
                    style={{
                      width: "32px",
                      height: "32px",
                      borderRadius: "50%",
                      background: done ? "#22c55e" : active ? "#22c55e" : "#e5e7eb",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      flexShrink: 0,
                      boxShadow: active ? "0 0 0 4px #bbf7d0" : "none",
                      transition: "all 0.4s ease",
                    }}
                  >
                    {done ? (
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none"
                        stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                    ) : (
                      <span style={{ fontSize: "14px" }}>{active ? step.icon : "○"}</span>
                    )}
                  </div>
                  {index < steps.length - 1 && (
                    <div
                      style={{
                        width: "2px",
                        flex: 1,
                        minHeight: "40px",
                        background: done ? "#22c55e" : "#e5e7eb",
                        transition: "background 0.4s ease",
                        margin: "2px 0",
                      }}
                    />
                  )}
                </div>

                {/* Text */}
                <div className="pb-4" style={{ flex: 1 }}>
                  <p
                    className="mb-0 fw-semibold"
                    style={{
                      fontSize: "14px",
                      color: pending ? "#9ca3af" : "#111827",
                      transition: "color 0.4s ease",
                    }}
                  >
                    {step.label}
                  </p>
                  {(done || active) && (
                    <p className="mb-0 text-muted" style={{ fontSize: "12px" }}>
                      {getStepTime(step.id)}
                    </p>
                  )}
                </div>
              </div>
            );
          })}
        </div>

       
        <div
          className="rounded-4 p-3 text-center mb-3"
          style={{ background: "#f9fafb", border: "1px solid #e5e7eb" }}
        >
          <p className="mb-0 fw-semibold" style={{ fontSize: "14px" }}>
            You're <span className="text-success">#3</span> in the queue
          </p>
        </div>

        
        <button
          className="btn btn-success w-100 rounded-pill py-2 fw-semibold"
          style={{ fontSize: "15px" }}
          onClick={() => navigate("/live-queue")}
        >
          View Live Queue →
        </button>
      </div>
    </div>
  );
};

export default TrackOrder;