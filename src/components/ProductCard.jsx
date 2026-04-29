function ProductCard({ product, withCartButton = false }) {
  return (
    <article className="product-card">
      <img src={product.image} alt={product.title} className="product-image" />
      <div className="product-header">
        <h3>{product.title}</h3>
        <span>${product.price.toFixed(2)}</span>
      </div>
      <p className="product-description">{product.description}</p>
      <p className="product-reviews">★★★★★ {product.reviews} Reviews</p>
      {withCartButton && <button className="cart-button">Add to Cart</button>}
    </article>
  );
}

export default ProductCard;
