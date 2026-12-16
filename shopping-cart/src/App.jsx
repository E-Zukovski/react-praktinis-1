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

    // The cart starts empty; each item has id, name, price, quantity
    const [cart, setCart] = useState([]);

    // Adds a product, or increases quantity if it is already in the cart
    const handleAddToCart = (product) => {
        setCart((prevCart) => {
            const existing = prevCart.find((item) => item.id === product.id);
            if (existing) {
                return prevCart.map((item) =>
                    item.id === product.id
                        ? { ...item, quantity: item.quantity + 1 }
                        : item
                );
            }
            return [...prevCart, { ...product, quantity: 1 }];
        });
    };

    // Removes the whole row of the selected product
    const handleRemoveFromCart = (productId) => {
        setCart((prevCart) => prevCart.filter((item) => item.id !== productId));
    };

    return (
        <div className="shop">
            <h2 className="shop__title">B dalis: Krepšelio sistema</h2>
            <ProductList products={products} onAdd={handleAddToCart} />
            <Cart cart={cart} onRemove={handleRemoveFromCart} />
        </div>
    );
}

export default App;
