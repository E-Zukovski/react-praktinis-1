function Cart({ cart, onRemove }) {
    const totalPrice = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

    return (
        <div className="cart">
            <h3>Krepšelis</h3>
            {cart.length === 0 ? (
                <p>Krepšelis tuščias.</p>
            ) : (
                <ul>
                    {cart.map((item) => (
                        <li key={item.id} className="cart-item">
                            <div>
                                <b>{item.name}</b>
                                <br />
                                <small>
                                    Kaina: {item.price.toFixed(2)} Eur | Kiekis: {item.quantity} | Suma: {(item.price * item.quantity).toFixed(2)} Eur
                                </small>
                            </div>
                            <button className="remove-btn" onClick={() => onRemove(item.id)}>
                                Pašalinti iš krepšelio
                            </button>
                        </li>
                    ))}
                </ul>
            )}
            <p className="total">Bendra suma: {totalPrice.toFixed(2)} Eur</p>
        </div>
    );
}

export default Cart;
