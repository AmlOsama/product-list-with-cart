// // src/components/Cart.jsx

// function Cart() {
//   return (
//     <aside className="cart">
//       <h2 className="cart__title">Your Cart (0)</h2>

//       <div className="cart__empty">
//         <img src="/assets/illustration-empty-cart.svg" alt="empty cart" />
//         <p>Your added items will appear here</p>
//       </div>

//     </aside>
//   )
// }

// export default Cart

function Cart({ cartItems, onRemove, onConfirmOrder }) {
  return (
    <aside className="cart">
      <h2 className="cart__title">Your Cart ({cartItems.length})</h2>

      {cartItems.length === 0 ? (

        <div className="cart__empty">
          <img src="/assets/illustration-empty-cart.svg" alt="empty cart" />
          <p>Your added items will appear here</p>
        </div>

      ) : (
        <>
          <ul className="cart__list">
            {cartItems.map((item) => (
              <li key={item.name} className="cart__item">
                <div className="cart__item-info">
                  <p className="cart__item-name">{item.name}</p>
                  <p className="cart__item-price">${item.price.toFixed(2)}</p>
                </div>
                <button
                  className="cart__item-remove"
                  onClick={() => onRemove(item.name)}
                >
                  ✕
                </button>
              </li>
            ))}
          </ul>

          <button className="cart__confirm" onClick={onConfirmOrder}>
            Confirm Order
          </button>
        </>
      )}

    </aside>
  )
}

export default Cart