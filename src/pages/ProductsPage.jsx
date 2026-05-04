import ProductCard from '../components/ProductCard';
import { products } from '../data/products';

function ProductsPage() {
  return (
    <section className="space-y-4">
      <div className="flex flex-wrap items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-700 shadow-sm">
        <span className="font-medium text-slate-500">Font</span>
        <span className="font-medium text-slate-500">Gray-scale</span>
        <button
          type="button"
          className="rounded border border-slate-300 bg-slate-50 px-2.5 py-1 hover:bg-slate-100"
        >
          A-
        </button>
        <button
          type="button"
          className="rounded border border-slate-300 bg-slate-50 px-2.5 py-1 hover:bg-slate-100"
        >
          A+
        </button>
        <button
          type="button"
          className="rounded border border-slate-300 bg-slate-50 px-2.5 py-1 hover:bg-slate-100"
        >
          Light
        </button>
        <button
          type="button"
          className="rounded border border-slate-300 bg-slate-50 px-2.5 py-1 hover:bg-slate-100"
        >
          Dark
        </button>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} withCartButton />
        ))}
      </div>
    </section>
  );
}

export default ProductsPage;
