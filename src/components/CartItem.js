import React from 'react';

function CartItem(props) {
  const item = props.item;

  return (
    <div className="cart-item">
      <div className="cart-item-image">
        <span>{item.emoji}</span>
      </div>

      <div className="cart-item-info">
        <h3>{item.name}</h3>
        <p className="category">{item.category}</p>
        <p className="price">${item.price}</p>
      </div>

      <div className="cart-item-quantity">
        <button onClick={() => props.onUpdateQty(item.id, item.quantity - 1)}>-</button>
        <span>{item.quantity}</span>
        <button onClick={() => props.onUpdateQty(item.id, item.quantity + 1)}>+</button>
      </div>

      <p className="cart-item-total">${(item.price * item.quantity).toFixed(2)}</p>

      <button className="cart-item-remove" onClick={() => props.onRemove(item.id)}>×</button>
    </div>
  );
}

export default CartItem;