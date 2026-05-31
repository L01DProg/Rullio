import { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";

const queueData = [
  {
    id: 1,
    orderId: "#1245",
    label: "Now Preparing",
    position: null,
    isActive: true,
  },
  { id: 2, orderId: "#1246", label: "2 orders ahead", position: 2 },
  {
    id: 3,
    orderId: "#1247",
    label: "3 orders ahead",
    position: 3,
    isYours: true,
  },
  { id: 4, orderId: "#1248", label: "4 orders ahead", position: 4 },
  { id: 5, orderId: "#1249", label: "5 orders ahead", position: 5 },
];

/* ─── Confetti piece ─────────────────────────────────────── */
const CONFETTI_COLORS = [
  "#22c55e",
  "#facc15",
  "#f97316",
  "#3b82f6",
  "#ec4899",
  "#a78bfa",
];
const Confetti = () => {
  const pieces = Array.from({ length: 28 }, (_, i) => ({
    id: i,
    color: CONFETTI_COLORS[i % CONFETTI_COLORS.length],
    left: `${Math.random() * 100}%`,
    delay: `${Math.random() * 0.8}s`,
    duration: `${0.9 + Math.random() * 0.8}s`,
    size: `${6 + Math.random() * 7}px`,
    rotate: `${Math.random() * 360}deg`,
  }));

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        pointerEvents: "none",
        overflow: "hidden",
        zIndex: 0,
      }}
    >
      <style>{`
        @keyframes confettiFall {
          0%   { transform: translateY(-20px) rotate(0deg); opacity: 1; }
          100% { transform: translateY(320px) rotate(720deg); opacity: 0; }
        }
      `}</style>
      {pieces.map((p) => (
        <div
          key={p.id}
          style={{
            position: "absolute",
            top: 0,
            left: p.left,
            width: p.size,
            height: p.size,
            background: p.color,
            borderRadius: Math.random() > 0.5 ? "50%" : "2px",
            transform: `rotate(${p.rotate})`,
            animation: `confettiFall ${p.duration} ${p.delay} ease-in forwards`,
          }}
        />
      ))}
    </div>
  );
};

/* ─── Order Ready Screen ─────────────────────────────────── */
const OrderReadyScreen = ({ orderId, onPickedUp }) => {
  const navigate = useNavigate();
  const [showConfetti, setShowConfetti] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => setShowConfetti(false), 2200);
    return () => clearTimeout(t);
  }, []);

  return (
    <div
      style={{
        flex: 1,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: "0 28px",
        position: "relative",
        textAlign: "center",
      }}
    >
      {showConfetti && <Confetti />}

      {/* Bell icon */}
      <div
        style={{
          width: "90px",
          height: "90px",
          borderRadius: "50%",
          background: "#fef9c3",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: "44px",
          marginBottom: "24px",
          position: "relative",
          zIndex: 1,
          animation: "bellRing 0.6s ease 0.2s both",
        }}
      >
        🔔
      </div>

      <style>{`
        @keyframes bellRing {
          0%,100% { transform: rotate(0deg); }
          20%      { transform: rotate(18deg); }
          40%      { transform: rotate(-16deg); }
          60%      { transform: rotate(12deg); }
          80%      { transform: rotate(-8deg); }
        }
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(16px); }
          to   { opacity: 1; transform: translateY(0); }
        }
      `}</style>

      <h2
        style={{
          fontSize: "26px",
          fontWeight: 700,
          color: "#111827",
          margin: "0 0 10px",
          position: "relative",
          zIndex: 1,
          animation: "fadeUp 0.5s ease 0.3s both",
        }}
      >
        Order Ready!
      </h2>

      <p
        style={{
          fontSize: "15px",
          color: "#374151",
          lineHeight: 1.6,
          margin: "0 0 6px",
          position: "relative",
          zIndex: 1,
          animation: "fadeUp 0.5s ease 0.45s both",
        }}
      >
        Your Order is Ready
        <br />
        to be Picked Up
      </p>

      <p
        style={{
          fontSize: "13px",
          color: "#6b7280",
          margin: "0 0 28px",
          position: "relative",
          zIndex: 1,
          animation: "fadeUp 0.5s ease 0.55s both",
        }}
      >
        Please collect your order
        <br />
        from the counter.
      </p>

      
      <div
        style={{
          background: "#f9fafb",
          border: "1px solid #e5e7eb",
          borderRadius: "14px",
          padding: "12px 28px",
          marginBottom: "28px",
          position: "relative",
          zIndex: 1,
          animation: "fadeUp 0.5s ease 0.65s both",
        }}
      >
        <p style={{ fontSize: "12px", color: "#9ca3af", margin: "0 0 2px" }}>
          Order ID
        </p>
        <p
          style={{
            fontSize: "20px",
            fontWeight: 700,
            color: "#111827",
            margin: 0,
            letterSpacing: "1px",
          }}
        >
          {orderId}
        </p>
      </div>

      {/* Buttons */}
      <div
        style={{
          width: "100%",
          display: "flex",
          flexDirection: "column",
          gap: "10px",
          position: "relative",
          zIndex: 1,
          animation: "fadeUp 0.5s ease 0.75s both",
        }}
      >
        <button
          onClick={onPickedUp}
          style={{
            width: "100%",
            padding: "14px",
            borderRadius: "50px",
            background: "#22c55e",
            color: "white",
            border: "none",
            fontSize: "15px",
            fontWeight: 600,
            cursor: "pointer",
          }}
        >
          I've Picked Up ✓
        </button>
        <button
          onClick={() => navigate("/")}
          style={{
            width: "100%",
            padding: "14px",
            borderRadius: "50px",
            background: "transparent",
            color: "#22c55e",
            border: "1.5px solid #22c55e",
            fontSize: "15px",
            fontWeight: 600,
            cursor: "pointer",
          }}
        >
          View Bill
        </button>
      </div>
    </div>
  );
};


const LiveQueue = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const orderId = location.state?.orderId || "RB12456";

  const [pulse, setPulse] = useState(true);
  const [orderReady, setOrderReady] = useState(false);

  
  useEffect(() => {
    const interval = setInterval(() => setPulse((p) => !p), 1200);
    return () => clearInterval(interval);
  }, []);

  
  useEffect(() => {
    const timer = setTimeout(() => setOrderReady(true), 6000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#f0f2f5",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        fontFamily: "'DM Sans', 'Segoe UI', sans-serif",
      }}
    >
      <div
        style={{
          width: "360px",
          height: "740px",
          background: "#ffffff",
          borderRadius: "36px",
          display: "flex",
          flexDirection: "column",
          overflow: "hidden",
          boxShadow: "0 24px 60px rgba(0,0,0,0.12)",
          position: "relative",
        }}
      >
        {/* Status Bar */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            padding: "12px 20px 4px",
            fontSize: "12px",
            fontWeight: 600,
            color: "#111",
            flexShrink: 0,
          }}
        >
          <span>9:41</span>
          <div style={{ display: "flex", gap: "5px", alignItems: "center" }}>
            <svg width="16" height="12" viewBox="0 0 16 12" fill="none">
              <rect x="0" y="4" width="3" height="8" rx="1" fill="#111" />
              <rect x="4.5" y="2.5" width="3" height="9.5" rx="1" fill="#111" />
              <rect x="9" y="0.5" width="3" height="11.5" rx="1" fill="#111" />
              <rect
                x="13.5"
                y="0.5"
                width="2.5"
                height="11.5"
                rx="1"
                fill="#e5e7eb"
              />
            </svg>
            <svg width="20" height="12" viewBox="0 0 20 12" fill="none">
              <rect
                x="0"
                y="1"
                width="17"
                height="10"
                rx="2"
                stroke="#111"
                strokeWidth="1.2"
              />
              <rect x="17.5" y="3.5" width="2" height="5" rx="1" fill="#111" />
              <rect x="1.5" y="2.5" width="11" height="7" rx="1" fill="#111" />
            </svg>
          </div>
        </div>

       
        <div
          style={{
            display: "flex",
            alignItems: "center",
            padding: "10px 16px 8px",
            gap: "10px",
            flexShrink: 0,
          }}
        >
          <button
            onClick={() => navigate(-1)}
            style={{
              width: "36px",
              height: "36px",
              borderRadius: "50%",
              border: "1.5px solid #e5e7eb",
              background: "#f9fafb",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              cursor: "pointer",
              fontSize: "18px",
              color: "#111",
              lineHeight: 1,
            }}
          >
            ‹
          </button>
          <div>
            <p
              style={{
                fontSize: "17px",
                fontWeight: 700,
                margin: 0,
                color: "#111",
              }}
            >
              {orderReady ? "Order Ready" : "Live Queue"}
            </p>
            <p style={{ fontSize: "12px", color: "#6b7280", margin: 0 }}>
              Street Bites Stall
            </p>
          </div>
          {!orderReady && (
            <div
              style={{
                marginLeft: "auto",
                display: "flex",
                alignItems: "center",
                gap: "5px",
                background: "#f0fdf4",
                padding: "4px 10px",
                borderRadius: "20px",
                border: "1px solid #bbf7d0",
              }}
            >
              <span
                style={{
                  width: "7px",
                  height: "7px",
                  borderRadius: "50%",
                  background: "#22c55e",
                  display: "inline-block",
                  opacity: pulse ? 1 : 0.4,
                  transition: "opacity 0.6s ease",
                }}
              />
              <span
                style={{ fontSize: "12px", fontWeight: 600, color: "#166534" }}
              >
                Live
              </span>
            </div>
          )}
        </div>

       
        {orderReady ? (
          <OrderReadyScreen
            orderId={orderId}
            onPickedUp={() => navigate("/")}
          />
        ) : (
          <>
           
            <div
              style={{
                margin: "8px 16px 12px",
                background: "linear-gradient(135deg, #22c55e 0%, #16a34a 100%)",
                borderRadius: "18px",
                padding: "16px",
                position: "relative",
                overflow: "hidden",
                flexShrink: 0,
              }}
            >
              <div
                style={{
                  position: "absolute",
                  top: "-24px",
                  right: "-24px",
                  width: "90px",
                  height: "90px",
                  borderRadius: "50%",
                  background: "rgba(255,255,255,0.12)",
                }}
              />
              <div
                style={{
                  position: "absolute",
                  bottom: "-30px",
                  right: "30px",
                  width: "60px",
                  height: "60px",
                  borderRadius: "50%",
                  background: "rgba(255,255,255,0.07)",
                }}
              />
              <p
                style={{
                  fontSize: "11px",
                  color: "rgba(255,255,255,0.85)",
                  margin: "0 0 6px",
                  letterSpacing: "0.8px",
                  textTransform: "uppercase",
                  fontWeight: 600,
                }}
              >
                Now Preparing
              </p>
              <div
                style={{ display: "flex", alignItems: "center", gap: "10px" }}
              >
                <div
                  style={{
                    width: "38px",
                    height: "38px",
                    borderRadius: "12px",
                    background: "rgba(255,255,255,0.22)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "20px",
                  }}
                >
                  👨‍🍳
                </div>
                <p
                  style={{
                    fontSize: "24px",
                    fontWeight: 700,
                    color: "white",
                    margin: 0,
                  }}
                >
                  Order #1245
                </p>
              </div>
              <p
                style={{
                  fontSize: "12px",
                  color: "rgba(255,255,255,0.8)",
                  margin: "8px 0 0",
                }}
              >
                Estimated: 2–3 mins remaining
              </p>
            </div>

            {/* Section label */}
            <p
              style={{
                fontSize: "13px",
                fontWeight: 600,
                color: "#6b7280",
                margin: "0 16px 8px",
                letterSpacing: "0.3px",
                flexShrink: 0,
              }}
            >
              Upcoming Orders
            </p>

           
            <div
              style={{
                flex: 1,
                overflowY: "auto",
                padding: "0 16px",
                display: "flex",
                flexDirection: "column",
                gap: "8px",
              }}
            >
              {queueData
                .filter((o) => !o.isActive)
                .map((order) => (
                  <div
                    key={order.id}
                    style={{
                      borderRadius: "14px",
                      border: order.isYours
                        ? "2px solid #22c55e"
                        : "1px solid #f0f0f0",
                      background: order.isYours ? "#ffffff" : "#f9fafb",
                      padding: "12px 14px",
                      position: "relative",
                    }}
                  >
                    {order.isYours && (
                      <div
                        style={{
                          position: "absolute",
                          top: "10px",
                          right: "12px",
                          background: "#f0fdf4",
                          borderRadius: "20px",
                          padding: "3px 10px",
                          border: "1px solid #bbf7d0",
                        }}
                      >
                        <span
                          style={{
                            fontSize: "11px",
                            fontWeight: 600,
                            color: "#166534",
                          }}
                        >
                          You
                        </span>
                      </div>
                    )}
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "10px",
                      }}
                    >
                      <div
                        style={{
                          width: "36px",
                          height: "36px",
                          borderRadius: "10px",
                          background: order.isYours ? "#f0fdf4" : "#f3f4f6",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          fontSize: "14px",
                          fontWeight: 700,
                          color: order.isYours ? "#166534" : "#6b7280",
                          flexShrink: 0,
                        }}
                      >
                        #{order.position}
                      </div>
                      <div>
                        <p
                          style={{
                            fontSize: "15px",
                            fontWeight: 600,
                            color: "#111827",
                            margin: 0,
                          }}
                        >
                          Order {order.orderId}
                        </p>
                        <p
                          style={{
                            fontSize: "12px",
                            color: "#6b7280",
                            margin: 0,
                          }}
                        >
                          {order.label}
                        </p>
                      </div>
                    </div>
                    {order.isYours && (
                      <div
                        style={{
                          marginTop: "10px",
                          background: "#f0fdf4",
                          borderRadius: "8px",
                          padding: "6px 10px",
                          display: "flex",
                          alignItems: "center",
                          gap: "6px",
                        }}
                      >
                        <span style={{ fontSize: "13px" }}>🕐</span>
                        <span
                          style={{
                            fontSize: "12px",
                            color: "#166534",
                            fontWeight: 600,
                          }}
                        >
                          Est. ready in 10–12 mins
                        </span>
                      </div>
                    )}
                  </div>
                ))}
            </div>

            
            <div
              style={{
                margin: "10px 16px",
                borderRadius: "12px",
                border: "1px solid #e5e7eb",
                background: "#f9fafb",
                padding: "10px 14px",
                display: "flex",
                alignItems: "flex-start",
                gap: "10px",
                flexShrink: 0,
              }}
            >
              <span
                style={{ fontSize: "18px", flexShrink: 0, marginTop: "1px" }}
              >
                🔔
              </span>
              <p
                style={{
                  fontSize: "12px",
                  color: "#6b7280",
                  margin: 0,
                  lineHeight: 1.5,
                }}
              >
                We'll notify you when your order is ready
              </p>
            </div>
          </>
        )}

       
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            padding: "8px 0 14px",
            flexShrink: 0,
          }}
        >
          <div
            style={{
              width: "120px",
              height: "4px",
              borderRadius: "2px",
              background: "#111",
              opacity: 0.15,
            }}
          />
        </div>
      </div>
    </div>
  );
};

export default LiveQueue;
