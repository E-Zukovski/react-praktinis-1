import ProductItem from './ProductItem';

function ProductList({ products, onAdd }) {
    return (
        <div className="products">
            <h3>Prekės</h3>
            {products.map((product) => (
                <ProductItem key={product.id} product={product} onAdd={onAdd} />
            ))}
        </div>
    );
}

export default ProductList;
