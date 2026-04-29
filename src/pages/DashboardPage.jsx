import ProductCard from '../components/ProductCard';
import { products } from '../data/products';

const heroImage =
  'https://images.unsplash.com/photo-1512499617640-c74ae3a79d37?auto=format&fit=crop&w=700&q=80';
const featuredImage =
  'https://images.unsplash.com/photo-1510557880182-3b5f0a4f9f82?auto=format&fit=crop&w=700&q=80';

function DashboardPage() {
  return (
    <section className="dashboard-page">
      <article className="hero-banner">
        <button type="button" className="hero-arrow">
          ‹
        </button>
        <img src={heroImage} alt="OnePlus phone" />
        <div className="hero-content">
          <h2>OnePlus 5 (Slate Gray 6GB RAM + 64GB memory)</h2>
          <p>
            Cras justo odio, dapibus ac facilisis in, egestas eget quam. Donec id elit non porta
            gravida at eget metus.
          </p>
          <button type="button">Buy Now!</button>
        </div>
        <button type="button" className="hero-arrow">
          ›
        </button>
      </article>

      <article className="featured-block">
        <ul className="featured-menu">
          <li className="active">Featured Item</li>
          <li>Best Seller</li>
          <li>Summer Discount</li>
          <li>Premium Product</li>
          <li>Gift Ideas</li>
        </ul>
        <div className="featured-content">
          <div>
            <h3>Apple iPhone 6</h3>
            <p>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Praesent commodo cursus
              magna vel scelerisque.
            </p>
            <button type="button">Read More</button>
          </div>
          <img src={featuredImage} alt="Apple iPhone" />
        </div>
      </article>

      <section className="products-grid">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </section>
    </section>
  );
}

export default DashboardPage;
