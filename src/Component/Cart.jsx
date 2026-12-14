import { Link } from 'react-router-dom'

function Cart({ cart, onAddToCart, onDecreaseCartQuantity }) {
  const getItemPrice = (item) =>
    (item.category ?? 'product') === 'product' && typeof item.salePrice === 'number'
      ? item.salePrice
      : item.price
  const total = cart.reduce((sum, item) => sum + getItemPrice(item) * item.cartQty, 0)

  return (
    <section className="mx-auto max-w-5xl py-8 text-slate-800">
      <h1 className="mb-6 text-3xl font-bold text-slate-900">Your Cart</h1>

      {cart.length === 0 ? (
        <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center">
          <p className="text-lg text-slate-500">Your cart is empty.</p>
          <Link
            to="/product"
            className="mt-4 inline-block rounded-lg bg-indigo-600 px-6 py-2.5 font-medium text-white transition hover:bg-indigo-700"
          >
            Browse Products
          </Link>
        </div>
      ) : (
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <ul className="divide-y divide-slate-200">
            {cart.map((item) => (
              <li
                key={`${item.category ?? 'product'}-${item.id}`}
                className="flex flex-wrap items-center justify-between gap-4 py-4"
              >
                <div>
                  <h2 className="font-semibold text-slate-900">{item.name}</h2>
                  <p className="text-sm text-slate-500">
                    ${getItemPrice(item).toFixed(2)} each
                  </p>
                </div>

                <div className="flex items-center gap-4">
                  <div className="flex items-center rounded-lg border border-slate-300">
                    <button
                      type="button"
                      onClick={() => onDecreaseCartQuantity(item)}
                      aria-label={`Decrease ${item.name} quantity`}
                      className="px-3 py-2 font-bold hover:bg-slate-100"
                    >
                      -
                    </button>
                    <span className="px-3 py-2">{item.cartQty}</span>
                    <button
                      type="button"
                      onClick={() => onAddToCart(item)}
                      disabled={item.cartQty >= item.qty}
                      aria-label={`Increase ${item.name} quantity`}
                      className="px-3 py-2 font-bold hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-40"
                    >
                      +
                    </button>
                  </div>
                  <span className="w-24 text-right font-semibold">
                    ${(getItemPrice(item) * item.cartQty).toFixed(2)}
                  </span>
                </div>
              </li>
            ))}
          </ul>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-4 border-t border-slate-200 pt-5">
            <Link
              to="/product"
              className="text-sm font-medium text-indigo-600 hover:text-indigo-700"
            >
              Continue Shopping
            </Link>
            <div className="flex items-center gap-5">
              <p className="text-lg font-bold">
                Total: <span className="text-indigo-600">${total.toFixed(2)}</span>
              </p>
              <Link
                to="/checkout"
                className="rounded-lg bg-indigo-600 px-5 py-3 font-semibold text-white transition hover:bg-indigo-700"
              >
                Checkout
              </Link>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}

export default Cart
