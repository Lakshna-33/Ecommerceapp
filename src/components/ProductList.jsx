import Header from './Header';
import { useEffect, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { fetchProducts } from '../features/ShopCart/productItem';
import { addToCart } from '../features/ShopCart/cartItem';

function ProductList() {
  const { items: products, status } = useSelector((state) => state.products);
  const dispatch = useDispatch();
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    if (status === 'idle') {
      dispatch(fetchProducts());
    }
  }, [status, dispatch]);

  if (status === 'loading') return <p className="message">Loading...</p>;
  if (status === 'failed') return <p className="message error">Failed..Please Try Again!!</p>;

  const filteredProducts = products.filter((product) =>
    product.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <>
      <Header onSearch={setSearchTerm} />

      <div className="product-list">
        {filteredProducts.length > 0 ? (
          filteredProducts.map((product) => (
            <div className="product-card" key={product.id}>
              <img src={product.image} alt={product.detail} className="product-img" />
              <h2 className="product-title">
                {product.title.length > 20 ? `${product.title.slice(0, 20)}...` : product.title}
              </h2>
              <p className="product-price">Price : ${product.price}</p>
              <button
                onClick={() => dispatch(addToCart(product))}
                className="add-btn"
              >
                Add to cart
              </button>
            </div>
          ))
        ) : (
          <p className="message">No products found.</p>
        )}
      </div>
    </>
  );
}

export default ProductList;
