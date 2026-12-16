function ProductItem({ product, onAdd }) {
    return (
        <div className="product-item">
            <div>
                <strong className="product-item__name">{product.name}</strong>
                <span className="product-item__price">
                    {product.price.toFixed(2).replace('.', ',')} Eur
                </span>
            </div>
            <button className="button button--add" onClick={() => onAdd(product)}>
                Pridėti į krepšelį
            </button>
        </div>
    );
}

export default ProductItem;
