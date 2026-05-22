import { useState } from 'react'
import ProductCard from './components/ProductCard'
import Cart from './components/Cart'

const products = [
  { image: { desktop: '/assets/image-waffle-desktop.jpg' }, name: 'Waffle with Berries', category: 'Waffle', price: 6.50 },
  { image: { desktop: '/assets/image-creme-brulee-desktop.jpg' }, name: 'Vanilla Bean Crème Brûlée', category: 'Crème Brûlée', price: 7.00 },
  { image: { desktop: '/assets/image-macaron-desktop.jpg' }, name: 'Macaron Mix of Five', category: 'Macaron', price: 8.00 },
  { image: { desktop: '/assets/image-tiramisu-desktop.jpg' }, name: 'Classic Tiramisu', category: 'Tiramisu', price: 5.50 },
  { image: { desktop: '/assets/image-baklava-desktop.jpg' }, name: 'Pistachio Baklava', category: 'Baklava', price: 4.00 },
  { image: { desktop: '/assets/image-meringue-desktop.jpg' }, name: 'Lemon Meringue Pie', category: 'Pie', price: 5.00 },
  { image: { desktop: '/assets/image-cake-desktop.jpg' }, name: 'Red Velvet Cake', category: 'Cake', price: 4.50 },
  { image: { desktop: '/assets/image-brownie-desktop.jpg' }, name: 'Salted Caramel Brownie', category: 'Brownie', price: 4.50 },
  { image: { desktop: '/assets/image-panna-cotta-desktop.jpg' }, name: 'Vanilla Panna Cotta', category: 'Panna Cotta', price: 6.50 },
]

function App() {
  const [cartItems, setCartItems] = useState([])

  function handleAddToCart(product) {
    setCartItems([...cartItems, product])
  }

  function handleRemove(name) {
    setCartItems(cartItems.filter((item) => item.name !== name))
  }

  function handleConfirmOrder() {
    console.log('Order Confirmed', cartItems)
    setCartItems([])
  }

  return (
    <div className="layout">
      <section>
        <h1>Desserts</h1>
        <div className="product-grid">
          {products.map((product) => (
            <ProductCard
              key={product.name}
              image={product.image}
              category={product.category}
              name={product.name}
              price={product.price}
              onAddToCart={handleAddToCart}
            />
          ))}
        </div>
      </section>

      <Cart
        cartItems={cartItems}
        onRemove={handleRemove}
        onConfirmOrder={handleConfirmOrder}
      />
    </div>
  )
}

export default App