import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import products, { DISCOUNT_PERCENT, getSalePrice } from '../Data/Product';
import accessories from '../Data/Acceserice';

function Product({ cart, onAddToCart, onDecreaseCartQuantity, onClearCart }) {
  const [isCartOpen, setIsCartOpen] = useState(false);

  const totalItems = cart.reduce((sum, item) => sum + item.cartQty, 0);
  const totalPrice = cart.reduce((sum, item) => sum + item.price * item.cartQty, 0);
  const sections = [
    { title: 'Laptops', items: products, category: 'product' },
    { title: 'Accessories', items: accessories, category: 'accessory' },
  ];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800">
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-slate-900">Laptops & Accessories</h2>
          <p className="text-sm text-slate-500 mt-1">
            Browse laptops and accessories in one place
          </p>
        </div>

        {sections.map(({ title, items, category }) => (
          <section key={category} className="mb-10">
            <h3 className="mb-4 text-xl font-semibold text-slate-900">{title}</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {items.map((pro) => {
                const itemInCart = cart.find(
                  (item) => item.id === pro.id && (item.category ?? 'product') === category
                );
                const isOutOfStock = itemInCart && itemInCart.cartQty >= pro.qty;
                const detailLink = category === 'product'
                  ? `/product/${pro.id}`
                  : `/accessory/${pro.id}`;

                return (
                  <div
                    key={`${category}-${pro.id}`}
                    className="bg-white rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow duration-200 flex flex-col overflow-hidden"
                  >
                    <div className="relative bg-slate-100 aspect-[3/2] overflow-hidden">
                      {detailLink ? (
                        <Link to={detailLink} aria-label={`View ${pro.name} details`}>
                          <img
                            src={pro.image}
                            alt={pro.name}
                            className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                          />
                        </Link>
                      ) : (
                        <img
                          src={pro.image}
                          alt={pro.name}
                          className="w-full h-full object-cover"
                        />
                      )}
                      {category === 'product' && (
                        <span className="absolute top-3 left-3 bg-indigo-600/90 text-white text-xs font-semibold px-2.5 py-1 rounded-full shadow-sm">
                          {DISCOUNT_PERCENT}% OFF
                        </span>
                      )}
                    </div>

                    <div className="p-5 flex-1 flex flex-col justify-between">
                      <div>
                        {detailLink ? (
                          <Link
                            to={detailLink}
                            className="text-lg font-semibold text-slate-900 line-clamp-1 hover:text-indigo-600"
                          >
                            {pro.name}
                          </Link>
                        ) : (
                          <h4 className="text-lg font-semibold text-slate-900 line-clamp-1">
                            {pro.name}
                          </h4>
                        )}

                        <p className="text-2xl font-bold text-indigo-600 mt-2">
                          ${getSalePrice(pro).toFixed(2)}
                        </p>

                        <del className="text-[18px] font-bold text-indigo-600 mt-2">
                          ${Number(pro.price).toFixed(2)}
                        </del>

                        {pro.spec && (
                          <p className="text-sm text-slate-600 mt-2 line-clamp-3">
                            {pro.spec}
                          </p>
                        )}

                        <p className="text-xs text-slate-500 mt-1">
                          In Stock: <span className="font-medium text-slate-700">{pro.qty} units</span>
                        </p>
                      </div>

                      <div className="mt-5 pt-4 border-t border-slate-100 flex gap-2">
                        {detailLink && (
                          <Link
                            to={detailLink}
                            className="flex-1 px-3 py-2 text-sm font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition"
                          >
                            View Detail
                          </Link>
                        )}
                        <button
                          type="button"
                          disabled={isOutOfStock}
                          onClick={() => onAddToCart({ ...pro, category })}
                          className={`${detailLink ? 'flex-1' : 'w-full'} px-3 py-2 text-sm font-medium rounded-lg transition ${
                            isOutOfStock
                              ? 'bg-slate-300 text-slate-500 cursor-not-allowed'
                              : 'bg-indigo-600 hover:bg-indigo-700 text-white cursor-pointer'
                          }`}
                        >
                          {isOutOfStock ? 'Max Stock' : 'Add to Cart'}
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        ))}
      </main>
    </div>
  );
}

export default Product;