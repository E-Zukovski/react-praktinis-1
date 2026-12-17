function ProductItem({ product, onAdd }) {
    return (
        <div className="product">
            <div>
                <b>{product.name}</b> — {product.price.toFixed(2)} Eur
            </div>
            <button className="add-btn" onClick={() => onAdd(product)}>
                Pridėti į krepšelį
            </button>
        </div>
    );
}

export default ProductItem;
