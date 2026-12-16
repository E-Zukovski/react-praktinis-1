// Formats a number with two decimals and a comma, e.g. 15,99
function formatPrice(value) {
    return value.toFixed(2).replace('.', ',');
}

function Cart({ cart, onRemove }) {
    // Total is always calculated from the cart data
    const totalPrice = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

    return (
        <div className="cart">
            <h3 className="section-title">Krepšelis</h3>
            {cart.length === 0 ? (
                <p className="cart__empty">Krepšelis tuščias.</p>
            ) : (
                <ul className="cart__items">
                    {cart.map((item) => (
                        <li key={item.id} className="cart__row">
                            <div>
                                <span className="cart__name">{item.name}</span>
                                <br />
                                <small className="cart__details">
                                    Kaina: {formatPrice(item.price)} Eur · Kiekis: {item.quantity} · Suma:{' '}
                                    {formatPrice(item.price * item.quantity)} Eur
                                </small>
                            </div>
                            <button
                                className="button button--remove"
                                onClick={() => onRemove(item.id)}
                            >
                                Pašalinti iš krepšelio
                            </button>
                        </li>
                    ))}
                </ul>
            )}
            <div className="cart__total">Bendra suma: {formatPrice(totalPrice)} Eur</div>
        </div>
    );
}

export default Cart;
