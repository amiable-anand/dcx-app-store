import { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { useCart } from '../cart/CartContext';
import CartDrawer from './CartDrawer';
import Footer from './Footer';

const navItems = [
  { to: '/', label: 'Home' },
  { to: '/products', label: 'Products' },
  { to: '/account', label: 'My Account' },
];

function StoreLayout({ children }) {
  const { items, clearCart, removeItemAt } = useCart();
  const cartCount = items.length;
  const [cartOpen, setCartOpen] = useState(false);

  return (
    <div className="mx-auto w-[min(1120px,96%)] py-5 sm:py-6">
      <header className="overflow-hidden rounded-xl border border-slate-200/80 bg-white shadow-sm">
        <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-100 px-4 py-4 sm:px-6">
          <div className="flex items-center gap-3">
            <span className="text-2xl" aria-hidden>
              🏷
            </span>
            <div>
              <h1 className="text-2xl font-bold tracking-tight text-slate-700 sm:text-3xl">
                DCX-<span className="text-sky-600">App Store</span>
              </h1>
              <p className="text-sm text-slate-500">Phones, accessories, and more</p>
            </div>
          </div>
          <div className="flex flex-wrap items-end gap-3">
            <button
              type="button"
              onClick={() => setCartOpen(true)}
              className="flex min-w-[200px] flex-wrap items-center gap-2 rounded-lg bg-sky-600 px-3 py-2.5 text-left text-white shadow-sm transition hover:bg-sky-700 sm:min-w-0"
              aria-expanded={cartOpen}
              aria-label={`Open cart, ${cartCount} items`}
            >
              <span className="text-sm font-semibold">Cart</span>
              <span className="rounded-full bg-white/20 px-2 py-0.5 text-xs font-bold tabular-nums">
                {cartCount}
              </span>
              <span className="ml-auto text-xs text-white/90 sm:ml-0">View</span>
            </button>
            <form className="flex flex-wrap items-end gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2">
              <label className="flex flex-col gap-1 text-xs font-medium text-slate-600">
                Email
                <input
                  type="email"
                  placeholder="you@example.com"
                  className="min-w-[140px] rounded border border-slate-200 bg-white px-2 py-1.5 text-sm text-slate-900 outline-none ring-sky-500 focus:ring-2"
                />
              </label>
              <label className="flex flex-col gap-1 text-xs font-medium text-slate-600">
                Password
                <input
                  type="password"
                  placeholder="••••••••"
                  className="min-w-[120px] rounded border border-slate-200 bg-white px-2 py-1.5 text-sm text-slate-900 outline-none ring-sky-500 focus:ring-2"
                />
              </label>
              <button
                type="button"
                className="rounded-md bg-sky-600 px-3 py-1.5 text-sm font-semibold text-white hover:bg-sky-700"
              >
                Login
              </button>
            </form>
          </div>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-3 bg-gradient-to-b from-slate-50 to-slate-200/80 px-4 py-2.5 sm:px-6">
          <nav className="flex flex-wrap gap-4 text-sm font-medium">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  isActive
                    ? 'text-sky-600 underline decoration-2 underline-offset-4'
                    : 'text-slate-600 hover:text-sky-600'
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
          <form className="flex w-full max-w-sm gap-2 sm:w-auto">
            <input
              type="search"
              placeholder="Search…"
              className="min-w-0 flex-1 rounded-md border border-slate-300 bg-white px-3 py-1.5 text-sm outline-none ring-sky-500 focus:ring-2"
            />
            <button
              type="button"
              className="shrink-0 rounded-md border border-slate-300 bg-white px-3 py-1.5 text-sm font-medium text-slate-700 hover:bg-slate-50"
            >
              Search
            </button>
          </form>
        </div>
      </header>
      <main className="mt-5">{children}</main>
      <Footer />

      <CartDrawer
        open={cartOpen}
        onClose={() => setCartOpen(false)}
        items={items}
        clearCart={clearCart}
        removeItemAt={removeItemAt}
      />
    </div>
  );
}

export default StoreLayout;
