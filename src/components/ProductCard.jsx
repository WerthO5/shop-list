import { Link } from 'react-router-dom';

export function ProductCard({ product }) {
  const discountedPrice = Math.round(product.price * (1 - product.discountPercentage / 100));

  return (
    <Link to={`/product/${product.id}`} className="product-link">
      <article className="card">
        <img src={product.thumbnail} alt={product.title} loading="lazy" />
        <div className="card-body">
          <h2>{product.title}</h2>
          <p>{product.description}</p>
          <div className="info-row">
            <span className="badge">Цена: <strong>{product.price}₽</strong></span>
            <span className="badge">Скидка: <strong>{product.discountPercentage}%</strong></span>
            <span className="badge">В наличии: <strong>{product.stock}</strong></span>
          </div>
          <div className="info-row">
            <span className="badge">Цена со скидкой: <strong>{discountedPrice}₽</strong></span>
          </div>
        </div>
      </article>
    </Link>
  );
}
