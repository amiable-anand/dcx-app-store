import { useState } from 'react';
import ProductCard from '../components/ProductCard';
import { products } from '../data/products';
import { heroSlides } from '../data/heroPhones';

const featuredImage =
  'https://images.unsplash.com/photo-1510557880182-3b5f0a4f9f82?auto=format&fit=crop&w=700&q=80';

function DashboardPage() {
  const [heroIndex, setHeroIndex] = useState(0);
  const n = heroSlides.length;
  const slide = heroSlides[heroIndex];

  function goPrev() {
    setHeroIndex((i) => (i - 1 + n) % n);
  }

  function goNext() {
    setHeroIndex((i) => (i + 1) % n);
  }

  return (
    <section className="space-y-5">
      <article className="overflow-hidden rounded-xl bg-gradient-to-br from-slate-700 via-slate-600 to-slate-800 text-white shadow-lg">
        <div className="flex items-stretch gap-2 p-4 sm:gap-4 sm:p-6">
          <button
            type="button"
            onClick={goPrev}
            className="shrink-0 self-center rounded-lg px-1 py-6 text-2xl text-white/90 hover:bg-white/10 sm:px-2 sm:text-3xl"
            aria-label="Previous phone"
          >
            ‹
          </button>

          <div className="flex min-w-0 flex-1 flex-col items-center gap-4 sm:flex-row sm:items-center sm:gap-6 lg:gap-8">
            <div className="flex shrink-0 justify-center sm:justify-start">
              <img
                key={slide.id}
                src={slide.image}
                alt={slide.name}
                className="h-auto w-[min(200px,52vw)] rounded-xl border border-white/10 object-cover shadow-md sm:w-[min(220px,40vw)]"
              />
            </div>

            <div className="min-w-0 flex-1 text-center sm:text-left">
              <h2 className="text-balance text-xl font-bold leading-tight sm:text-2xl lg:text-3xl">
                {slide.name}
              </h2>
              <p className="mx-auto mt-3 max-w-xl text-pretty text-sm text-white/85 sm:mx-0 sm:text-base">
                {slide.description}
              </p>
              <button
                type="button"
                className="mt-4 rounded-lg bg-sky-500 px-4 py-2.5 text-sm font-semibold text-white shadow hover:bg-sky-400"
              >
                Buy Now!
              </button>
              <p className="mt-3 text-xs text-white/60">
                {heroIndex + 1} / {n}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={goNext}
            className="shrink-0 self-center rounded-lg px-1 py-6 text-2xl text-white/90 hover:bg-white/10 sm:px-2 sm:text-3xl"
            aria-label="Next phone"
          >
            ›
          </button>
        </div>
      </article>

      <article className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
        <div className="grid lg:grid-cols-[220px_1fr]">
          <ul className="flex list-none flex-row overflow-x-auto border-b border-slate-200 lg:flex-col lg:border-b-0 lg:border-r">
            {['Featured Item', 'Best Seller', 'Summer Discount', 'Premium Product', 'Gift Ideas'].map(
              (label, i) => (
                <li
                  key={label}
                  className={`shrink-0 border-b border-slate-200 px-4 py-3 text-sm last:border-b-0 lg:last:border-b ${
                    i === 0
                      ? 'bg-sky-600 font-semibold text-white lg:border-b-slate-200'
                      : 'bg-slate-100 text-slate-600 lg:border-b-slate-200'
                  }`}
                >
                  {label}
                </li>
              ),
            )}
          </ul>
          <div className="flex flex-col items-center gap-6 bg-sky-600 p-6 text-white sm:flex-row sm:justify-between">
            <div className="min-w-0 text-center sm:text-left">
              <h3 className="text-3xl font-bold sm:text-4xl">Apple iPhone 6</h3>
              <p className="mx-auto mt-3 max-w-lg text-pretty text-sm text-white/90 sm:mx-0">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Praesent commodo cursus
                magna vel scelerisque.
              </p>
              <button
                type="button"
                className="mt-4 rounded-md bg-white px-4 py-2 text-sm font-bold text-sky-600 hover:bg-slate-50"
              >
                Read More
              </button>
            </div>
            <img
              src={featuredImage}
              alt="Apple iPhone"
              className="w-[min(220px,55%)] shrink-0 rounded-xl border border-white/20 object-cover shadow-lg sm:w-[220px]"
            />
          </div>
        </div>
      </article>

      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </section>
    </section>
  );
}

export default DashboardPage;
