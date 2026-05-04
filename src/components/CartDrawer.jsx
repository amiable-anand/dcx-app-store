function CartDrawer({ open, onClose, items, clearCart, removeItemAt }) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end" role="dialog" aria-modal="true" aria-label="Shopping cart">
      <button
        type="button"
        className="absolute inset-0 bg-slate-900/50 backdrop-blur-[1px]"
        onClick={onClose}
        aria-label="Close cart overlay"
      />
      <aside className="relative flex h-full w-full max-w-md flex-col border-l border-slate-200 bg-white shadow-2xl">
        <div className="flex items-center justify-between border-b border-slate-100 px-4 py-3">
          <h2 className="text-lg font-bold text-slate-800">Your cart</h2>
          <button
            type="button"
            onClick={onClose}
            className="rounded-md p-2 text-slate-500 hover:bg-slate-100 hover:text-slate-800"
            aria-label="Close cart"
          >
            ✕
          </button>
        </div>

        <div className="min-h-0 flex-1 overflow-y-auto p-4">
          {items.length === 0 ? (
            <p className="text-sm text-slate-600">No items yet. Add products from the Products page.</p>
          ) : (
            <ul className="space-y-3">
              {items.map((item, index) => (
                <li
                  key={`${item.id}-${index}`}
                  className="flex gap-3 rounded-lg border border-slate-100 bg-slate-50/80 p-3"
                >
                  <img
                    src={item.image}
                    alt=""
                    className="h-16 w-16 shrink-0 rounded-md border border-slate-200 object-cover"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="font-semibold text-slate-800">{item.title}</p>
                    <p className="text-sm font-medium text-sky-700">${item.price.toFixed(2)}</p>
                    <button
                      type="button"
                      onClick={() => removeItemAt(index)}
                      className="mt-1 text-xs font-medium text-red-600 hover:underline"
                    >
                      Remove
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {items.length > 0 && (
          <div className="border-t border-slate-100 p-4">
            <div className="mb-3 flex justify-between text-sm">
              <span className="text-slate-600">Subtotal</span>
              <span className="font-bold text-slate-900">
                ${items.reduce((sum, p) => sum + (Number(p.price) || 0), 0).toFixed(2)}
              </span>
            </div>
            <button
              type="button"
              onClick={() => {
                clearCart();
              }}
              className="w-full rounded-md border border-slate-300 bg-white py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"
            >
              Clear cart
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}

export default CartDrawer;
