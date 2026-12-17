import { useState } from 'react';
import ProductList from './ProductList';
import Cart from './Cart';
import './App.css';

function App() {
    const [products] = useState([
        { id: 1, name: 'Knyga „React JS pagrindai“', price: 15.99 },
        { id: 2, name: 'Belaidė pelė', price: 24.5 },
        { id: 3, name: 'Kava 1kg', price: 12.0 }
    ]);

    const [cart, setCart] = useState([]);

    const handleAddToCart = (product) => {
        const existing = cart.find((item) => item.id === product.id);
        if (existing) {
            setCart(cart.map((item) =>
                item.id === product.id
                    ? { ...item, quantity: item.quantity + 1 }
                    : item
            ));
        } else {
            setCart([...cart, { ...product, quantity: 1 }]);
        }
    };

    const handleRemoveFromCart = (productId) => {
        setCart(cart.filter((item) => item.id !== productId));
    };

    return (
        <div className="shop">
            <h2>B dalis: Krepšelio sistema</h2>
            <ProductList products={products} onAdd={handleAddToCart} />
            <Cart cart={cart} onRemove={handleRemoveFromCart} />
        </div>
    );
}

export default App;
