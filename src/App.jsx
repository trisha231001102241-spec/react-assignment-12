import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchProducts } from './features/products/productsSlice';
import {
  selectFilteredProducts,
  selectProductStatus,
  selectProductError,
} from './features/products/productsSelectors';
import Navbar from './components/Navbar';
import ProductFilters from './components/ProductFilters';
import ProductList from './components/ProductList';
import ProductDetailsModal from './components/ProductDetailsModal';
import CartDrawer from './components/CartDrawer';
import LoginModal from './components/LoginModal';
import CheckoutView from './components/CheckoutView';
import OrderHistory from './components/OrderHistory';

export default function App() {
  const dispatch = useDispatch();
  const filteredProducts = useSelector(selectFilteredProducts);
  const productStatus = useSelector(selectProductStatus);
  const productError = useSelector(selectProductError);

  const [activeTab, setActiveTab] = useState('shop');
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isLoginOpen, setIsLoginOpen] = useState(false);

  useEffect(() => {
    if (productStatus === 'idle') {
      dispatch(fetchProducts());
    }
  }, [dispatch, productStatus]);

  return (
    <div className="app-shell">
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenLogin={() => setIsLoginOpen(true)}
      />

      <main className="main-container">
        {activeTab === 'shop' && (
          <>
            <section className="hero-banner">
              <div>
                <span className="hero-eyebrow">Redux Toolkit • Assignment 12</span>
                <h2>Modern E-Commerce Storefront</h2>
                <p>
                  Built with <code>configureStore</code>,{' '}
                  <code>createSlice</code>, <code>createEntityAdapter</code>,{' '}
                  <code>createAsyncThunk</code>, memoized selectors, custom
                  middleware, and <code>localStorage</code> persistence.
                </p>
              </div>
              <div className="hero-tip">
                Promo Codes: <strong>SAVE10</strong> •{' '}
                <strong>WELCOME15</strong> • <strong>STUDENT20</strong>
              </div>
            </section>

            <ProductFilters resultCount={filteredProducts.length} />

            <ProductList
              products={filteredProducts}
              status={productStatus}
              error={productError}
              onRetry={() => dispatch(fetchProducts())}
              onSelectProduct={(p) => setSelectedProduct(p)}
            />
          </>
        )}

        {activeTab === 'checkout' && (
          <CheckoutView
            onOpenLogin={() => setIsLoginOpen(true)}
            onGoShop={() => setActiveTab('shop')}
            onGoOrders={() => setActiveTab('orders')}
          />
        )}

        {activeTab === 'orders' && (
          <OrderHistory
            onOpenLogin={() => setIsLoginOpen(true)}
            onGoShop={() => setActiveTab('shop')}
          />
        )}
      </main>

      <footer className="footer">
        <p>
          ShopSphere • Data from Fake Store API • State persisted automatically
          in localStorage
        </p>
      </footer>

      <ProductDetailsModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
      />

      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        onProceedCheckout={() => {
          setIsCartOpen(false);
          setActiveTab('checkout');
        }}
      />

      <LoginModal
        isOpen={isLoginOpen}
        onClose={() => setIsLoginOpen(false)}
      />
    </div>
  );
}
