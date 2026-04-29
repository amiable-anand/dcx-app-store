import ProductCard from '../components/ProductCard';
import { products } from '../data/products';

function ProductsPage() {
  return (
    <section className="products-page">
      <div className="display-toolbar">
        <span>Font</span>
        <span>Gray-scale</span>
        <button type="button">A-</button>
        <button type="button">A+</button>
        <button type="button">Light</button>
        <button type="button">Dark</button>
      </div>

      <section className="products-grid compact">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} withCartButton />
        ))}
      </section>
    </section>
  );
}

export default ProductsPage;
