import { useState } from 'react';
import { NavLink } from 'react-router-dom';

function Navbar({ cartCount = 0 }) {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Product', path: '/product' },
    { name: 'Contact', path: '/contact' },
  ];

  // Dynamic styling for active vs. inactive links
  const desktopLinkClass = ({ isActive }) =>
    `relative py-2 text-sm font-medium transition-colors duration-200 ${
      isActive
        ? 'text-indigo-600 after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-full after:bg-indigo-600'
        : 'text-gray-600 hover:text-indigo-600'
    }`;

  const mobileLinkClass = ({ isActive }) =>
    `block rounded-lg px-4 py-2.5 text-base font-medium transition-colors ${
      isActive
        ? 'bg-indigo-50 text-indigo-600'
        : 'text-gray-700 hover:bg-gray-50 hover:text-indigo-600'
    }`;

  return (
    <header className="sticky top-0 z-50 w-full border-b border-gray-200/80 bg-white/90 backdrop-blur-md">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        
        {/* Brand Logo */}
        <NavLink to="/" className="flex items-center gap-3 group">
          <img
            src="https://i.pinimg.com/736x/df/c9/3c/dfc93c50c6ac1ae9eb72dd1ea70f64a0.jpg"
            alt="Brand Logo"
            className="h-10 w-10 rounded-full object-cover ring-2 ring-indigo-100 transition-transform duration-200 group-hover:scale-105"
          />
          <span className="text-xl font-bold tracking-tight text-gray-900">
            Smart Tech Store<span className="text-indigo-600">.</span>
          </span>
        </NavLink>

        {/* Desktop Navigation */}
        <ul className="hidden md:flex md:items-center md:gap-8">
          {navItems.map((item) => (
            <li key={item.name}>
              <NavLink to={item.path} className={desktopLinkClass}>
                {item.name}
              </NavLink>
            </li>
          ))}
        </ul>

        {/* Desktop Cart Button */}
        <div className="hidden md:block">
          <NavLink
            to="/cart"
            className="inline-flex items-center gap-2 rounded-full bg-indigo-600 px-5 py-2.5 text-sm font-medium text-white shadow-sm transition-all hover:bg-indigo-700 hover:shadow active:scale-95"
          >
            <svg
              className="h-4 w-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
              />
            </svg>
            <span>Cart</span>
            {cartCount > 0 && (
              <span className="ml-0.5 rounded-full bg-white px-2 py-0.5 text-xs font-bold text-indigo-600">
                {cartCount}
              </span>
            )}
          </NavLink>
        </div>

        {/* Mobile Right Actions (Quick Cart Icon + Hamburger) */}
        <div className="flex items-center gap-2 md:hidden">
          <NavLink
            to="/cart"
            aria-label="Cart"
            className="relative rounded-lg p-2 text-gray-600 hover:bg-gray-100 hover:text-indigo-600"
          >
            <svg
              className="h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
              />
            </svg>
            {cartCount > 0 && (
              <span className="absolute top-1 right-1 flex h-4 w-4 items-center justify-center rounded-full bg-indigo-600 text-[10px] font-bold text-white">
                {cartCount}
              </span>
            )}
          </NavLink>

          <button
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle Menu"
            className="inline-flex items-center justify-center rounded-lg p-2 text-gray-600 hover:bg-gray-100 hover:text-gray-900 focus:outline-none"
          >
            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              {isOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </nav>

      {/* Mobile Dropdown Menu */}
      {isOpen && (
        <div className="border-t border-gray-100 bg-white px-4 pt-2 pb-5 shadow-lg md:hidden">
          <ul className="space-y-1">
            {navItems.map((item) => (
              <li key={item.name}>
                <NavLink
                  to={item.path}
                  onClick={() => setIsOpen(false)}
                  className={mobileLinkClass}
                >
                  {item.name}
                </NavLink>
              </li>
            ))}
          </ul>
          <div className="mt-4 border-t border-gray-100 pt-4">
            <NavLink
              to="/cart"
              onClick={() => setIsOpen(false)}
              className="flex w-full items-center justify-center gap-2 rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-indigo-700"
            >
              <svg
                className="h-4 w-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
                />
              </svg>
              <span>Cart {cartCount > 0 ? `(${cartCount})` : ''}</span>
            </NavLink>
          </div>
        </div>
      )}
    </header>
  );
}

export default Navbar;