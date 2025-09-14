import { useParams } from 'react-router-dom';
import { products } from './products';

const ProductDetail = () => {
  const { id } = useParams();
  const product = products.find(p => p.id === id);

  if (!product) {
    return <h2 style={{ padding: '2rem' }}>Sản phẩm không tồn tại.</h2>;
  }

  return (
    <div style={{ padding: '2rem' }}>
      <h1>{product.name}</h1>
      <p><strong>Giá:</strong> {product.price.toLocaleString()}₫</p>
      <p><strong>Mô tả chi tiết:</strong> {product.details}</p>
    </div>
  );
};

export default ProductDetail;