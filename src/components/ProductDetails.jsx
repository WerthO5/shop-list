import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useParams, Link } from 'react-router-dom';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import { Navigation, Pagination } from 'swiper/modules';
import { fetchProduct } from '../../products/productsSlice.js';

export function ProductDetails() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const { product, detailStatus, detailError } = useSelector((state) => state.products);

  useEffect(() => {
    if (id) {
      dispatch(fetchProduct(id));
    }
  }, [dispatch, id]);

  if (detailStatus === 'loading') {
    return <div className="loader">Загрузка товара...</div>;
  }

  if (detailStatus === 'failed') {
    return <div className="error-message">Ошибка: {detailError}</div>;
  }

  if (!product) {
    return <div className="empty-state">Товар не найден.</div>;
  }

  const discountedPrice = Math.round(product.price * (1 - product.discountPercentage / 100));

  return (
    <section className="app-shell">
      <Link to="/" className="back-link">← Назад к списку</Link>
      <div className="product-page">
        <div className="image-wrap">
          <Swiper
            modules={[Navigation, Pagination]}
            navigation
            pagination={{ clickable: true }}
            spaceBetween={16}
            slidesPerView={1}
          >
            {product.images.map((src, index) => (
              <SwiperSlide key={index}>
                <img src={src} alt={`${product.title} ${index + 1}`} className="image-cover" />
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
        <div className="info-box">
          <h2>{product.title}</h2>
          <p>{product.description}</p>
          <div className="info-grid">
            <div className="info-block">
              <strong>Цена</strong>
              <span>{product.price}₽</span>
            </div>
            <div className="info-block">
              <strong>Цена со скидкой</strong>
              <span>{discountedPrice}₽</span>
            </div>
            <div className="info-block">
              <strong>Скидка</strong>
              <span>{product.discountPercentage}%</span>
            </div>
            <div className="info-block">
              <strong>В наличии</strong>
              <span>{product.stock}</span>
            </div>
            <div className="info-block">
              <strong>Категория</strong>
              <span>{product.category}</span>
            </div>
            <div className="info-block">
              <strong>Бренд</strong>
              <span>{product.brand}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
