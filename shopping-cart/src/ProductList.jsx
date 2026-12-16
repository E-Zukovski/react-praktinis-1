import ProductItem from './ProductItem';

function ProductList({ products, onAdd }) {
    return (
        <div className="product-list">
            <h3 className="section-title">Prekės</h3>
            {products.map((product) => (
                <ProductItem key={product.id} product={product} onAdd={onAdd} />
            ))}
        </div>
    );
}

export default ProductList;
