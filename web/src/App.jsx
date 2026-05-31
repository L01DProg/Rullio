import { Routes, Route } from "react-router-dom";
import Menu from "./components/Menu";
import FoodDetails from "./components/FoodDetails";
import Cart from "./components/Cart";
import OrderConfirmed from "./components/orderConfirm";
import TrackOrder from "./components/TrackOrder";
import LiveQueue from "./components/LiveQueue";
import RullioDashboard from "./Admin/dashboard";

function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<Menu />} />
        <Route path="/details/:id" element={<FoodDetails />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/order-confirmed" element={<OrderConfirmed />} />
        <Route path="/track-order" element={<TrackOrder />} />
        <Route path="/live-queue" element={<LiveQueue />} />
        <Route path="/admin" element={<RullioDashboard />} />
      </Routes>
    </>
  );
}

export default App;
