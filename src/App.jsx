import { useState } from 'react'
import { Route, Routes } from 'react-router-dom'
import Navbar from './Component/Navbar'
import Home from './Component/Home'
import About from './Component/About'
import Contact from './Component/Contact'
import Product from './Component/Product'
import ProductDetail from './Component/ProductDetail'
import Access from './Component/Access'
import Cart from './Component/Cart'
import Checkout from './Component/Checkout'
import Footer from './Component/Footer'

const isSameCartItem = (item, product) =>
  item.id === product.id &&
  (item.category ?? 'product') === (product.category ?? 'product')

const addItemToCart = (cart, product, quantity) => {
  const existingItem = cart.find((item) => isSameCartItem(item, product))
  const currentQuantity = existingItem?.cartQty ?? 0
  const cartQty = Math.min(product.qty, currentQuantity + quantity)

  if (existingItem) {
    return cart.map((item) =>
      isSameCartItem(item, product) ? { ...item, cartQty } : item
    )
  }

  return cartQty > 0 ? [...cart, { ...product, cartQty }] : cart
}

function App() {
  const [cart, setCart] = useState([])

  const handleAddToCart = (product, quantity = 1) => {
    setCart((currentCart) => addItemToCart(currentCart, product, quantity))
  }

  const handleDecreaseCartQuantity = (product) => {
    setCart((currentCart) =>
      currentCart
        .map((item) =>
          isSameCartItem(item, product)
            ? { ...item, cartQty: item.cartQty - 1 }
            : item
        )
        .filter((item) => item.cartQty > 0)
    )
  }

  const cartCount = cart.reduce((total, item) => total + item.cartQty, 0)

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar cartCount={cartCount} />
      <main className="flex-1 p-4">
        <Routes>
        <Route path="/" element={<Home />} />
          <Route path="/about" element={<About/>}/>
          <Route path="/contact" element={<Contact/>}/>
          <Route
            path="/product"
            element={
              <Product
                cart={cart}
                onAddToCart={handleAddToCart}
                onDecreaseCartQuantity={handleDecreaseCartQuantity}
                onClearCart={() => setCart([])}
              />
            }
          />
          <Route
            path="/products"
            element={
              <Product
                cart={cart}
                onAddToCart={handleAddToCart}
                onDecreaseCartQuantity={handleDecreaseCartQuantity}
                onClearCart={() => setCart([])}
              />
            }
          />
          <Route
            path="/accessory"
            element={
              <Access
                cart={cart}
                onAddToCart={handleAddToCart}
              />
            }
          />
          <Route
            path="/product/:id"
            element={<ProductDetail cart={cart} onAddToCart={handleAddToCart} />}
          />
          <Route
            path="/products/:id"
            element={<ProductDetail cart={cart} onAddToCart={handleAddToCart} />}
          />
          <Route
            path="/accessory/:id"
            element={<ProductDetail cart={cart} onAddToCart={handleAddToCart} />}
          />
          <Route
            path="/cart"
            element={
              <Cart
                cart={cart}
                onAddToCart={handleAddToCart}
                onDecreaseCartQuantity={handleDecreaseCartQuantity}
              />
            }
          />
          <Route path="/checkout" element={<Checkout cart={cart} setCart={setCart} />} />
          <Route path="*" element={<h1>Page Not Found</h1>} />
        </Routes>
      </main>
      <Footer />
    </div>
  )
}

export default App
