import { useState, useEffect } from "react";

function CheckoutPage() {

  const [cart, setCart] = useState([]);

  const [form, setForm] = useState({
    name: "",
    address: "",
    state: "",
    pincode: ""
  });

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("cart")) || [];
    setCart(data);
  }, []);

  const total = cart.reduce((sum, item) => sum + item.price, 0);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const payNow = () => {
    alert(
      `Payment Successful ₹${total}`
    );
  };

  return (
    <div className="checkout-page">

      <h1>Checkout</h1>

      <h2>Total Amount: ₹ {total}</h2>

      <div className="checkout-form">

        <input
          name="name"
          placeholder="Full Name"
          onChange={handleChange}
        />

        <input
          name="address"
          placeholder="Address"
          onChange={handleChange}
        />

        <input
          name="state"
          placeholder="State"
          onChange={handleChange}
        />

        <input
          name="pincode"
          placeholder="Pincode"
          onChange={handleChange}
        />

      </div>

      <button onClick={payNow}>
        Pay ₹ {total}
      </button>

    </div>
  );
}

export default CheckoutPage;