import { Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faIcons,
  faLaptop,
  faKeyboard,
  faPlug,
  faBriefcase,
  faShieldHalved,
  faTruckFast,
  faHeadset,
} from "@fortawesome/free-solid-svg-icons";

const categories = [
  { name: "Laptops", slug: "laptops", count: "24 Models", icon: faLaptop },
  { name: "Keyboards & Mice", slug: "peripherals", count: "40+ Items", icon: faKeyboard },
  { name: "Chargers & Docks", slug: "power-docks", count: "18 Items", icon: faPlug },
  { name: "Bags & Sleeves", slug: "bags", count: "15 Items", icon: faBriefcase },
];

const featuredProducts = [
  {
    id: 1,
    name: "ProBook 15 Ultra",
    category: "Laptop",
    specs: "Core i7 • 16GB • 512GB SSD",
    price: 899,
    badge: "Best Seller",
    image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 2,
    name: "Nitro Gaming 16",
    category: "Gaming Laptop",
    specs: "Ryzen 7 • RTX 4060 • 16GB",
    price: 1149,
    badge: "Hot Deal",
    image: "https://images.unsplash.com/photo-1603302576837-37561b2e2302?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 3,
    name: "AirSlim 14",
    category: "Ultrabook",
    specs: "Core i5 • 16GB • 512GB SSD",
    price: 729,
    badge: null,
    image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 4,
    name: "MechKey TKL Wireless",
    category: "Keyboard",
    specs: "Hot-Swappable • Tri-Mode RGB",
    price: 79,
    badge: "New",
    image: "https://images.unsplash.com/photo-1595225476474-87563907a212?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 5,
    name: "ErgoPro Wireless Mouse",
    category: "Mouse",
    specs: "4000 DPI • USB-C Rechargeable",
    price: 45,
    badge: null,
    image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 6,
    name: "100W GaN Fast Charger",
    category: "Power",
    specs: "3x USB-C • 1x USB-A PD 3.0",
    price: 39,
    badge: null,
    image: "https://images.unsplash.com/photo-1583863788434-e58a36330cf0?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 7,
    name: "7-in-1 USB-C Hub",
    category: "Adapter",
    specs: "4K HDMI • 100W PD • SD Reader",
    price: 35,
    badge: "Popular",
    image: "https://images.unsplash.com/photo-1625842268584-8f3296236761?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 8,
    name: "Urban Tech Backpack 16\"",
    category: "Bag",
    specs: "Water-Resistant • Padded Slot",
    price: 55,
    badge: null,
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=600&q=80",
  },
];

function Home() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      {/* 1. Hero Section */}
      <section className="bg-gradient-to-br from-slate-900 via-slate-800 to-blue-950 text-white">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:flex lg:items-center lg:justify-between lg:px-8 lg:py-24">
          <div className="max-w-2xl">
            <span className="inline-block rounded-full bg-blue-500/20 px-3.5 py-1 text-xs font-semibold tracking-wide text-blue-300 uppercase">
              New 2026 Tech Lineup
            </span>
            <h1 className="mt-4 text-4xl font-extrabold tracking-tight sm:text-5xl">
              Power Your Setup with the Right Laptop &amp; Gear
            </h1>
            <p className="mt-4 text-lg text-slate-300">
              Explore high-performance laptops, mechanical keyboards, fast chargers, and
              everyday accessories backed by official warranty and local support.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                to="/product?category=laptops"
                className="rounded-lg bg-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-500"
              >
                Shop Laptops
              </Link>
              <Link
                to="/product?category=accessories"
                className="rounded-lg border border-slate-600 bg-slate-800/60 px-6 py-3 text-sm font-semibold text-white transition hover:border-slate-400 hover:bg-slate-800"
              >
                Browse Accessories
              </Link>
            </div>
          </div>

          {/* Hero Feature Card */}
          <div className="mt-10 lg:mt-0 lg:w-5/12">
            <div className="overflow-hidden rounded-2xl border border-slate-700/80 bg-slate-800/60 p-4 shadow-2xl backdrop-blur">
              <img
                src="https://images.unsplash.com/photo-1525547719571-a2d4ac8945e2?auto=format&fit=crop&w=900&q=80"
                alt="Modern laptop workspace setup"
                className="h-64 w-full rounded-xl object-cover"
              />
              <div className="mt-4 flex items-center justify-between px-1">
                <div>
                  <p className="text-xs font-medium text-blue-400">Bundle Offer</p>
                  <p className="text-sm font-semibold text-white">
                    Save 15% on Laptop + Mouse + Sleeve
                  </p>
                </div>
                <Link
                  to="/product"
                  className="text-xs font-semibold text-blue-300 hover:text-white"
                >
                  Explore →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Shop by Category */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold tracking-tight text-slate-900">
            Shop by Category
          </h2>
          <Link
            to="/product"
            className="text-sm font-semibold text-blue-600 hover:text-blue-500"
          >
            All Categories →
          </Link>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((cat) => (
            <Link
              key={cat.slug}
              to={`/product?category=${cat.slug}`}
              className="group flex items-center gap-4 rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-blue-500 hover:shadow-md"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-lg bg-blue-50 text-xl text-blue-600 transition group-hover:bg-blue-600 group-hover:text-white">
                <FontAwesomeIcon icon={cat.icon} aria-hidden="true" />
              </span>
              <div>
                <h3 className="font-semibold text-slate-900 group-hover:text-blue-600">
                  {cat.name}
                </h3>
                <p className="text-xs text-slate-500">{cat.count}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 3. Featured Products (2 rows x 4 columns on desktop) */}
      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between">
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-slate-900">
              Featured Laptops &amp; Accessories
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Top-rated machines and gear ready for work, study, and gaming.
            </p>
          </div>
          <Link
            to="/product"
            className="text-sm font-semibold text-blue-600 hover:text-blue-500"
          >
            View All →
          </Link>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {featuredProducts.map((item) => (
            <article
              key={item.id}
              className="group flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm transition-shadow duration-200 hover:shadow-md"
            >
              {/* Product Image */}
              <Link
                to="/product"
                className="relative aspect-[3/2] overflow-hidden bg-slate-100"
                aria-label={`View ${item.name}`}
              >
                <img
                  src={item.image}
                  alt={item.name}
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
                {item.badge && (
                  <span className="absolute top-3 left-3 rounded-full bg-indigo-600/90 px-2.5 py-1 text-xs font-semibold text-white shadow-sm">
                    {item.badge}
                  </span>
                )}
              </Link>

              {/* Card Body */}
              <div className="flex flex-1 flex-col justify-between p-5">
                <span className="text-xs font-medium text-indigo-600">
                  {item.category}
                </span>
                <h3 className="mt-1 text-lg font-semibold text-slate-900 line-clamp-1">
                  <Link to="/product" className="hover:text-indigo-600">
                    {item.name}
                  </Link>
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 line-clamp-3">
                  {item.specs}
                </p>
                <p className="mt-1 text-xs text-slate-500">In Stock</p>

                {/* Price & Action */}
                <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4">
                  <p className="text-2xl font-bold text-indigo-600">
                    ${item.price.toFixed(2)}
                  </p>
                  <Link
                    to="/product"
                    className="rounded-lg bg-indigo-600 px-3 py-2 text-sm font-medium text-white transition hover:bg-indigo-700"
                  >
                    View
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 4. Trust Highlights */}
      <section className="border-t border-slate-200 bg-white">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-4 py-12 sm:grid-cols-3 sm:px-6 lg:px-8">
          <div className="flex items-start gap-4">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-lg text-blue-600">
              <FontAwesomeIcon icon={faShieldHalved} aria-hidden="true" />
            </div>
            <div>
              <h4 className="font-bold text-slate-900">1-Year Official Warranty</h4>
              <p className="mt-1 text-sm text-slate-500">
                100% genuine hardware backed by local repair and replacement service.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-lg text-blue-600">
              <FontAwesomeIcon icon={faTruckFast} aria-hidden="true" />
            </div>
            <div>
              <h4 className="font-bold text-slate-900">Fast Local Delivery</h4>
              <p className="mt-1 text-sm text-slate-500">
                Same-day dispatch on all in-stock laptops and accessories.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-lg text-blue-600">
              <FontAwesomeIcon icon={faHeadset} aria-hidden="true" />
            </div>
            <div>
              <h4 className="font-bold text-slate-900">Free Setup &amp; Support</h4>
              <p className="mt-1 text-sm text-slate-500">
                OS activation, drivers, and essential software configured out of the box.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;