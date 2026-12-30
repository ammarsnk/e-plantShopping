import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { removeItem, updateQuantity } from './CartSlice';
import './CartItem.css';

const unitPrice = (item) => Number(String(item.cost).replace(/[^0-9.]/g, ''));
const calculateTotalCost = (item) => unitPrice(item) * item.quantity;
const currency = (amount) => '$' + amount.toFixed(2);

function CartItem({ onContinueShopping }) {
    const cart = useSelector(state => state.cart.items);
    const dispatch = useDispatch();
    const [checkoutMessage, setCheckoutMessage] = useState('');
    const totalAmount = cart.reduce((total, item) => total + calculateTotalCost(item), 0);
    const handleIncrement = (item) => dispatch(updateQuantity({ name: item.name, quantity: item.quantity + 1 }));
    const handleDecrement = (item) => dispatch(updateQuantity({ name: item.name, quantity: item.quantity - 1 }));
    const handleRemove = (item) => dispatch(removeItem(item.name));

    return (
        <main className="cart-container">
            <h1>Shopping Cart</h1>
            <h2 className="total_cart_amount" aria-live="polite">Total Cart Amount: {currency(totalAmount)}</h2>
            {cart.length === 0 && <p>Your cart is empty.</p>}
            <div className="cart-items">
                {cart.map(item => (
                    <article className="cart-item" key={item.name}>
                        <img className="cart-item-image" src={item.image} alt={item.name} />
                        <div className="cart-item-details">
                            <h3 className="cart-item-name">{item.name}</h3>
                            <p className="cart-item-cost">Unit Price: {currency(unitPrice(item))}</p>
                            <div className="cart-item-quantity">
                                <button className="cart-item-button" aria-label={'Decrease ' + item.name + ' quantity'} onClick={() => handleDecrement(item)}>-</button>
                                <span className="cart-item-quantity-value">{item.quantity}</span>
                                <button className="cart-item-button" aria-label={'Increase ' + item.name + ' quantity'} onClick={() => handleIncrement(item)}>+</button>
                            </div>
                            <p className="cart-item-total">Total: {currency(calculateTotalCost(item))}</p>
                            <button className="cart-item-delete" aria-label={'Delete ' + item.name} onClick={() => handleRemove(item)}>Delete</button>
                        </div>
                    </article>
                ))}
            </div>
            <div className="continue_shopping_btn">
                <button onClick={onContinueShopping}>Continue Shopping</button>
                <button onClick={() => setCheckoutMessage('Checkout Coming Soon!')}>Checkout</button>
            </div>
            <p role="status">{checkoutMessage}</p>
        </main>
    );
}

export default CartItem;
