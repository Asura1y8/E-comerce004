import React from 'react';
import accessories from '../Data/Acceserice';

function Access({ cart = [], onAddToCart }) {
  const handleAddToCart = (item) => {
    onAddToCart({ ...item, category: 'accessory' });
  };

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Section Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-slate-900">Accessories</h1>
        <p className="text-sm text-slate-500 mt-1">
          Showing {accessories.length} available accessories
        </p>
      </div>

      {/* Responsive 4-Column Card Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {accessories.map((pro) => {
          const itemInCart = cart.find(
            (item) => item.id === pro.id && item.category === 'accessory'
          );
          const isOutOfStock = itemInCart && itemInCart.cartQty >= pro.qty;

          return (
            <div
              key={pro.id}
              className="bg-white rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow duration-200 flex flex-col overflow-hidden"
            >
              {/* Image */}
              <div className="relative bg-slate-100 aspect-[3/2] overflow-hidden">
                <img
                  src={pro.image}
                  alt={pro.name}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                />
              </div>

              {/* Card Body */}
              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="text-lg font-semibold text-slate-900 line-clamp-1">
                    {pro.name}
                  </h3>

                  <p className="text-2xl font-bold text-indigo-600 mt-2">
                    ${Number(pro.price).toFixed(2)}
                  </p>

                  <p className="text-xs text-slate-500 mt-1">
                    Quantity:{' '}
                    <span className="font-medium text-slate-700">
                      {pro.qty} units
                    </span>
                  </p>
                </div>

                {/* Buttons */}
                <div className="mt-5 pt-4 border-t border-slate-100 flex gap-2">
                  <button
                    type="button"
                    disabled={isOutOfStock}
                    onClick={() => handleAddToCart(pro)}
                    className={`w-full px-3 py-2 text-sm font-medium rounded-lg transition ${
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
  );
}

export default Access;