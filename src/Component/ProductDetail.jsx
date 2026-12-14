import React, { useState } from 'react';
import { useParams, Link, useLocation } from 'react-router-dom';
import products, { DISCOUNT_PERCENT, getSalePrice } from '../Data/Product';
import accessories from '../Data/Acceserice';

function ProductDetail({ cart, onAddToCart }) {
  const { id } = useParams(); // Gets the :id from the URL (e.g., /product/1)
  const location = useLocation();
  const isAccessory = location.pathname.startsWith('/accessory/');
  const category = isAccessory ? 'accessory' : 'product';
  const catalog = isAccessory ? accessories : products;
  const [quantity, setQuantity] = useState(1);
  const [addedMessage, setAddedMessage] = useState(false);

  // Find the matching product by ID
  const product = catalog.find((item) => item.id === Number(id));
  const quantityInCart =
    cart.find(
      (item) =>
        item.id === product?.id && (item.category ?? 'product') === category
    )?.cartQty ?? 0;
  const availableQuantity = product ? product.qty - quantityInCart : 0;

  // Fallback if user visits an invalid ID like /product/999
  if (!product) {
    return (
      <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-6 text-center">
        <h2 className="text-2xl font-bold text-slate-900">Product Not Found</h2>
        <p className="text-slate-500 mt-2">
          The product you are looking for does not exist or has been removed.
        </p>
        <Link
          to="/product"
          className="mt-6 px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-medium rounded-lg transition"
        >
          Back to Store
        </Link>
      </div>
    );
  }

  const handleIncrease = () => {
    if (quantity < availableQuantity) {
      setQuantity((prev) => prev + 1);
    }
  };

  const handleDecrease = () => {
    if (quantity > 1) {
      setQuantity((prev) => prev - 1);
    }
  };

  const handleAdd = () => {
    onAddToCart({ ...product, category }, quantity);
    setAddedMessage(true);
    setTimeout(() => setAddedMessage(false), 2000);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 py-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back Navigation */}
        <Link
          to="/product"
          className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-indigo-600 mb-6 transition"
        >
          <span>← Back to Store</span>
        </Link>

        {/* Product Detail Card */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="grid grid-cols-1 md:grid-cols-2">
            {/* Left Side: Product Image */}
            <div className="bg-slate-100 p-6 sm:p-10 flex items-center justify-center relative">
              <img
                src={product.image}
                alt={product.name}
                className="w-full max-w-md rounded-xl object-cover shadow-sm"
              />
              {!isAccessory && (
                <span className="absolute top-6 left-6 bg-indigo-600 text-white text-xs font-semibold px-3 py-1 rounded-full shadow">
                  {DISCOUNT_PERCENT}% OFF
                </span>
              )}
            </div>

            {/* Right Side: Product Information */}
            <div className="p-6 sm:p-10 flex flex-col justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-indigo-600">
                  Product ID: #{product.id}
                </p>

                <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 mt-1">
                  {product.name}
                </h1>

                {isAccessory ? (
                  <p className="text-3xl font-bold text-indigo-600 mt-4">
                    ${product.price.toFixed(2)}
                  </p>
                ) : (
                  <div className="mt-4">
                    <p className="text-3xl font-bold text-indigo-600">
                      ${getSalePrice(product).toFixed(2)}
                    </p>
                    <del className="text-lg text-slate-500">
                      ${product.price.toFixed(2)}
                    </del>
                  </div>
                )}

                <div className="mt-4 flex items-center gap-2">
                  <span
                    className={`inline-block w-2.5 h-2.5 rounded-full ${
                      product.qty > 0 ? 'bg-emerald-500' : 'bg-red-500'
                    }`}
                  />
                  <span className="text-sm font-medium text-slate-700">
                    {product.qty > 0
                      ? `In Stock (${product.qty} units available)`
                      : 'Out of Stock'}
                  </span>
                </div>

                <hr className="my-6 border-slate-200" />

                <div>
                  <h3 className="text-sm font-semibold text-slate-900 uppercase tracking-wide">
                    Specifications
                  </h3>
                  <p className="text-slate-600 text-sm leading-relaxed mt-2">
                    <span className="font-medium text-slate-800">{product.spec}</span>
                  </p>
                </div>
              </div>

              {/* Quantity Selector & Action Buttons */}
              <div className="mt-8 pt-6 border-t border-slate-200">
                <div className="flex flex-wrap items-center gap-4">
                  {/* Quantity Controls */}
                  <div className="flex items-center border border-slate-300 rounded-lg bg-slate-50">
                    <button
                      type="button"
                      onClick={handleDecrease}
                      disabled={quantity <= 1}
                      className="px-4 py-2.5 text-slate-700 font-bold hover:bg-slate-200 disabled:opacity-40 rounded-l-lg cursor-pointer"
                    >
                      -
                    </button>
                    <span className="px-5 py-2.5 font-semibold text-slate-900">
                      {quantity}
                    </span>
                    <button
                      type="button"
                      onClick={handleIncrease}
                      disabled={quantity >= availableQuantity}
                      className="px-4 py-2.5 text-slate-700 font-bold hover:bg-slate-200 disabled:opacity-40 rounded-r-lg cursor-pointer"
                    >
                      +
                    </button>
                  </div>

                  {/* Add to Cart Button */}
                  <button
                    type="button"
                    onClick={handleAdd}
                    disabled={availableQuantity <= 0}
                    className="flex-1 bg-indigo-600 hover:bg-indigo-700 disabled:bg-slate-300 text-white font-semibold py-3 px-6 rounded-lg shadow-sm transition cursor-pointer"
                  >
                    {addedMessage
                      ? `✓ Added ${quantity} to Cart!`
                      : `Add to Cart — $${((isAccessory ? product.price : getSalePrice(product)) * quantity).toFixed(2)}`}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductDetail;