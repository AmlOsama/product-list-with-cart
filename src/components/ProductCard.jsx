// function ProductCard({ image, category, name, price }) {
//   return (
//     <div className="card">

//       <div className="card__image-wrapper">
//         <img
//           src={image.desktop}
//           alt={name}
//           className="card__image"
//         />
//         <button className="card__btn">
//           🛒 Add to Cart
//         </button>
//       </div>

//       <div className="card__info">
//         <span className="card__category">{category}</span>
//         <h3 className="card__name">{name}</h3>
//         <p className="card__price">${price.toFixed(2)}</p>
//       </div>

//     </div>
//   );
// }

// export default ProductCard;

function ProductCard({ image, category, name, price, onAddToCart }) {
  return (
    <div className="card">
      <div className="card__image-wrapper">
        <img src={image.desktop} alt={name} className="card__image" />
        <button
          className="card__btn"
          onClick={() => onAddToCart({ name, price })}
        >
          🛒 Add to Cart
        </button>
      </div>
      <div className="card__info">
        <span className="card__category">{category}</span>
        <h3 className="card__name">{name}</h3>
        <p className="card__price">${price.toFixed(2)}</p>
      </div>
    </div>
  )
}

export default ProductCard


