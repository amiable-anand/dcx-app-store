import { useState } from 'react';
import { useCart } from '../cart/CartContext';

function ProductCard({ product, withCartButton = false }) {
  const { addToCart } = useCart();
  const [justAdded, setJustAdded] = useState(false);

  function handleAddToCart() {
    addToCart(product);
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1600);
  }

  return (
    <article className="flex flex-col rounded-lg border border-slate-200 bg-white p-3 shadow-sm transition hover:shadow-md">
      <img
        src={product.image}
        alt={product.title}
        className="h-40 w-full rounded-md border border-slate-100 object-cover"
      />
      <div className="mt-3 flex items-start justify-between gap-2 text-sky-600">
        <h3 className="text-lg font-semibold leading-snug text-sky-700">{product.title}</h3>
        <span className="shrink-0 text-base font-bold">${product.price.toFixed(2)}</span>
      </div>
      <p className="mt-2 line-clamp-3 flex-1 text-sm text-slate-600">{product.description}</p>
      <p className="mt-2 text-sm text-slate-800">★★★★★ {product.reviews} Reviews</p>
      {withCartButton && (
        <button
          type="button"
          onClick={handleAddToCart}
          className="mt-3 w-full rounded-md bg-sky-600 px-3 py-2 text-sm font-semibold text-white hover:bg-sky-700 disabled:opacity-70"
          disabled={justAdded}
        >
          {justAdded ? 'Added!' : 'Add to Cart'}
        </button>
      )}
    </article>
  );
}

export default ProductCard;
