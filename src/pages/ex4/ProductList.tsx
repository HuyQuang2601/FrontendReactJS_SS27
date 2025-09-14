import { useSearchParams } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { products } from './products';

const ProductList = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialKeyword = searchParams.get('search') || '';
  const [keyword, setKeyword] = useState(initialKeyword);
  useEffect(() => {
    setKeyword(initialKeyword);
  }, [initialKeyword]);

  const handleSearch = () => {
    if (keyword.trim()) {
      setSearchParams({ search: keyword });
    } else {
      setSearchParams({});
    }
  };

  return (
    <div style={{ padding: '2rem' }}>
      <h1>🛍️ Danh sách sản phẩm</h1>

      <div style={{ marginBottom: '1rem' }}>
        <input
          type="text"
          value={keyword}
          onChange={e => setKeyword(e.target.value)}
          placeholder="Nhập từ khóa tìm kiếm..."
          style={{ padding: '0.5rem', width: '250px', marginRight: '1rem' }}
        />
        <button onClick={handleSearch}>Search</button>
      </div>

      <ul>
        {products.map(product => (
          <li key={product.id} style={{ marginBottom: '1rem' }}>
            <strong>{product.name}</strong> – {product.price}$  
            <p>{product.description}</p>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ProductList;