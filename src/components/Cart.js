import React, { useContext } from "react";
import { CartContext } from "../context/CartContext";
import { Link } from "react-router-dom";

function Cart() {
  const { cart } = useContext(CartContext);

  return (
    <div>
      <h2>Your Cart</h2>

      {cart.map((item, index) => (
        <div key={index} className="product-card">
          <h4>{item.title}</h4>
          <p>${item.price}</p>
        </div>
      ))}

      <Link to="/checkout">
        <button className="btn">Proceed to Checkout</button>
      </Link>
    </div>
  );
}

export default Cart;