import React from 'react';
import CartItem from '../components/CartItem';

function Cart(props) {
  const cartItems = props.cartItems;

  if (cartItems.length === 0) {
    return (
      <div className="cart-empty">
        <div className="container">
          <div className="icon">🛒</div>
          <h2>Your cart is empty</h2>
          <p>Add some beautiful products to get started!</p>
        </div>
      </div>
    );
  }

  const total = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <div className="cart-page">
      <div className="container">
        <h2>Shopping Cart</h2>
        <div className="cart-layout">
          <div className="cart-items">
            {cartItems.map(item => (
              <CartItem
                key={item.id}
                item={item}
                onUpdateQty={props.onUpdateQty}
                onRemove={props.onRemove}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Cart;