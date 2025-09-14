import { Link } from 'react-router-dom';
import { products } from './products';

const ProductList = () => {
  return (
    <div style={{ padding: '2rem' }}>
      <h1>Danh sách sản phẩm</h1>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: '1rem' }}>
        {products.map(product => (
          <div key={product.id} style={{ border: '1px solid #ccc', padding: '1rem', borderRadius: '8px' }}>
            <h3>{product.name}</h3>
            <p>Giá: {product.price.toLocaleString()}₫</p>
            <p>{product.description}</p>
            <Link to={`/products/${product.id}`}>Xem chi tiết</Link>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProductList;