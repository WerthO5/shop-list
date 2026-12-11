import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Routes, Route, Link, useNavigate } from 'react-router-dom';
import { fetchProducts, setFilter, setSort, setPage } from '../products/productsSlice.js';
import { ProductCard } from './components/ProductCard.jsx';
import { Pagination } from './components/Pagination.jsx';
import { ProductDetails } from './components/ProductDetails.jsx';

const ITEMS_PER_PAGE = 12;

function HomePage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { items, status, error, page, total, filter, sort } = useSelector((state) => state.products);

  useEffect(() => {
    dispatch(fetchProducts({ limit: ITEMS_PER_PAGE, skip: page * ITEMS_PER_PAGE }));
  }, [dispatch, page]);

  const onSearchChange = (event) => {
    dispatch(setFilter(event.target.value));
  };

  const onSortChange = (event) => {
    dispatch(setSort(event.target.value));
  };

  const visibleProducts = items.filter((item) => {
    const text = filter.trim().toLowerCase();
    if (!text) return true;
    return item.title.toLowerCase().includes(text) || item.description.toLowerCase().includes(text);
  });

  const shownProducts = [...visibleProducts].sort((a, b) => {
    if (sort === 'price') {
      return a.price - b.price;
    }
    if (sort === 'stock') {
      return a.stock - b.stock;
    }
    return a.title.localeCompare(b.title, 'ru', { sensitivity: 'base' });
  });

  const pageCount = Math.ceil(total / ITEMS_PER_PAGE);

  const onPageChange = ({ selected }) => {
    dispatch(setPage(selected));
    navigate(`/?page=${selected + 1}`, { replace: true });
  };

  return (
    <main className="app-shell">
      <header>
        <div>
          <h1>Список товаров</h1>
          <p>Всего товаров: {total}</p>
        </div>
        <div className="header-actions">
          <input
            type="search"
            value={filter}
            onChange={onSearchChange}
            placeholder="Поиск по названию или описанию"
          />
          <select value={sort} onChange={onSortChange}>
            <option value="title">Сортировать по названию</option>
            <option value="price">Сортировать по цене</option>
            <option value="stock">Сортировать по количеству</option>
          </select>
        </div>
      </header>

      {status === 'loading' && <div className="loader">Загрузка данных...</div>}
      {status === 'failed' && <div className="error-message">Ошибка: {error}</div>}

      {status === 'succeeded' && shownProducts.length === 0 && (
        <div className="empty-state">Ничего не найдено по заданным фильтрам.</div>
      )}

      {status === 'succeeded' && shownProducts.length > 0 && (
        <section className="products">
          {shownProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </section>
      )}

      {status === 'succeeded' && (
        <Pagination pageCount={pageCount} currentPage={page} onPageChange={onPageChange} />
      )}
    </main>
  );
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/product/:id" element={<ProductDetails />} />
      <Route path="*" element={<div className="app-shell"><Link to="/">Вернуться на главную</Link></div>} />
    </Routes>
  );
}

export default App;
