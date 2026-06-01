import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function CartPage() {

  const [cart, setCart] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("cart")) || [];
    setCart(data);
  }, []);

  const removeItem = (index) => {
    const updated = [...cart];
    updated.splice(index, 1);
    setCart(updated);
    localStorage.setItem("cart", JSON.stringify(updated));
  };

  const total = cart.reduce((sum, item) => sum + item.price, 0);

  return (
    <div className="cart-page">

      <h1>Your Cart</h1>

      {cart.length === 0 ? (
        <p>No Books Added</p>
      ) : (
        cart.map((item, i) => (
          <div key={i} className="cart-item">

            <h3>{item.title}</h3>
            <p>₹ {item.price}</p>

            <button onClick={() => removeItem(i)}>
              Remove
            </button>

          </div>
        ))
      )}

      <h2>Total: ₹ {total}</h2>

      <button
        className="pay-btn"
        onClick={() => navigate("/checkout")}
      >
        Proceed To Checkout
      </button>

    </div>
  );
}

export default CartPage;